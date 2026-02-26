'use client';
import RenderHTMLText from '@/components/HTMLText';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import React, { useState } from 'react';
import styled from '@emotion/styled';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import Image from 'next/image';
import { dispatch } from '@/redux/store';
import {
  emotionVideoClickPost,
  fitnessClickPost,
} from '@/redux/slices/commonSlice';
import useAuth from '@/contexts/useAuth';
import { useApiQueries } from '@/api';
import { useTranslation } from '@/contexts/LangContext';

const StyledBox = styled(Box)`
  border-radius: 30px;
  background-color: var(--body-background-color);
  padding: 24px;
  min-height: 420px;
  height: 100%;
  width: 100%;
  position: relative;
  transform-style: preserve-3d; /* Enables 3D transforms */
  transition: transform 0.6s;
  cursor: pointer;
`;

const StyledFlip = styled(Box, {
  shouldForwardProp: (prop) => !['right', 'top'].includes(prop),
})`
  position: absolute;
  right: ${({ right }: any) => right || '-2px'};
  top: ${({ top }: any) => top || '0px'};
  color: var(--black-color);
  text-align: center;
  background-color: var(--white-color) !important;
  padding: 6px 14px;
  border-radius: 0px 30px 0px 0px;
`;

const FrontContent = styled.div`
  width: 100%;
  height: 100%;
  backface-visibility: hidden; /* Hides the back side when flipped */
`;

const BackContent = styled.div`
  width: 100%;
  height: 100%;
  backface-visibility: hidden; /* Hides the front side when flipped */
  transform: rotateY(180deg); /* Flips the back content */
`;

const LeftFlipComponent = ({ data, type }: any) => {
  const { addUpdateQuery } = useApiQueries();
  const [isFlipped, setIsFlipped] = useState(false);
  const { user } = useAuth();
  const { t } = useTranslation();

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
    if (type === 'fitness') {
      dispatch(
        fitnessClickPost(addUpdateQuery, {
          activity_id: 4887,
          v_id: data?.id,
        })
      );
    } else {
      dispatch(
        emotionVideoClickPost(addUpdateQuery, {
          post_id: data?.id,
          user_id: user?.id,
          status: 1,
        })
      );
    }
  };

  return (
    <StyledBox
      onClick={handleFlip}
      sx={{ transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
    >
      {!isFlipped ? (
        <FrontContent>
          <StyledFlip>
            <Stack
              direction={'row'}
              alignItems={'center'}
              justifyContent={'center'}
              gap={1}
            >
              <Typography
                fontWeight={500}
                textAlign={'center'}
                textTransform={'capitalize'}
              >
                {t('flip')}
              </Typography>
              <ArrowRightAltIcon />
            </Stack>
          </StyledFlip>
          <Typography fontWeight={500} mb={'10px'}>
            {data?.title}
          </Typography>
          <Image
            src={
              data?.post_img
                ? data?.post_img
                : 'https://zomo-dev-frontend.s3.amazonaws.com/emotionalwellbeing/NotFound.png'
            }
            alt={data?.title}
            width={354}
            height={224}
            unoptimized
            style={{
              borderRadius: '27px',
              cursor: 'pointer',
              maxWidth: 354,
              width: '100%',
              minHeight: 224,
              objectFit: 'cover',
            }}
          />
          <RenderHTMLText text={data?.short_desc} />
        </FrontContent>
      ) : (
        <BackContent>
          <StyledFlip right={'-25px'} top={'-24px'}>
            <Stack
              direction={'row'}
              alignItems={'center'}
              justifyContent={'center'}
              gap={1}
            >
              <Typography fontWeight={500} textAlign={'center'}>
                {t('Back')}
              </Typography>
              <ArrowRightAltIcon />
            </Stack>
          </StyledFlip>
          <Typography fontWeight={500} mb={'16px'}>
            {data?.title}
          </Typography>

          <RenderHTMLText text={data?.more_desc} />
        </BackContent>
      )}
    </StyledBox>
  );
};

export default LeftFlipComponent;
