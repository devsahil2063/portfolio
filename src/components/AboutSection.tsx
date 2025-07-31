import React from 'react';
import { Stack, Typography, Box } from '@mui/material';
import { GradientText } from './styled/GradientText';

const AboutSection: React.FC = () => {
  return (
    <Stack
      alignItems="center"
      spacing={2}
      sx={{
        textAlign: 'center',
        padding: '80px 20px',
        maxWidth: '800px',
        margin: '0 auto'
      }}
    >
      <Typography variant="h2">
        About Me
      </Typography>
      
      <GradientText>
        Explore Now
      </GradientText>
      
      <Typography
        variant="body1"
        sx={{
          maxWidth: '708px',
          lineHeight: 1.6,
          marginTop: 3
        }}
      >
        As a passionate software engineer, I thrive on the intricate dance between logic and 
        creativity. Currently immersed in the dynamic world of <strong>WebHR</strong>, my expertise centers 
        around React Native, where I seamlessly blend technology with innovation.
      </Typography>
      
      <Typography
        variant="body1"
        sx={{
          maxWidth: '708px',
          lineHeight: 1.6,
          marginTop: 2
        }}
      >
        With a fervor for crafting elegant solutions, I navigate the ever-evolving landscape of 
        software development. My journey involves translating concepts into code, creating 
        seamless user experiences, and constantly pushing the boundaries of what's possible
      </Typography>
    </Stack>
  );
};

export default AboutSection;