import React from 'react';
import { Stack, Typography, Box } from '@mui/material';
import { GradientText } from './styled/GradientText';
import { ProjectCard } from './styled/ProjectCard';

const ProjectsSection: React.FC = () => {
  const projects = [
    {
      id: 1,
      name: 'WebHR',
      description: 'Designed a modern UI website comprising more than 50 screens, along with the integration of a blog using Next.js.',
      image: '/assets/webhr-project.png'
    },
    {
      id: 2,
      name: 'HireSide',
      description: 'Developed a web application on Next.js that allows users to apply for jobs, create job posts, and manage their company profiles.',
      image: '/assets/hireside-project.png'
    },
    {
      id: 3,
      name: 'Verge Systems',
      description: 'Developed the Verge Systems website using React.js.',
      image: '/assets/verge-systems-project.png'
    },
    {
      id: 4,
      name: 'Payoasis',
      description: 'Designed the modern UI for a banking website utilizing Gatsby.',
      image: '/assets/payoasis-project.png'
    }
  ];

  return (
    <Stack
      alignItems="center"
      spacing={3}
      sx={{
        textAlign: 'center',
        padding: '80px 20px',
        maxWidth: '900px',
        margin: '0 auto'
      }}
    >
      <Typography variant="h2">
        Projects
      </Typography>
      
      <GradientText>
        Explore Now
      </GradientText>
      
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '24px',
          marginTop: 4,
          width: '100%',
          maxWidth: '800px'
        }}
      >
        {projects.map((project) => (
          <ProjectCard key={project.id}>
            <Box
              component="img"
              src={project.image}
              alt={project.name}
              sx={{
                width: 60,
                height: 40,
                objectFit: 'cover',
                borderRadius: '4px',
                flexShrink: 0
              }}
            />
            
            <Stack spacing={0.5} sx={{ flex: 1, textAlign: 'left' }}>
              <Typography
                variant="h4"
                sx={{
                  color: '#000000',
                  fontSize: '16.22px',
                  fontWeight: 800,
                  letterSpacing: '-0.49px'
                }}
              >
                {project.name}
              </Typography>
              
              <Typography
                sx={{
                  color: '#878787',
                  fontSize: '6px',
                  fontWeight: 500,
                  letterSpacing: '-0.18px',
                  fontFamily: 'Inter, sans-serif',
                  lineHeight: 1.4
                }}
              >
                {project.description}
              </Typography>
            </Stack>
          </ProjectCard>
        ))}
      </Box>
    </Stack>
  );
};

export default ProjectsSection;