import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import Navbar from "../components/navbarComponent";
import Sidebar from "../components/sidebar";

export default function DashboardLayout(){
    return(
        <Box>
            <Navbar/>
            <Sidebar/>
            <Box component="main" className="main-content">
                <Outlet/>
            </Box>
        </Box>
    )
}
