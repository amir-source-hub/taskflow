import { paths } from "@/routes/paths";
import type { Project } from "@/types";
import { Box, Chip, LinearProgress, Paper, Stack, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

interface ProjectsOverviewProps{
    projects: Project[];
};
const statusConfig: Record<Project['status'] , {label: string, color: string}> = {
    active: {label: 'Active', color: '#6366F1'},
    completed: {label:'Completed', color: '#22C55E'},
    on_hold: {label:'On Hold', color: '#F59E0B'},
    archived: {label:'Archived', color: '#94A3B8'},
};

const ProjectsOverview = ({projects}: ProjectsOverviewProps) => {
    const navigate = useNavigate();

    return ( 
        <Paper elevation={0} sx={{p:2.5, borderRadius:3, border:'1px solid', borderColor:'divider'}}>
            <Stack direction='row' sx={{justifyContent:'space-between', alignItems:'center', mb:2}}>
                <Typography variant="h6">Active Projects</Typography>
                <Typography variant="body2" onClick={()=>navigate(paths.projects)} sx={{color: 'primary.main', fontWeight: 600, cursor: 'pointer'}}>
                    View All
                </Typography>
            </Stack>

            <Stack spacing={2}>
                {projects.map((project) => (
                    <Box 
                        key={project.id}
                        onClick={()=>navigate(`${paths.projects}/${project.id}`)}
                        sx={{
                            p:2,
                            borderRadius:2,
                            border: '1px solid',
                            borderColor: 'divider',
                            cursor: 'pointer',
                            transition: 'border-color 0.15s',
                            '&:hover': {borderColor: 'primary.main'}
                        }}
                        >
                            <Stack direction='row' sx={{justifyContent: 'space-between', alignItems: 'center', mb:1}}>
                                <Typography variant="subtitle2">{project.name}</Typography>
                                <Chip 
                                    label={statusConfig[project.status].label}
                                    size='small'
                                    sx={{
                                        height: 22,
                                        fontSize: '0.7rem',
                                        fontWeight: 600,
                                        bgcolor: `${statusConfig[project.status].color}1A`,
                                        color: statusConfig[project.status].color
                                    }}
                                />
                            </Stack>

                            <Stack direction='row' spacing={1.5} sx={{alignItems: 'center', mb:2}}>
                                <LinearProgress 
                                    variant="determinate" 
                                    value={project.progress}
                                    sx={{
                                        flex: 1,
                                        height: 6,
                                        borderRadius: 3,
                                        bgcolor: 'action.hover',
                                        '& .MuiLinearProgress-bar': { borderRadius: 3 },
                                    }}
                                />
                                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, minWidth: 32 }}>
                                    {project.progress}%
                                </Typography>
                            </Stack>

                            <Typography variant="caption" color="text.secondary">
                                {project.completedTaskCount}/{project.taskCount} tasks . {project.memberCount} members
                            </Typography>
                        </Box>
                ))}
            </Stack>
        </Paper>
    );
}
 
export default ProjectsOverview;