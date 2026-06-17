import { useAuth } from "@/hooks/useAuth";
import { mockActivity, mockInsights, mockProjects, mockStats } from "@/features/dashboard/mockData";
import { Box, Grid, Stack, Typography } from "@mui/material";

import FolderRoundedIcon     from '@mui/icons-material/FolderRounded';
import TaskAltRoundedIcon    from '@mui/icons-material/TaskAltRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded';

import StatCard from "@/components/ui/StatCard";
import AiInsightsCard from "@/components/ui/AiInsightsCard";
import RecentActivity from "@/components/ui/RecentActivity";
import ProjectsOverview from "@/components/ui/ProjectsOverview";

export default function DashboardPage() {
    const { user } = useAuth();
    
    return (
        <Box>
            <Stack sx={{mb:4}}>
                <Typography variant="h3">
                    Welcome back{user ? `, ${user.name.split(' ')[0]}` : ''} 👋
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    Here's what's happening across your projects today.
                </Typography>
            </Stack>

            {/* Stat cards */}
            <Grid container spacing={2.5} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard label="Projects" value={mockStats.totalProjects} icon={FolderRoundedIcon} iconColor="#6366F1" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard label="Tasks" value={mockStats.totalTasks} icon={TaskAltRoundedIcon} iconColor="#0EA5E9" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard
                    label="Completed"
                    value={mockStats.completedTasks}
                    icon={CheckCircleRoundedIcon}
                    iconColor="#22C55E"
                    trend={{ value: `${mockStats.completionRate}% completion rate`, positive: true }}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard
                    label="Due Today"
                    value={mockStats.dueTodayTasks}
                    icon={AccessTimeRoundedIcon}
                    iconColor="#F59E0B"
                    trend={mockStats.overdueTasksCount > 0 ? { value: `${mockStats.overdueTasksCount} overdue`, positive: false } : undefined}
                    />
                </Grid>
            </Grid>

            {/* Main content grid */}
            <Grid container spacing={2.5}>
                <Grid size={{ xs: 12, md: 8 }}>
                    <Stack spacing={2.5}>
                        <ProjectsOverview projects={mockProjects} />
                        <RecentActivity items={mockActivity} />
                    </Stack>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <AiInsightsCard insights={mockInsights} />
                </Grid>
            </Grid>
        </Box>
    );
}