from django.urls import path
from .views import GitHubUserListCreate, GitHubUserDetail


urlpatterns = [
    path("profiles/", GitHubUserListCreate.as_view(), name="githubuser-list-create"),
    path("profiles/<int:pk>/", GitHubUserDetail.as_view(), name="githubuser-detail"),
]
