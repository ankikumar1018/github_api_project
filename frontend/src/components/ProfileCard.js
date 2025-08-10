// src/components/ProfileCard.js
import React from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Link,
  Grid,
  Chip,
  Box,
  Divider,
  Stack,
  Button,
} from "@mui/material";

export default function ProfileCard({ profile, onDelete, onUpdate }) {
  const {
    login,
    name,
    avatar_url,
    html_url,
    company,
    blog,
    location,
    bio,
    created_at,
    updated_at,
    stats,
    repos,
  } = profile;

  return (
    <Card sx={{ maxWidth: 900, marginBottom: 4, mx: "auto" }} elevation={4}>
      <CardContent>
        <Grid container spacing={2}>
          <Grid item xs={12} md={3} textAlign="center">
            <CardMedia
              component="img"
              image={avatar_url}
              alt={name || login}
              sx={{ borderRadius: "50%", width: 150, height: 150, mx: "auto" }}
            />
            <Typography variant="h6" sx={{ mt: 1 }}>
              {name || login}
            </Typography>
            <Link href={html_url} target="_blank" rel="noopener" underline="hover">
              @{login}
            </Link>
          </Grid>

          <Grid item xs={12} md={9}>
            <Typography variant="body1" gutterBottom>
              {bio || "No bio available."}
            </Typography>

            <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mb: 1 }}>
              {company && <Chip label={`Company: ${company}`} />}
              {location && <Chip label={`Location: ${location}`} />}
              {blog && (
                <Chip
                  label="Blog"
                  component="a"
                  href={blog}
                  clickable
                  target="_blank"
                  rel="noopener"
                />
              )}
            </Stack>

            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Joined: {new Date(created_at).toLocaleDateString()}
            </Typography>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Last updated: {new Date(updated_at).toLocaleDateString()}
            </Typography>

            <Divider sx={{ my: 2 }} />

            <Typography variant="h6" gutterBottom>
              Stats
            </Typography>
            <Stack direction="row" spacing={3}>
              <Chip label={`Repos: ${stats?.public_repos ?? 0}`} color="primary" />
              <Chip label={`Followers: ${stats?.followers ?? 0}`} color="success" />
              <Chip label={`Following: ${stats?.following ?? 0}`} color="info" />
            </Stack>

            <Divider sx={{ my: 2 }} />

            <Typography variant="h6" gutterBottom>
              Repositories
            </Typography>
            <Box sx={{ maxHeight: 250, overflowY: "auto" }}>
              {repos.length === 0 && (
                <Typography variant="body2" color="text.secondary">
                  No repositories found.
                </Typography>
              )}
              {repos.map((repo) => (
                <Box
                  key={repo.id}
                  sx={{
                    p: 1,
                    mb: 1,
                    border: "1px solid #ddd",
                    borderRadius: 1,
                    transition: "background-color 0.3s",
                    "&:hover": { backgroundColor: "#f5f5f5" },
                  }}
                >
                  <Link
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener"
                    variant="subtitle1"
                    sx={{ fontWeight: "bold" }}
                  >
                    {repo.name}
                  </Link>
                  <Typography variant="body2" color="text.secondary">
                    {repo.description || "No description."}
                  </Typography>
                  <Stack direction="row" spacing={2} mt={0.5}>
                    {repo.language && <Chip label={repo.language} size="small" />}
                    <Chip label={`⭐ ${repo.stargazers_count}`} size="small" />
                    <Chip label={`🍴 ${repo.forks_count}`} size="small" />
                  </Stack>
                </Box>
              ))}
            </Box>

            <Divider sx={{ my: 2 }} />

            <Stack direction="row" spacing={2} justifyContent="flex-end">
              <Button variant="outlined" color="primary" onClick={() => onUpdate(profile)}>
                Edit
              </Button>
              <Button variant="outlined" color="error" onClick={() => onDelete(profile.id)}>
                Delete
              </Button>
            </Stack>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}
