import { useAuth } from "@/hooks/useAuth";
import { Box, CircularProgress } from "@mui/material";
import { Navigate, Outlet } from "react-router-dom";
import { paths } from "./paths";


export default function GuestRoute() {
    const { loading, isAuthenticated } = useAuth();

    if (loading) {
        return (
            <Box sx={{display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh"}}>
                <CircularProgress />
            </Box>
        );
    }

    return isAuthenticated ? <Navigate to={paths.dashboard} replace/> : <Outlet />;
}