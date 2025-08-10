import requests
import os
from django.utils.dateparse import parse_datetime
from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .models import GitHubUser, GitHubStats, GitHubRepo
from .serializers import GitHubUserSerializer


GITHUB_API_BASE = os.environ.get("GITHUB_API_URL")


class GitHubUserListCreate(APIView):
    """
    GET  /profiles/     -> list all saved GitHubUsers (with stats & repos)
    POST /profiles/     -> body: {"username": "<github-username>"}
    """

    def get(self, request):
        users = GitHubUser.objects.all()
        serializer = GitHubUserSerializer(users, many=True)
        return Response(serializer.data)

    def post(self, request):
        username = request.data.get("username")
        if not username:
            return Response({"error": "username is required"}, status=status.HTTP_400_BAD_REQUEST)

        profile_url = f"{GITHUB_API_BASE}{username}"
        repos_url = f"{GITHUB_API_BASE}{username}/repos"

        # optional: add token header if env has GITHUB_API_TOKEN
        headers = {}
        token = os.environ.get("GITHUB_API_TOKEN")
        if token:
            headers["Authorization"] = f"token {token}"

        profile_res = requests.get(profile_url, headers=headers)
        if profile_res.status_code != 200:
            return Response({"error": "GitHub user not found"}, status=status.HTTP_404_NOT_FOUND)

        repos_res = requests.get(repos_url, headers=headers)
        profile_data = profile_res.json()
        repos_data = repos_res.json() if repos_res.status_code == 200 else []

        # Save or update user
        user, _ = GitHubUser.objects.update_or_create(
            login=profile_data["login"],
            defaults={
                "name": profile_data.get("name"),
                "avatar_url": profile_data.get("avatar_url"),
                "html_url": profile_data.get("html_url"),
                "company": profile_data.get("company"),
                "blog": profile_data.get("blog"),
                "location": profile_data.get("location"),
                "bio": profile_data.get("bio"),
                "created_at": parse_datetime(profile_data.get("created_at")),
                "updated_at": parse_datetime(profile_data.get("updated_at")),
            },
        )

        # Update or create stats
        GitHubStats.objects.update_or_create(
            user=user,
            defaults={
                "public_repos": profile_data.get("public_repos", 0),
                "followers": profile_data.get("followers", 0),
                "following": profile_data.get("following", 0),
            },
        )

        # Recreate repos for this user
        GitHubRepo.objects.filter(user=user).delete()
        for repo in repos_data:
            GitHubRepo.objects.create(
                user=user,
                name=repo.get("name"),
                html_url=repo.get("html_url"),
                description=repo.get("description"),
                language=repo.get("language"),
                stargazers_count=repo.get("stargazers_count", 0),
                forks_count=repo.get("forks_count", 0),
            )

        serializer = GitHubUserSerializer(user)
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class GitHubUserDetail(APIView):
    """
    GET /profiles/{pk}/
    PUT /profiles/{pk}/
    PATCH /profiles/{pk}/
    DELETE /profiles/{pk}/
    """

    def get_object(self, pk):
        return get_object_or_404(GitHubUser, pk=pk)

    def get(self, request, pk):
        user = self.get_object(pk)
        serializer = GitHubUserSerializer(user)
        return Response(serializer.data)

    def put(self, request, pk):
        user = self.get_object(pk)
        serializer = GitHubUserSerializer(user, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def patch(self, request, pk):
        user = self.get_object(pk)
        serializer = GitHubUserSerializer(user, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        user = self.get_object(pk)
        user.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
