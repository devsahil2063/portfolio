import { styled } from '@mui/material/styles';
import { Chip } from '@mui/material';

export const TechTag = styled(Chip)(({ theme }) => ({
  backgroundColor: 'transparent',
  border: '1px solid #333333',
  borderRadius: '4px',
  color: '#e1e1e1',
  fontSize: '8px',
  fontWeight: 400,
  fontFamily: 'Inter, sans-serif',
  height: '24px',
  '& .MuiChip-label': {
    padding: '4px 8px'
  }
}));