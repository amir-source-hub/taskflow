import type { SvgIconComponent } from '@mui/icons-material';
import { Box, Paper, Stack, Typography } from '@mui/material';

interface StatCardProps {
    label: string,
    value: string | number,
    icon: SvgIconComponent,
    iconColor: string,
    trend?: { value: string, positive: boolean},
}

const StatCard = ({label, value, icon: Icon, iconColor, trend}: StatCardProps) => {
    return ( 
        <Paper elevation={0} sx={{p:2.5, borderRadius:3, border:'1px solid', borderColor:'divider', height:'100%'}}>
            <Stack direction='row' sx={{justifyContent: 'space-between', alignItems: 'flex-start'}}>
                <Typography variant='body2' color='text.secondary' sx={{fontWeight: 500}}>{label}</Typography>
                <Box sx={{ 
                    width: 36,
                    height: 36,
                    borderRadius: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: `${iconColor}1A`,
                }}>
                    <Icon sx={{fontSize: 19, color: iconColor}} />
                </Box>
            </Stack>

            <Typography variant='h3' sx={{ mb: trend ? 0.5 : 0}}>
                {value}
            </Typography>

            {trend && (
                <Typography variant='caption' sx={{color: trend.positive ? 'success.main' : 'error.main', fontWeight:600}}>
                    {trend.value}
                </Typography>
            )}
        </Paper>
    );
}
 
export default StatCard;