import type { ActivityItem } from "@/types";
import { formatInitials, formatRelativeTime } from "@/utils/formatters";
import { Avatar, Box, Paper, Stack, Typography } from "@mui/material";

interface RecentActivityProps {
    items: ActivityItem[];
}

const RecentActivity = ({items}: RecentActivityProps) => {
    return ( 
        <Paper elevation={0}
            sx={{
                 p: 2.5,
                borderRadius: 3,
                border: '1px solid',
                borderColor: 'divider',
                height: '100%',
            }}
        >
            <Typography variant="h6" sx={{ mb:2 }}>
                Recent Activitiy
            </Typography>

            <Stack spacing={0}>
                {items.map((item, idx) => (
                    <Box 
                        key={item.id}
                        sx={{
                            display: 'flex',
                            gap: 1.5,
                            alignItems: 'flex-start',
                            py: 1.5,
                            borderTop: idx === 0 ? 'none' : '1px solid',
                            borderColor: 'divider',
                        }}
                    >
                        <Avatar 
                            src={item.user.avatarUrl}
                            sx={{ width: 32, height: 32, fontSize: '0.7rem', bgcolor: 'primary.main', flexShrink: 0}}>
                                {formatInitials(item.user.name)}
                        </Avatar>

                        <Box sx={{ minWidth: 0 }}>
                            <Typography variant="body2" sx={{lineHeight: 1.5}}>
                                <Box component='span' sx={{fontWeight: 600}}>
                                    {item.user.name}
                                </Box>{' '}
                                {item.action}{' '}
                                <Box component='span' sx={{ fontWeight: 600}}>
                                    {item.target}
                                </Box>
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                {formatRelativeTime(item.createdAt)}
                            </Typography>
                        </Box>
                    </Box>
                ))}
            </Stack>
        </Paper>
     );
}
 
export default RecentActivity;