from django.contrib import admin
from .models import GitHubUser, GitHubStats, GitHubRepo


@admin.register(GitHubUser)
class GitHubUserAdmin(admin.ModelAdmin):
    list_display = ("login", "name", "location", "created_at")

@admin.register(GitHubStats)
class GitHubStatsAdmin(admin.ModelAdmin):
    list_display = ("user", "public_repos", "followers", "following")

@admin.register(GitHubRepo)
class GitHubRepoAdmin(admin.ModelAdmin):
    list_display = ("name", "user", "language", "stargazers_count")
