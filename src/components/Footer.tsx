import React from 'react';
import { Stack, Typography, IconButton } from '@mui/material';
import GitHubIcon from './icons/GitHubIcon';
import InstagramIcon from './icons/InstagramIcon';
import LinkedInIcon from './icons/LinkedInIcon';
import XIcon from './icons/XIcon';
import FigmaIcon from './icons/FigmaIcon';

const Footer: React.FC = () => {
  return (
    <Stack
      alignItems="center"
      spacing={3}
      sx={{
        padding: '60px 20px 40px',
        textAlign: 'center'
      }}
    >
      <Stack direction="row" spacing={5}>
        <IconButton sx={{ padding: 0 }}>
          <GitHubIcon width={15} height={15} color="#ffffff" />
        </IconButton>
        <IconButton sx={{ padding: 0 }}>
          <InstagramIcon width={13} height={13} color="#ffffff" />
        </IconButton>
        <IconButton sx={{ padding: 0 }}>
          <LinkedInIcon width={15} height={15} color="#ffffff" />
        </IconButton>
        <IconButton sx={{ padding: 0 }}>
          <XIcon width={15} height={13} color="#ffffff" />
        </IconButton>
      </Stack>
      
      <Stack direction="row" alignItems="center" spacing={1}>
        <Typography
          sx={{
            fontSize: '10px',
            fontWeight: 500,
            color: '#e1e1e1',
            fontFamily: 'Inter, sans-serif'
          }}
        >
          Loosely designed in
        </Typography>
        <FigmaIcon width={7} height={11} color="#ffffff" />
        <Typography
          sx={{
            fontSize: '10px',
            fontWeight: 500,
            color: '#e1e1e1',
            fontFamily: 'Inter, sans-serif'
          }}
        >
          Figma and coded in Visual Studio Code by yours truly. Built with Next.js
          and Tailwind CSS, deployed with Vercel. All text is set in the Inter typeface.
        </Typography>
      </Stack>
    </Stack>
  );
};

export default Footer;