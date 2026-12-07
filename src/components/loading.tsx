import { Box, CircularProgress, Typography } from "@mui/material";

export default function Loading() {
  return (
    <Box className="loading">
      <CircularProgress />
      <Typography color="text.secondary">Loading page...</Typography>
    </Box>
  );
}