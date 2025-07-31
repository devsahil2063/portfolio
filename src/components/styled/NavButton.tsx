import { styled } from '@mui/material/styles';
import { Button } from '@mui/material';

export const NavButton = styled(Button)(({ theme }) => ({
  backgroundColor: '#ffffff',
  color: '#000000',
  borderRadius: '9px',
  fontSize: '13.19px',
  fontWeight: 500,
  fontFamily: 'Poppins, sans-serif',
  textTransform: 'none',
  padding: '8px 16px',
  '&:hover': {
    backgroundColor: '#f0f0f0'
  }
}));

export const ContactButton = styled(Button)(({ theme }) => ({
  backgroundColor: 'transparent',
  color: '#ffffff',
  border: '1px solid #333333',
  borderRadius: '9px',
  fontSize: '15px',
  fontWeight: 500,
  fontFamily: 'Poppins, sans-serif',
  textTransform: 'none',
  padding: '12px 24px',
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderColor: '#555555'
  }
}));