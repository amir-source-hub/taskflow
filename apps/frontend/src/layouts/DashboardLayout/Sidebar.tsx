import { paths } from "@/routes/paths";
import {
  Box, Stack, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography, Divider,
} from '@mui/material';
import DashboardRoundedIcon     from '@mui/icons-material/DashboardRounded';
import FolderRoundedIcon        from '@mui/icons-material/FolderRounded';
import TaskAltRoundedIcon       from '@mui/icons-material/TaskAltRounded';
import GroupRoundedIcon         from '@mui/icons-material/GroupRounded';
import NotificationsRoundedIcon from '@mui/icons-material/NotificationsRounded';
import SettingsRoundedIcon      from '@mui/icons-material/SettingsRounded';
import { useLocation, useNavigate } from "react-router-dom";


const navItems = [
  { label: 'Dashboard',     icon: DashboardRoundedIcon,     path: paths.dashboard },
  { label: 'Projects',      icon: FolderRoundedIcon,        path: paths.projects },
  { label: 'Tasks',         icon: TaskAltRoundedIcon,       path: paths.tasks },
  { label: 'Team',          icon: GroupRoundedIcon,         path: '/team' },
  { label: 'Notifications', icon: NotificationsRoundedIcon, path: '/notifications' },
];
export const SIDEBAR_WIDTH = 260;


export default function Sidebar() {
    const location = useLocation();
    const navigate = useNavigate();

    const getTextProps = (fontWeight: number) => ({
        slotProps: {
            primary: {
            sx: { fontSize: '0.875rem', fontWeight },
            },
        },
    });

    return ( 
        <Box sx={{
            width: SIDEBAR_WIDTH,
            height: '100vh',
            position: 'fixed',
            left: 0,
            top: 0,
            display: 'flex',
            flexDirection: 'column',
            bgcolor: (theme) => (theme.palette.mode === 'dark' ? '#0B1120' : '#0F172A'),
            borderRight: '1px solid',
            borderColor: 'rgba(255,255,255,0.06)'
        }}>
            {/* Logo */}
            <Box sx={{px: 3, py: 3.5}}>
                <Stack direction='row' spacing={1.2} sx={{ alignItems: 'center' }}>
                    <Box sx={{
                        width: 32,
                        height: 32,
                        borderRadius: 1.5,
                        background: 'linear-gradient(135deg, #818CF8 0%, #6366F1 60%, #4F46E5 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 0 16px rgba(99,102,241,0.5)',
                    }}>
                        <Typography sx={{ color: '#fff', fontWeight: 800, fontSize: '0.95rem'}}>T</Typography>
                    </Box>
                    <Typography sx={{color: '#fff', fontWeight: 700, fontSize: '1.05rem'}}>
                        Taskflow AI
                    </Typography>
                </Stack>
            </Box>

            <Divider sx={{ borderColor: 'rgba(255,255,255,0.06)', mb: 1 }}/>

            {/* Nav items */}
            <List sx={{ px: 2, flex: 1 }}>
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    const Icon = item.icon;

                    return (
                        <ListItem key={item.path} disablePadding sx={{mb: 0.5}}>
                            <ListItemButton 
                                onClick={() => navigate(item.path)}
                                sx={{
                                    borderRadius: 2,
                                    py: 1.1,
                                    px: 1.5,
                                    position: 'relative',
                                    color: isActive ? '#fff' : 'rgba(255,255,255,0.6)',
                                    bgcolor: isActive ? 'rgba(99,102,241,0.15)' : 'transparent',
                                    '&:hover' : {
                                        bgcolor: isActive ? 'rgba(99,102,241,0.2)' : 'rgba(255,255,255,0.04)',
                                    },
                                    '&::before': isActive ? {
                                        content: '""',
                                        position: 'absolute',
                                        left: 0,
                                        top: '20%',
                                        height: '60%',
                                        width: 3,
                                        borderRadius: '0 4px 4px 0',
                                        bgcolor: '#818CF8',
                                    } : {}
                                }}
                            >
                                <ListItemIcon sx={{ minWidth: 36, color: 'inherit'}}>
                                    <Icon sx={{fontSize: 21}}/>
                                </ListItemIcon>
                                <ListItemText primary={item.label} {...getTextProps(isActive ? 600 : 500)}/>
                            </ListItemButton>
                        </ListItem>
                    );
                })}
            </List>

            <Divider sx={{ borderColor: 'rgba(255,255,255,0.06)' }} />
            
            {/* Settings pinned at bottom */}
            <List sx={{px:2, py:1.5}} >
                <ListItem disablePadding>
                    <ListItemButton 
                        onClick={() => navigate('/setting')}
                        sx={{
                            borderRadius: 2,
                            px:1.1,
                            py:1.5,
                            color: 'rgba(255,255,255,0.6)',
                            '&:hover': { bgcolor: 'rgba(255,255,255,0.04)' },
                        }}>
                        <ListItemIcon sx={{ minWidth: 36, color: 'inherit' }} >
                            <SettingsRoundedIcon sx={{ fontSize: 21}} />
                        </ListItemIcon>
                        <ListItemText primary="Settings" {...getTextProps(500)}/>
                    </ListItemButton>

                </ListItem>
            </List>
        </Box>
     );
}
 
