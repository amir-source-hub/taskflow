import { Box, Paper, Stack, Typography } from "@mui/material";
import { Outlet } from "react-router-dom";

export default function AuthLayout() {
    return (
        <Box sx={{ display: 'flex', minHeight:'100vh', backgroundColor: 'background.default'}}>
            {/* Left panel — brand side, hidden on mobile */}
            <Box sx={{
                display:{xs: 'none', md: 'flex'}, 
                flex: 1,
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative',
                overflow: 'hidden',
                background: (theme) => 
                    theme.palette.mode === 'dark' 
                        ? 'linear-gradient(135deg, #0B1120 0%, #1E1B4B 50%, #312E81 100%)'
                        : 'linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 50%, #C7D2FE 100%)',
                p: 6,
            }}
            >
                {/* Decorative glow */}
                <Box sx={{
                    position: 'absolute',
                    top: '20%',
                    left: '15%',
                    width: 320,
                    height: 320,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(99,102,241,0.35) 0%, transparent 70%)',
                    filter: 'blur(40px)',}} 
                />
                
                <Box sx={{
                    position: 'absolute',
                    bottom: '15%',
                    right: '10%',
                    width: 260,
                    height: 260,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(129,140,248,0.25) 0%, transparent 70%)',
                    filter: 'blur(40px)', }} 
                />

                <Stack spacing={3} sx={{maxWidth:420, position:'relative', zIndex:1}}>
                    <Typography variant="h2" sx={{ color: (theme) => (theme.palette.mode === 'dark' ? '#FFFFFF' : 'text.primary'),}}>
                        TaskFlow AI
                    </Typography>
                    <Typography variant="h5" sx={{fontWeight: 500,  color: (theme) => (theme.palette.mode === 'dark' ? 'grey.300' : 'text.secondary'),}}>
                        Plan smarter. Ship faster. Let AI handle the busywork.
                    </Typography>
                </Stack>
            </Box>

            {/* Right panel — form */}
            <Box sx={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                p: {xs: 3, sm: 6},
            }}
            >
                <Paper elevation={0} 
                    sx={{
                        width: '100%',
                        maxWidth: 420,
                        p: {xs:3, sm:4},
                        borderRadius: 3,
                        border: '1px solid',
                        borderColor: 'divider',
                    }}
                >
                    <Outlet />
                </Paper>
            </Box>

        </Box>
    )
}