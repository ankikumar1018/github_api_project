from django.db import models


class GitHubUser(models.Model):
    login = models.CharField(max_length=255, unique=True)
    name = models.CharField(max_length=255, null=True, blank=True)
    avatar_url = models.URLField(max_length=500, null=True, blank=True)
    html_url = models.URLField(max_length=500, null=True, blank=True)
    company = models.CharField(max_length=255, null=True, blank=True)
    blog = models.URLField(max_length=500, null=True, blank=True)
    location = models.CharField(max_length=255, null=True, blank=True)
    bio = models.TextField(null=True, blank=True)
    created_at = models.DateTimeField()
    updated_at = models.DateTimeField()

    def __str__(self):
        return self.login


class GitHubStats(models.Model):
    user = models.OneToOneField(GitHubUser, on_delete=models.CASCADE, related_name="stats")
    public_repos = models.IntegerField(default=0)
    followers = models.IntegerField(default=0)
    following = models.IntegerField(default=0)


class GitHubRepo(models.Model):
    user = models.ForeignKey(GitHubUser, on_delete=models.CASCADE, related_name="repos")
    name = models.CharField(max_length=255)
    html_url = models.URLField(max_length=500)
    description = models.TextField(null=True, blank=True)
    language = models.CharField(max_length=100, null=True, blank=True)
    stargazers_count = models.IntegerField(default=0)
    forks_count = models.IntegerField(default=0)
