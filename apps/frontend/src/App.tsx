// import { Box, Typography, Button } from '@mui/material';
// import { useThemeContext } from '@/hooks/useThemeContext';
import AppRouter from '@/routes/AppRouter';

function App() {
  // const { mode, toggleTheme } = useThemeContext(); 
  return (
    // <Box sx={{minHeight: '100vh', display:'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' , gap: 2}}>
    //   <Typography variant='h1'>TaskFlow AI</Typography>
    //   <Typography variant='body1' color='text.secondary'>
    //     current Mode: {mode}
    //   </Typography>
    //   <Button variant='contained' onClick={toggleTheme}>
    //     Toggle {mode === 'light' ? 'dark' : 'light'} Mode
    //   </Button>

      <AppRouter />
    // </Box>
  )

}

export default App;
