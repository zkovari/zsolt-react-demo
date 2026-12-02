import { useState } from "react";
import { login, register, getAuthErrorMessage } from "./authService";

import { Alert, Box, Button, Card, CardContent, Stack, TextField, Typography } from "@mui/material";


export default function Auth({ isLoginDefault = false }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIslogin] = useState(isLoginDefault);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await register(email, password);
      }
    } catch (error) {
      setError(getAuthErrorMessage(error));
    }
  }

  return (
    <Box sx={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}>
      <Card sx={{ width: 360 }}>
        <CardContent>
          <Stack spacing={2} component="form" onSubmit={handleSubmit}>
            <Typography variant="h5">
              {isLogin ? 'Sign in' : 'Create account'}
            </Typography>

            <TextField
              required
              label="Email"
              type="email"
              autoFocus="true"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
            />

            <TextField
              required
              label="Password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
            />

            {error && <Alert severity="error">{error}</Alert>}

            <Button type="submit" variant="contained">
              {isLogin ? 'Sign in' : 'Register'}
            </Button>

            <Button
              size="small"
              onClick={() => {
                setIslogin(!isLogin);
                setError('');
              }}
            >
              {isLogin ? 'Need an account? Register' : 'Already have an account? Sign in'}
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}