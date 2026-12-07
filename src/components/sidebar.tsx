import { Box, List, ListItemButton, ListItemText, ListItemIcon, Typography } from "@mui/material";
import { NavLink, useLocation } from "react-router-dom";
import { BarChart2, Calendar, Home, Settings, Users, UserPlus } from "react-feather";

const items = [
  { label: "Dashboard", to: "/dashboard", icon: <Home size={18} /> },
  { label: "Customers", to: "/dashboard/customers", icon: <Users size={18} /> },
  { label: "Leads", to: "/dashboard/leads", icon: <UserPlus size={18} /> },
  { label: "Bookings", to: "/dashboard/bookings", icon: <Calendar size={18} /> },
  { label: "Reports", to: "/dashboard/reports", icon: <BarChart2 size={18} /> },
  { label: "Settings", to: "/dashboard/settings", icon: <Settings size={18} /> }
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <Box component="aside" className="sidebar">
      <Typography variant="overline" color="text.secondary" sx={{ px: 2 }}>WORKSPACE</Typography>
      <List>
        {items.map((item) => (
          <ListItemButton
            key={item.to}
            component={NavLink}
            to={item.to}
            end={item.to === "/dashboard"}
            selected={location.pathname === item.to}
            className="menu-link"
          >
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
}