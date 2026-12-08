import { Button, LinearProgress, Stack, Typography } from "@mui/material";
import { useAuth } from "./features/auth/authContext";
import LandingPage from "./features/landing/LandingPage";
import { Outlet } from 'react-router';

import { logout } from "./features/auth/authService";
import Navbar from "./components/Navbar";

export default function App() {
  const { user, loading } = useAuth();

  if (loading) return <LinearProgress aria-label="Loading…" />

  if (!user) return <LandingPage />;

  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </>
  );
}