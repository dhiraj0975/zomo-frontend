'use client';

import Box from '@mui/material/Box';
import styled from '@emotion/styled';
import Typography from '@mui/material/Typography';
import Button from '@/components/Button';
import { useRouter } from 'next/navigation';
import _map from 'lodash/map';
import Image from 'next/image';
import Stack from '@mui/material/Stack';

const StyledBox = styled(Box)`
  position: absolute;
  top: 15%;
  z-index: 10000;
  left: 50%;
  transform: translate(-50%, -50%);

  .MuiPaper-root {
    background-color: transparent !important;
  }
`;

const StyledBox2 = styled(Box)`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1;
  background-color: var(--body-background-color);
  min-height: 270px;
  width: 100%;
  border-radius: 20px;
  box-shadow: 0px 0px 10px 0px #0000001a;
  padding: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;

const MoveMoreCompletion = ({ close, popupDetails }: any) => {
  const router = useRouter();
  const handleButtonClick = () => {
    close();
    router.push(
      `/my-challenges/${popupDetails?.challengeID}?${popupDetails?.challengeType}`
    );
  };

  return (
    <div>
      <Box minHeight={420} position='relative'>
        <StyledBox>
          <Image
            src={popupDetails?.image}
            alt='challenge'
            width={130}
            height={130}
            style={{
              borderRadius: '50%',
            }}
            unoptimized
          />
        </StyledBox>
        <StyledBox2>
          <Typography
            variant='h2'
            fontWeight={500}
            color='var(--text-color)'
            textAlign='center'
            mb={2}
            mt={10}
          >
            {popupDetails?.headingLine}
          </Typography>
          <Typography
            variant='h2'
            fontWeight={500}
            color='var(--text-color)'
            textAlign='center'
            mb={2}
          >
            {popupDetails?.challengeName}
          </Typography>
          <Typography
            color='var(--placeholder-text-color)'
            textAlign='center'
            mb={3}
          >
            {popupDetails?.content}
          </Typography>
          <Stack
            direction='row'
            justifyContent='center'
            alignItems='center'
            gap={2}
          >
            <Button
              onClick={() => {
                handleButtonClick();
              }}
              text='Back to Challenge'
              HoverbgColor='var(--primary-button-background-color)'
              HoverColor='white'
              width={158}
            />

            <Button
              className='outline-primary'
              onClick={() => {
                close();
              }}
              text='Close'
              HoverbgColor='var(--primary-button-background-color)'
              HoverColor='white'
              width={80}
            />
          </Stack>
        </StyledBox2>
      </Box>
    </div>
  );
};

export default MoveMoreCompletion;
