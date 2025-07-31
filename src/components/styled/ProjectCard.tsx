import { styled } from '@mui/material/styles';
import { Paper } from '@mui/material';

export const ProjectCard = styled(Paper)(({ theme }) => ({
  backgroundColor: '#ffffff',
  borderRadius: '8px',
  padding: '16px',
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  minHeight: '80px',
  border: 'none',
  boxShadow: 'none'
}));