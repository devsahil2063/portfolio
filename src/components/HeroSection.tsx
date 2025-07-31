import React from 'react';
import { Stack, Typography, Box } from '@mui/material';
import { ContactButton } from './styled/NavButton';

const HeroSection: React.FC = () => { 
  return (
    <Stack
      alignItems="center"
      spacing={3}
      sx={{
        textAlign: 'center',
        padding: '0 20px',
        marginTop: '50px'
      }}
    >
      <Box
        component="img"
        src="/assets/avatar.svg"
        alt="Ibrahim Memon - Software Engineer"
        sx={{
          width: 231,
          height: 231,
          marginBottom: 2
        }}
      />
      
      <Typography variant="h1">
        Ibrahim Memon!
      </Typography>
      
      <Typography variant="subtitle1">
        I do Code & Chill 🍿
      </Typography>
      
      <Typography
        variant="body2"
        sx={{
          maxWidth: '589px',
          lineHeight: 1.5,
          marginBottom: 3
        }}
      >
        Passionate Software Engineer with a focus on React Native development,
        dedicated to crafting elegant and user-friendly mobile applications.
      </Typography>
      
      <ContactButton>
        Contact Me
      </ContactButton>
    </Stack>
  );
};

export default HeroSection;