

import { useState } from "react";
import { Alert, Box, Button, Paper, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  function signIn() {
    // Training shortcut only. Replace with a real API login in production.
    localStorage.setItem("demo_signed_in", "true");
    setMessage("Demo sign-in successful.");
    navigate("/dashboard", { replace: true });
  }

  return (
    <Box className="login-page">
      <Paper className="login-card" elevation={2}>
        <Typography variant="h4" >SalesDesk</Typography>
        <Typography color="text.secondary" sx={{ my: 2 }}>Training demo sign-in</Typography>
        {message && <Alert severity="success">{message}</Alert>}
        <Button fullWidth variant="contained" onClick={signIn} sx={{ mt: 2 }}>Enter dashboard</Button>
        <Typography  color="text.secondary"  sx={{ mt: 2 }}>
          No real account is checked in this training demo.
        </Typography>
      </Paper>
    </Box>
  );
}