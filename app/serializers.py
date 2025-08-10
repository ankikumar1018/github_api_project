from rest_framework import serializers
from .models import GitHubUser, GitHubStats, GitHubRepo


class GitHubStatsSerializer(serializers.ModelSerializer):
    class Meta:
        model = GitHubStats
        fields = ("public_repos", "followers", "following")


class GitHubRepoSerializer(serializers.ModelSerializer):
    class Meta:
        model = GitHubRepo
        fields = ("id", "name", "html_url", "description", "language", "stargazers_count", "forks_count")


class GitHubUserSerializer(serializers.ModelSerializer):
    stats = GitHubStatsSerializer(read_only=True)
    repos = GitHubRepoSerializer(many=True, read_only=True)

    class Meta:
        model = GitHubUser
        fields = (
            "id",
            "login",
            "name",
            "avatar_url",
            "html_url",
            "company",
            "blog",
            "location",
            "bio",
            "created_at",
            "updated_at",
            "stats",
            "repos",
        )
        read_only_fields = ("id", "created_at", "updated_at", "stats", "repos")
