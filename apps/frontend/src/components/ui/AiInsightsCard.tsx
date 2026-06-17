import type { AiInsight } from '@/types';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import { Box, Chip, Paper, Stack, Typography } from '@mui/material';

interface AiInsightsCardProps {
    insights: AiInsight[];
};

const typeConfig: Record<AiInsight['type'], { label: string; color: string }> = {
  suggestion:  { label: 'Suggestion',  color: '#818CF8' },
  warning:     { label: 'Risk',        color: '#FCD34D' },
  achievement: { label: 'Achievement', color: '#4ADE80' },
};


const AiInsightsCard = ({insights}: AiInsightsCardProps) => {
    return ( 
        <Paper elevation={0} 
            sx={{
                p:2.5,
                borderRadius:3,
                height: '100%',
                background: 'linear-gradient(160deg, #312E81 0%, #1E1B4B 100%)',
                color: '#fff',
            }}>
                <Stack direction='row' spacing={1} sx={{ alignItems: 'center', mb:2}}>
                    <AutoAwesomeRoundedIcon sx={{ fontSize: 20, color: '#A5B4FC'}} />
                    <Typography variant='h6' sx={{color: "#fff"}}>
                        AI Insights
                    </Typography>
                </Stack>

                <Stack spacing={1.5} >
                    {insights.map((insight) => (
                        <Box 
                            key={insight.id}
                            sx={{
                                p: 1.75,
                                borderRadius: 2,
                                bgcolor: 'rgba(255,255,255,0.06)',
                                border: '1px solid rgba(255,255,255,0.08)',
                            }}>
                                <Stack direction='row' sx={{justifyContent: 'space-between', alignItems:'center', mb: 0.75}}>
                                    <Typography variant='subtitle2' sx={{color: '#fff'}} >
                                        {insight.title}
                                    </Typography>
                                    <Chip 
                                        label={typeConfig[insight.type].label}
                                        size='small'
                                        sx={{
                                            height: 20,
                                            fontSize: '0.65rem',
                                            fontWeight: 600,
                                            bgcolor: `${typeConfig[insight.type].color}26`,
                                            color: typeConfig[insight.type].color,
                                        }}
                                    />
                                </Stack>
                                <Typography variant='caption' sx={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.6 }}>
                                    {insight.description}
                                </Typography>
                        </Box>
                    ))}
                </Stack>
        </Paper>
     );
}
 
export default AiInsightsCard;