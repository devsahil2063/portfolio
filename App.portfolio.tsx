import React from 'react';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import theme from './src/theme';
import Header from './src/components/Header';
import HeroSection from './src/components/HeroSection';
import AboutSection from './src/components/AboutSection';
import ExperienceSection from './src/components/ExperienceSection';
import ProjectsSection from './src/components/ProjectsSection';
import Footer from './src/components/Footer';

const createEmotionCache = () => {
  return createCache({
    key: "mui",
    prepend: true,
  });
};

const emotionCache = createEmotionCache();

const PortfolioApp: React.FC = () => {
  return (
    <CacheProvider value={emotionCache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box
          sx={{
            minHeight: '100vh',
            backgroundColor: '#000000',
            backgroundImage: 'url(/assets/background-pattern.svg)',
            backgroundRepeat: 'repeat',
            backgroundSize: 'cover',
            position: 'relative'
          }}
        >
          <Header />
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <Footer />
        </Box>
      </ThemeProvider>
    </CacheProvider>
  );
};

export default PortfolioApp;