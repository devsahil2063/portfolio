import React from 'react';
import { Stack, Typography, Box } from '@mui/material';
import { GradientText } from './styled/GradientText';
import { TechTag } from './styled/TechTag';

const ExperienceSection: React.FC = () => {
  const technologies = ['React Native', 'React', 'JavaScript', 'Typescript'];

  return (
    <Stack
      alignItems="center"
      spacing={3}
      sx={{
        textAlign: 'center',
        padding: '80px 20px',
        maxWidth: '800px',
        margin: '0 auto'
      }}
    >
      <Typography variant="h2">
        Experience
      </Typography>
      
      <GradientText>
        Explore Now
      </GradientText>
      
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{
          width: '100%',
          maxWidth: '700px',
          marginTop: 4
        }}
      >
        <Typography variant="h3">
          WebHR / Software Engineer
        </Typography>
        
        <Typography
          sx={{
            fontSize: '10px',
            fontWeight: 400,
            color: '#e1e1e1',
            fontFamily: 'Inter, sans-serif'
          }}
        >
          MAY 2022 - PRESENT, HYDERABAD
        </Typography>
      </Stack>
      
      <Typography
        variant="caption"
        sx={{
          maxWidth: '705px',
          lineHeight: 1.6,
          textAlign: 'left',
          marginTop: 2
        }}
      >
        Currently, I am working on WebHR Mobile Application, WebHR is a Cloud based Social HR Software for SMEs by Verge Systems Inc. WebHR is 
        currently used in over 160 countries world wide by thousands of organizations to manage HR, As a React.js developer with 1.5 year of experience, I 
        have a strong foundation in creating dynamic and responsive mobile and web applications.
      </Typography>
      
      <Typography
        variant="caption"
        sx={{
          maxWidth: '705px',
          lineHeight: 1.6,
          textAlign: 'left',
          marginTop: 1
        }}
      >
        My experience with React Native has allowed me to develop cross-platform mobile applications that run seamlessly on both iOS and Android 
        platforms. Additionally, my proficiency in React.js has equipped me with the skills to create fast, scalable, and dynamic web pages with excellent 
        user experiences. I have a deep understanding of component-based architecture and state management, and I am well-versed in the latest web 
        development trends and technologies.
      </Typography>
      
      <Stack
        direction="row"
        spacing={1}
        sx={{
          marginTop: 3,
          alignSelf: 'flex-start',
          maxWidth: '705px'
        }}
      >
        {technologies.map((tech) => (
          <TechTag key={tech} label={tech} />
        ))}
      </Stack>
    </Stack>
  );
};

export default ExperienceSection;