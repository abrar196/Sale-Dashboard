import { useState } from "react";
import { Alert, Box, Button, Paper, Typography } from "@mui/material";
import { useNavigate, useMatch } from "react-router-dom";

export default function Settings() {
  const [saved, setSaved] = useState(false);
  const navigate = useNavigate();
  const match = useMatch("/dashboard/settings");
  function logout() {
    localStorage.removeItem("demo_signed_in");
    navigate("/login", { replace: true });
  }
  return <Box><Typography variant="h4"  sx={{ mb: 2 }}>Settings</Typography><Paper sx={{ p: 3 }}><Typography>Settings route matched: {match ? "Yes" : "No"}</Typography><Button sx={{ mt: 2, mr: 1 }} variant="outlined" onClick={() => setSaved(true)}>Save demo setting</Button><Button sx={{ mt: 2 }} color="error" variant="contained" onClick={logout}>Sign out</Button>{saved && <Alert severity="success" sx={{ mt: 2 }}>Demo setting saved locally.</Alert>}</Paper></Box>;
}