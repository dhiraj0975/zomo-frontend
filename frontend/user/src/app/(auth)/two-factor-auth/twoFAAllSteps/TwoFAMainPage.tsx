'use client';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import styled from '@emotion/styled';
import React from 'react';
import _map from 'lodash/map';
import { useRouter } from 'next/navigation';

import {
  VeribyCode,
  VeribyEmail,
  VeribyPassKey,
} from '@/images/common/comminSvgFile';

const StyledStack = styled(Stack)`
  position: relative;
  padding-bottom: 1.5rem;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 0.5rem;
  margin-top: 1.5rem;
  max-width: 40rem;
  cursor: pointer;
  border-bottom: 1px solid #209985;
  // dont add border bottom to last child
  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 50%;
    width: 0;
    height: 2px;
    background-color: #d6e4e7;
    transition: width 0.4s ease-in-out, left 0.4s ease-in-out;
  }

  &:hover::after {
    width: 100%;
    left: 0;
  }
`;

const TwoFAMainPage = ({ authSteps }: any) => {
  const router = useRouter();

  const TwoStepVerificationData = [
    {
      id: 1,
      icon: <VeribyCode />,
      title: 'Get a verification by auhtneticator app',
      discription1: 'Lorem ipsum dolor sit amet,',
      discription2:
        'consectetur adipiscing elit, sed do eiusmod tempor incididunt',
    },
    {
      id: 2,
      icon: <VeribyCode />,
      title: 'Get a verification code at ***** ****11',
      discription1: 'Lorem ipsum dolor sit amet,',
      discription2:
        'consectetur adipiscing elit, sed do eiusmod tempor incididunt',
    },
    {
      id: 3,
      icon: <VeribyPassKey />,
      title: 'Use your passkey',
      discription1: 'Lorem ipsum dolor sit amet,',
      discription2:
        'consectetur adipiscing elit, sed do eiusmod tempor incididunt',
    },
    {
      id: 4,
      icon: <VeribyEmail />,
      title: 'Get a verification code at *****z@gmail.com',
      discription1: 'Lorem ipsum dolor sit amet,',
      discription2:
        'consectetur adipiscing elit, sed do eiusmod tempor incididunt',
    },
  ];

  return (
    <Box>
      <Typography fontSize='2rem' color='#D6E4E7' lineHeight={1}>
        Choose how you want to sign in:
      </Typography>
      {_map(TwoStepVerificationData, (item: any, index) => (
        <StyledStack
          direction='row'
          key={index}
          sx={{
            width: { xs: '100%', md: '640px' },
          }}
          onClick={() => {
            authSteps(index + 1);
            router.push(`/two-factor-auth?selectType=${index + 1}`);
          }}
        >
          <Box>{item?.icon}</Box>
          <Box>
            <Typography fontSize='1.125rem' color='#D6E4E7' lineHeight={1.5}>
              {item?.title}
            </Typography>
            <Typography
              fontSize='1rem'
              color='#D6E4E7'
              mt={'0.5rem'}
              lineHeight={1.5}
            >
              {item?.discription1}
            </Typography>
            <Typography fontSize='1rem' color='#D6E4E7' lineHeight={1.5}>
              {item?.discription2}
            </Typography>
          </Box>
        </StyledStack>
      ))}
    </Box>
  );
};

export default TwoFAMainPage;
