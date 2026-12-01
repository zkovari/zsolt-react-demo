import { Button, LinearProgress, Stack, Typography } from "@mui/material";
import Auth from "./features/auth/Auth";
import { useAuth } from "./features/auth/authContext";
import { logout } from "./features/auth/authService";

export default function App() {
  const { user, loading } = useAuth();

  if (loading) return <LinearProgress aria-label="Loading…" />

  if (!user) return <Auth />;

  return (
    <Stack spacing={2} alignItems="center" sx={{ mt: 8 }}>
      <Typography variant="h5">Welcome!</Typography>
      <Typography>{user.email}</Typography>
      <Button variant="contained" onClick={logout}>
        Sign out
      </Button>
    </Stack>
  );
}

