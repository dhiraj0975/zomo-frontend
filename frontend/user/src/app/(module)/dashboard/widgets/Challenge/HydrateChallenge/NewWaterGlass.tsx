'use client';

import React from 'react';
import Box from '@mui/material/Box';
import useMediaQuery from '@mui/material/useMediaQuery';
import { keyframes } from '@emotion/react';
import Typography from '@mui/material/Typography';
import { SCREEN_SOLUTION } from '@common/constants/defaults';

interface CupProps {
  waterLevel: number; // Percentage from 0 to 100
  todaywaterlog?: any;
  dailyOzRequired?: any;
  isToday?: number;
  top?: string;
  left?: any;
  callFrom?: string;
}

const waveAnimation = keyframes`
0% {
  background-position-x: -100px;
}
50% {
  background-position-x: 0px;
}
100% {
  background-position-x: -100px;
}
`;

export const Cup: React.FC<CupProps> = ({
  waterLevel,
  todaywaterlog,
  dailyOzRequired,
  isToday,
  top,
  left,
  callFrom,
}) => {
  const backgroundY = 190 - (waterLevel / 100) * 200;
  const isLaptop = useMediaQuery(SCREEN_SOLUTION.LAPTOP);
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

  return (
    <Box
      sx={{
        position: 'relative',
        width: { xs: '150px', md: '170px' },
        height: '190px',
        border: '6px solid #eeeded',
        borderTop: '2px solid transparent',
        borderRadius: '40px',
        borderTopLeftRadius: '5px',
        borderTopRightRadius: '5px',
        backgroundImage: 'url("/images/water-waves.png")',
        backgroundRepeat: 'repeat-x',
        backgroundPosition: `0px ${backgroundY}px`,
        animation: `${waveAnimation} 20s ease-in-out infinite`,
        boxSizing: 'border-box',
        top: top || '0px',
        left: left || '0px',
      }}
    >
      {/* Handle */}
      {callFrom === 'dashboard' || isLaptop || isMobile ? null : (
        <Box
          sx={{
            content: '""',
            position: 'absolute',
            width: { xs: '40px', md: '38px' },
            left: '100%',
            top:
              backgroundY >= 150
                ? isToday === 1
                  ? '170px'
                  : '160px'
                : `${backgroundY + (isToday === 1 ? 30 : 20)}px`,
            border: '1px dashed #D9D9D9',
          }}
        />
      )}
      {/* Water Level */}
      <Box
        sx={{
          position: 'absolute',
          width: { xs: '80%', sm: '100%', md: '90%', lg: '80%', xl: '100%' },
          height: 'auto',
          left:
            callFrom === 'dashboard' || isLaptop || isMobile
              ? { xs: '110%', sm: '10%', md: '5%', lg: '0%', xl: '0%' }
              : '120%',
          top: {
            xs: backgroundY >= 150 ? '110px' : `${backgroundY}px`,
            md: '-20%',
            lg: backgroundY >= 150 ? '140px' : `${backgroundY}px`,
          },
          // top: '-20%',
          border: '1px solid #D9D9D9',
          borderRadius: '8px',
          backgroundColor: 'transparent',
          padding: '10px',
          boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)',
        }}
      >
        <Typography
          fontSize={'0.875rem'}
          fontWeight={500}
          color={'var(--primary-button-background-color)'}
        >
          {todaywaterlog}
        </Typography>
        <Typography
          fontSize={'0.875rem'}
          fontWeight={400}
          color={'var(--primary-button-background-color)'}
        >
          {dailyOzRequired}
        </Typography>
      </Box>
    </Box>
  );
};

export default Cup;
