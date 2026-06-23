import { useAuth } from "@/hooks/useAuth";
import { paths } from "@/routes/paths";
import authService from "@/services/authService";
import { Box, CircularProgress, Stack, Typography } from "@mui/material";
import { useEffect, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const OAuthCallbackPage = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { setUserFromOAuth } = useAuth();
    const hasRun = useRef(false);

    useEffect(() => {
        if (hasRun.current) return;
        hasRun.current = true;

        const accessToken = searchParams.get('accessToken');
        const refreshToken = searchParams.get('refreshToken');

        if (!accessToken || !refreshToken) {
            navigate(paths.login, { replace: true });
            return;
        }

        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', refreshToken);
        
        const completeLogin = async () => {
            try {
                const user = await authService.me();
                setUserFromOAuth(user);
                navigate(paths.dashboard, { replace: true });
            }   
            catch {
                localStorage.removeItem('accessToken');
                localStorage.removeItem('refreshToken');
                navigate(paths.login, { replace: true });
            }
        };

        completeLogin();
    }, [searchParams, navigate, setUserFromOAuth])
    
    return ( 
        <Box sx={{minHeight: '100vh', display: 'flex', alignItems:'center', justifyContent:'center'}}>
            <Stack spacing={2} sx={{alignItems:'center'}}>
                <CircularProgress />
                <Typography color="text.secondary">Signing you in...</Typography>
            </Stack>
        </Box>
     );
}
 
export default OAuthCallbackPage;