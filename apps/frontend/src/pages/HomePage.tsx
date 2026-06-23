
import AutoAwesomeRoundedIcon  from "@mui/icons-material/AutoAwesomeRounded";
import TaskAltRoundedIcon      from "@mui/icons-material/TaskAltRounded";
import GroupRoundedIcon        from "@mui/icons-material/GroupRounded";
import BoltRoundedIcon         from "@mui/icons-material/BoltRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import DarkModeRoundedIcon  from '@mui/icons-material/DarkModeRounded';

import { useAuth } from "@/hooks/useAuth";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { useEffect } from "react";
import { paths } from "@/routes/paths";
import { Box, Button, Container, Grid, IconButton, Stack, Tooltip, Typography } from "@mui/material";
import { useThemeContext } from "@/hooks/useThemeContext";

const features = [
  {
    icon: AutoAwesomeRoundedIcon,
    color: "#6366F1",
    title: "AI-Powered Insights",
    description: "Get intelligent suggestions, deadline predictions, and workload analysis powered by AI.",
  },
  {
    icon: TaskAltRoundedIcon,
    color: "#22C55E",
    title: "Smart Task Management",
    description: "Create, assign, and track tasks with priorities, due dates, and real-time progress.",
  },
  {
    icon: GroupRoundedIcon,
    color: "#0EA5E9",
    title: "Team Collaboration",
    description: "Work together seamlessly with shared projects, mentions, and activity feeds.",
  },
  {
    icon: BoltRoundedIcon,
    color: "#F59E0B",
    title: "Built for Speed",
    description: "A fast, focused interface designed to keep your team in flow and out of meetings.",
  },
];

const HomePage = () => {

    const { mode, toggleTheme } = useThemeContext();
    const {isAuthenticated, loading} = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!loading && isAuthenticated) { 
            navigate(paths.dashboard, {replace: true});
        } 
    }, [isAuthenticated, loading, navigate]);

    if (loading) return null;

    return ( 
        <Box sx={{minHeight: "100vh", bgcolor: "background.default"}}>
            {/* Navabar */}
            <Box 
                sx={{
                    position:"fixed", top: 0, left:0, right:0, zIndex: 100,
                    px: {xs: 3, md: 6}, py: 2, display: 'flex', justifyContent: 'space-between',
                    alignItems: 'center', borderBottom: '1px solid', borderColor: 'divider',
                    bgcolor: "background.default", backdropFilter: "blur(8px)"
                }}
            >
                <Stack direction={'row'} spacing={1.2} sx={{alignItems: 'center'}}>
                    <Box sx={{
                        width: 30, height: 30, borderRadius: 1.5,
                        background: "linear-gradient(135deg, #818CF8 0%, #6366F1 60%, #4F46E5 100%)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        boxShadow: "0 0 16px rgba(99,102,241,0.4)",
                    }}>
                        <Typography sx={{ color: "#fff", fontWeight: 800, fontSize: "0.85rem" }}>T</Typography>
                    </Box>
                    <Typography sx={{ fontWeight: 700, fontSize: "1rem" }}>TaskFlow AI</Typography>
                </Stack>

                <Stack direction="row" spacing={1.5}>
                    <Tooltip title={mode === 'light' ? 'Dark mode' : 'Light mode'}>
                        <IconButton onClick={toggleTheme} size="small">
                            {mode === 'light'
                            ? <DarkModeRoundedIcon sx={{ fontSize: 20 }} />
                            : <LightModeRoundedIcon sx={{ fontSize: 20 }} />}
                        </IconButton>
                    </Tooltip>
                    <Button
                        component={RouterLink}
                        to={paths.login}
                        variant="outlined"
                        size="small"
                        sx={{ borderRadius: 2 }}
                    >
                        Sign in
                    </Button>
                    <Button
                        component={RouterLink}
                        to={paths.register}
                        variant="contained"
                        size="small"
                        sx={{ borderRadius: 2 }}
                    >
                        Get started
                    </Button>
                </Stack>
            </Box>
            
            {/* Hero */}
            <Box
                sx={{
                    pt: { xs: 16, md: 22 },
                    pb: { xs: 10, md: 14 },
                    position: "relative",
                    overflow: "hidden",
                    textAlign: "center",
                }}
            >
                <Box sx={{
                    position: "absolute", top: "10%", left: "50%",
                    transform: "translateX(-50%)",
                    width: 600, height: 600, borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)",
                    filter: "blur(40px)", pointerEvents: "none",
                    }} 
                />
                <Container maxWidth="md" sx={{ position: "relative", zIndex: 1 }}>
                    <Stack spacing={4} sx={{alignItems:"center"}}>
                        {/* Badge */}
                        <Box sx={{
                            display: "inline-flex", alignItems: "center", gap: 0.75,
                            px: 2, py: 0.75, borderRadius: 10,
                            border: "1px solid", borderColor: "primary.main",
                            bgcolor: "rgba(99,102,241,0.08)",
                        }}>
                            <AutoAwesomeRoundedIcon sx={{ fontSize: 15, color: "primary.main" }} />
                            <Typography variant="caption" sx={{ color: "primary.main", fontWeight: 600 }}>
                                AI-powered project management
                            </Typography>
                        </Box>
                        <Typography
                            variant="h1"
                            sx={{
                                fontSize: { xs: "2.5rem", md: "3.75rem" },
                                fontWeight: 800,
                                lineHeight: 1.1,
                                letterSpacing: "-0.03em",
                        }}>
                            Ship faster with{" "}
                            <Box
                                component="span"
                                sx={{
                                background: "linear-gradient(135deg, #818CF8 0%, #6366F1 50%, #4F46E5 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                }}
                            >
                                AI at your side
                            </Box>
                        </Typography>
                            
                        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
                            <Button
                                component={RouterLink}
                                to={paths.register}
                                variant="contained"
                                size="large"
                                endIcon={<ArrowForwardRoundedIcon />}
                                sx={{ borderRadius: 2, px: 3 }}
                            >
                                Start for free
                            </Button>
                            <Button
                                component={RouterLink}
                                to={paths.login}
                                variant="outlined"
                                size="large"
                                sx={{ borderRadius: 2, px: 3 }}
                            >
                                Sign in
                            </Button>
                        </Stack>
                    </Stack>
                </Container>
            </Box>

            {/* Features */}
            <Container maxWidth="lg" sx={{ pb: { xs: 10, md: 16 } }}>
                <Stack spacing={2} sx={{ alignItems:"center", textAlign:"center", mb: 8 }}>
                    <Typography variant="overline" color="primary.main">
                        Everything you need
                    </Typography>
                    <Typography variant="h3" sx={{fontWeight:700}}>
                        Built for modern teams
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 480 }}>
                        From solo projects to large teams — TaskFlow AI scales with you.
                    </Typography>
                </Stack>

                <Grid container spacing={3}>
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                        <Grid size={{ xs:12, sm: 6, md:3}} key={feature.title} >
                            <Box
                                sx={{
                                    p: 3, borderRadius: 3, height: "100%",
                                    border: "1px solid", borderColor: "divider",
                                    bgcolor: "background.paper",
                                    transition: "border-color 0.2s, transform 0.2s",
                                    "&:hover": {
                                    borderColor: feature.color,
                                    transform: "translateY(-2px)",
                                    },
                                }}
                            >
                                <Box sx={{
                                    width: 44, height: 44, borderRadius: 2, mb: 2,
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    bgcolor: `${feature.color}1A`,
                                }}>
                                    <Icon sx={{ fontSize: 22, color: feature.color }} />
                                </Box>
                                <Typography variant="h6" sx={{fontWeight:600, mb: 1}}>
                                    {feature.title}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                                    {feature.description}
                                </Typography>
                            </Box>
                        </Grid>
                        );
                    })}
                </Grid>
            </Container>

            {/* CTA */}
            <Box
                sx={{
                    py: { xs: 10, md: 14 },
                    textAlign: "center",
                    background: (theme) =>
                        theme.palette.mode === "dark"
                        ? "linear-gradient(135deg, #0B1120 0%, #1E1B4B 50%, #0B1120 100%)"
                        : "linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 50%, #EEF2FF 100%)",
                }}
            >
                <Container maxWidth="sm">
                    <Stack spacing={3} sx={{alignItems:"center"}}>
                        <Typography variant="h3" sx={{fontWeight:700}}>
                            Ready to get started?
                        </Typography>
                        <Typography variant="body1" color="text.secondary">
                            Join teams already shipping faster with TaskFlow AI.
                        </Typography>
                        <Button
                            component={RouterLink}
                            to={paths.register}
                            variant="contained"
                            size="large"
                            endIcon={<ArrowForwardRoundedIcon />}
                            sx={{ borderRadius: 2, px: 4 }}
                            >
                            Create free account
                        </Button>
                    </Stack>
                </Container>
            </Box>

            {/* Footer */}
            <Box
                sx={{
                py: 3, textAlign: "center",
                borderTop: "1px solid", borderColor: "divider",
                }}
            >
                <Typography variant="caption" color="text.secondary">
                © {new Date().getFullYear()} TaskFlow AI. All rights reserved.
                </Typography>
            </Box>
        </Box>
     );
}
 
export default HomePage
;