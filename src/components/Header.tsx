import React from 'react';
import { Stack, Box } from '@mui/material';
import { NavButton } from './styled/NavButton';
import LogoIcon from './icons/LogoIcon';

const Header: React.FC = () => {
  return (
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="center"
      sx={{
        padding: '35px 121px',
        position: 'relative',
        zIndex: 10
      }}
    >
      <LogoIcon width={131} height={40} />
      
      <Stack direction="row" spacing={2}>
        <NavButton>About me</NavButton>
        <NavButton>Contact</NavButton>
      </Stack>
    </Stack>
  );
};

export default Header;