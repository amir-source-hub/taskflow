import { useAuth } from "@/hooks/useAuth";
import { useThemeContext } from "@/hooks/useThemeContext";
import { Avatar, Badge, Box, Divider, IconButton, InputBase, Menu, MenuItem, Stack, Tooltip, Typography } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import SearchRoundedIcon from "@mui/icons-material/SearchOffRounded"
import LightModeRoundedIcon      from '@mui/icons-material/LightModeRounded';
import DarkModeRoundedIcon       from '@mui/icons-material/DarkModeRounded';
import NotificationsRoundedIcon  from '@mui/icons-material/NotificationsRounded';
import LogoutRoundedIcon         from '@mui/icons-material/LogoutRounded';
import PersonRoundedIcon         from '@mui/icons-material/PersonRounded';
import { formatInitials } from "@/utils/formatters";

export default function Navbar() {
    const { mode, toggleTheme } = useThemeContext();
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const menuOpen = Boolean(anchorEl);

    const handleMenuOpen = (e: React.MouseEvent<HTMLElement>) => setAnchorEl(e.currentTarget); 
    const handleMenuClose = () => setAnchorEl(null);
    
    
    const handleLogout = async () => {
        handleMenuClose();
        await logout();
        navigate('/login');
    };

    return (
        
        <Box sx={{
            height: 72,
            px: 4,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid',
            borderColor: 'divider',
            bgcolor: 'background.paper'
        }}
        >
            {/* Search */}
            <Box sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                bgcolor: (theme) => (theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.04)' : 'grey.50'),
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
                px: 2,
                py: 1,
                width: 320,
                transition: 'border-color 0.15s',
                '&:hover': { borderColor: 'primary.main'}
            }}>
                <SearchRoundedIcon sx={{fontSize: 19, color: 'text.secondary'}} />
                <InputBase 
                    placeholder="Search projects, tasks, ..."
                    sx={{ fontSize: '0.875rem', flex:1}}
                />
            </Box>

            {/* Right cluster */}
            <Stack direction='row' spacing={1.5} sx={{alignItems: 'center'}} >
                <Tooltip title={mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'} >
                    <IconButton onClick={toggleTheme} size="small">
                        {mode === 'light' ? <DarkModeRoundedIcon sx={{ fontSize: 20 }} /> : <LightModeRoundedIcon sx={{ fontSize: 20 }} />}
                    </IconButton>
                </Tooltip>

                <Tooltip title="Notification" >
                    <IconButton size="small" >
                        <Badge badgeContent={3} color="error" sx={{ '&:MuiBadge': { fontSize: 10, height: 16, minWidth: 16 }}} >
                            <NotificationsRoundedIcon sx={{fontSize:20}} />
                        </Badge>
                    </IconButton>
                </Tooltip>

                <Divider orientation="vertical" flexItem sx={{ my:1 }} />

                <Stack direction='row' spacing={1.2} onClick={handleMenuOpen} sx={{alignItems: 'center', cursor: 'pointer', borderRadius: 2, px: 1, py: 0.5, '&:hover': { bgcolor: 'action.hover'}}}>
                    <Avatar 
                        src={user?.avatarUrl}
                        sx={{ width: 34, height: 34, fontSize: '0.8rem', bgcolor: 'primary.main' }}
                    >
                        {user ? formatInitials(user.name): <PersonRoundedIcon sx={{fontSize: 18}} />}
                    </Avatar>
                    <Box sx={{display: { xs: 'none', sm: 'block'}}} >
                        <Typography sx={{fontSize: '0.8rem', fontWeight: 600, lineHeight: 1.2 }}>
                            {user?.name ?? 'User'}
                        </Typography>
                        <Typography sx={{fontSize: '0.7rem', color: 'text.secondary', lineHeight: 1.2 }}>
                            {user?.email ?? ''}
                        </Typography>
                    </Box>
                </Stack>

                <Menu anchorEl={anchorEl} open={menuOpen} onClose={handleMenuClose} sx={{mt:1}}>
                    <MenuItem onClick={() => {handleMenuClose(); navigate('/settings');}}>
                        <PersonRoundedIcon sx={{ fontSize: 18, mr: 1.5 }} />
                        Profile Settings
                    </MenuItem>
                    <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
                        <LogoutRoundedIcon  sx={{ fontSize: 18, mr: 1.5 }} />
                        Logout
                    </MenuItem>
                </Menu>
            </Stack>
        </Box>
    );
}