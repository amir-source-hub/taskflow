import { Box } from "@mui/material";
import Sidebar, { SIDEBAR_WIDTH } from "./Sidebar";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";

const DashboardLayout = () => {
    return ( 
        <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default'}} >
            <Sidebar />

            <Box sx={{ flex: 1, ml: `${SIDEBAR_WIDTH}px`, display: 'flex', flexDirection: 'column'}} >
                <Navbar />

                <Box component='main' sx={{ flex:1, p:4 }}>
                    <Outlet />
                </Box>
            </Box>
        </Box>
     );
}
 
export default DashboardLayout;