import { Button, Divider, Stack, Typography } from "@mui/material";
import GoogleIcon from '@mui/icons-material/Google';
import GitHubIcon from '@mui/icons-material/GitHub';

const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5000/api/v1';


const OAuthButtons = () => {
    const handleGoogleLogin = () => {
        window.location.href = `${API_BASE_URL}/auth/google`;
    };

    const handleGitHubLogin = () => {
        window.location.href = `${API_BASE_URL}/auth/github`;
    };
    
    return ( 
        <Stack spacing={2}>
            <Stack direction={'row'} sx={{alignItems: 'center'}}>
                <Divider sx={{flex:1}} />
                <Typography variant="caption" color="text.secondary">
                    OR Continue With
                </Typography>
                <Divider sx={{flex:1}} />
            </Stack>

            <Stack direction={'row'} spacing={1.5}>
                <Button 
                    fullWidth
                    variant="outlined"
                    startIcon={<GoogleIcon sx={{fontSize: 18}}/> } 
                    onClick={handleGoogleLogin}
                    sx={{
                        borderColor: 'divider',
                        color: 'text.primary',
                        '&:hover': {borderColor: 'text.secondary', bgcolor: 'action.hover'}
                    }}>
                        Google
                </Button>
                <Button 
                    fullWidth
                    variant="outlined"
                    startIcon={<GitHubIcon sx={{fontSize: 18}}/> } 
                    onClick={handleGitHubLogin}
                    sx={{
                        borderColor: 'divider',
                        color: 'text.primary',
                        '&:hover': {borderColor: 'text.secondary', bgcolor: 'action.hover'}
                    }}>
                        Github
                </Button>
            </Stack>
        </Stack>
     );
}
 
export default OAuthButtons;