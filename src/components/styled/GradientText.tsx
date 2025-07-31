import { styled } from '@mui/material/styles';
import { Typography } from '@mui/material';

export const GradientText = styled(Typography)(({ theme }) => ({
  background: 'linear-gradient(95.28deg, rgba(156,131,255,1) 57.08%, rgba(255,144,81,1) 87.77%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
  fontFamily: 'Inter, sans-serif',
  fontSize: '11px',
  fontWeight: 500,
  letterSpacing: '6.60px',
  textTransform: 'uppercase'
}));