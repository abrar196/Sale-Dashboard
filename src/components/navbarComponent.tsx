import {
  AppBar,
  Avatar,
  Box,
  IconButton,
  Toolbar,
  Typography,
} from "@mui/material";
import { Bell, Menu } from "react-feather";

export default function Navbar() {
  return (
    <AppBar position="fixed" color="inherit" elevation={1} className="topbar">
      <Toolbar>
        <IconButton edge="start" aria-label="menu">
          <Menu size={20} />
        </IconButton>
        <Typography variant="h6" sx={{ flexGrow: 1, ml: 1 }}>
          SalesDesk
        </Typography>
        <IconButton aria-label="notifications">
          <Bell size={19} />
        </IconButton>
        <Box sx={{ ml: 2 }}>
          <Avatar sx={{ width: 34, height: 34, bgcolor: "primary.main" }}>
            SA
          </Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
