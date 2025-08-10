// src/App.js
import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  CircularProgress,
  Box,
  Button,
  TextField,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Snackbar,
  Alert,
} from "@mui/material";
import ProfileCard from "./components/ProfileCard";

const API = "http://localhost:8000/api/profiles/";

function App() {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openDialog, setOpenDialog] = useState(false);
  const [username, setUsername] = useState("");
  const [editingProfile, setEditingProfile] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

  const fetchProfiles = () => {
    setLoading(true);
    fetch(API)
      .then((res) => res.json())
      .then((data) => {
        setProfiles(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load profiles.");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchProfiles();
  }, []);

  const handleAdd = () => {
    setEditingProfile(null);
    setUsername("");
    setOpenDialog(true);
  };

  const handleSave = () => {
    if (!username.trim()) {
      setSnackbar({ open: true, message: "Username is required", severity: "error" });
      return;
    }
    let url = API;
    let method = "POST";
    if (editingProfile) {
      url += `${editingProfile.id}/`;
      method = "PUT";
    }

    const payload = editingProfile ? { ...editingProfile, login: username } : { username };

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then(async (res) => {
        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData.error || "Operation failed");
        }
        return res.json();
      })
      .then(() => {
        setOpenDialog(false);
        fetchProfiles();
        setSnackbar({ open: true, message: "Saved successfully", severity: "success" });
      })
      .catch((e) => {
        setSnackbar({ open: true, message: e.message, severity: "error" });
      });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this profile?")) return;

    fetch(`${API}${id}/`, { method: "DELETE" })
      .then(() => {
        fetchProfiles();
        setSnackbar({ open: true, message: "Deleted successfully", severity: "success" });
      })
      .catch(() => {
        setSnackbar({ open: true, message: "Delete failed", severity: "error" });
      });
  };

  const handleEdit = (profile) => {
    setEditingProfile(profile);
    setUsername(profile.login);
    setOpenDialog(true);
  };

  const handleCloseSnackbar = () => setSnackbar({ ...snackbar, open: false });

  return (
    <Container sx={{ my: 4 }}>
      <Typography variant="h3" align="center" gutterBottom>
        GitHub Profiles
      </Typography>

      <Box textAlign="center" mb={4}>
        <Button variant="contained" onClick={handleAdd}>
          Add Profile
        </Button>
      </Box>

      {loading && (
        <Box textAlign="center">
          <CircularProgress />
        </Box>
      )}

      {error && (
        <Typography color="error" align="center">
          {error}
        </Typography>
      )}

      {!loading && !error && profiles.length === 0 && (
        <Typography align="center">No profiles found. Add one!</Typography>
      )}

      {profiles.map((profile) => (
        <ProfileCard
          key={profile.id}
          profile={profile}
          onDelete={handleDelete}
          onUpdate={handleEdit}
        />
      ))}

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>{editingProfile ? "Edit Profile" : "Add Profile"}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="GitHub Username"
            fullWidth
            variant="standard"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={!!editingProfile} // disable username edit to keep id consistent, or remove this if you want
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleSave} variant="contained">
            Save
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}

export default App;
