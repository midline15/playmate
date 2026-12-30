import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#171A21',
      paper: '#243447',
    },
    primary: { main: '#66C0F4' },
    secondary: { main: '#1999FF' },
    text: {
      primary: '#FFFFFF',
      secondary: '#A7B4C2',
    },
    divider: '#35475A',
  },
});

export default theme;
