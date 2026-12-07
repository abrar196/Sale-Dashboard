import { Button, Box, Typography } from "@mui/material";
import { Link } from "react-router-dom";

export default function NotFound() {
  return <Box sx={{ p: 5 }}><Typography variant="h3">404 - Page not found</Typography><Button component={Link} to="/dashboard">Return to dashboard</Button></Box>;
}