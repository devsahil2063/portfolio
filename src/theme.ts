import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#000000',
      paper: '#000000'
    },
    primary: {
      main: '#ffffff',
      contrastText: '#000000'
    },
    secondary: {
      main: '#e1e1e1'
    },
    text: {
      primary: '#ffffff',
      secondary: '#e1e1e1',
      disabled: '#878787'
    },
    grey: {
      50: '#f5f5f5',
      100: '#e1e1e1',
      200: '#d4d4d4',
      300: '#a3a3a3',
      400: '#878787',
      500: '#737373',
      600: '#525252',
      700: '#404040',
      800: '#262626',
      900: '#171717'
    }
  },
  typography: {
    fontFamily: 'Inter, Poppins, sans-serif',
    h1: {
      fontFamily: 'Poppins, sans-serif',
      fontSize: '63.42px',
      fontWeight: 700,
      letterSpacing: '-3.81px',
      color: '#ffffff'
    },
    h2: {
      fontFamily: 'Inter, sans-serif',
      fontSize: '45px',
      fontWeight: 800,
      letterSpacing: '-1.35px',
      textTransform: 'uppercase',
      color: '#ffffff'
    },
    h3: {
      fontFamily: 'Inter, sans-serif',
      fontSize: '17.58px',
      fontWeight: 800,
      color: '#ffffff'
    },
    h4: {
      fontFamily: 'Inter, sans-serif',
      fontSize: '16.22px',
      fontWeight: 800,
      letterSpacing: '-0.49px',
      color: '#ffffff'
    },
    subtitle1: {
      fontFamily: 'Inter, sans-serif',
      fontSize: '26.11px',
      fontWeight: 600,
      color: '#878787'
    },
    subtitle2: {
      fontFamily: 'Inter, sans-serif',
      fontSize: '11px',
      fontWeight: 500,
      letterSpacing: '6.60px',
      textTransform: 'uppercase'
    },
    body1: {
      fontFamily: 'Inter, sans-serif',
      fontSize: '17px',
      fontWeight: 500,
      color: '#e1e1e1'
    },
    body2: {
      fontFamily: 'Poppins, sans-serif',
      fontSize: '16px',
      fontWeight: 500,
      color: '#e1e1e1'
    },
    caption: {
      fontFamily: 'Inter, sans-serif',
      fontSize: '10px',
      fontWeight: 500,
      color: '#e1e1e1'
    },
    button: {
      fontFamily: 'Poppins, sans-serif',
      fontSize: '15px',
      fontWeight: 500,
      textTransform: 'none'
    }
  },
  shape: {
    borderRadius: 9
  }
});

export default theme;