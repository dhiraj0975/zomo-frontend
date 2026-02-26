'use client';
import Image from 'next/image';
import React, { Fragment, useEffect, useState } from 'react';
import styled from '@emotion/styled';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import { useTranslation } from '@/contexts/LangContext';
import { WinnerIcon } from '@/images/icons/input';
import Box from '@mui/material/Box';
import Badge from '@mui/material/Badge';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import ProgressBar from '@/components/ProgressBar';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { SCREEN_SOLUTION, UNDEFINED } from '@common/constants/defaults';
import FallbackImage from '@/components/FallBackImage';
import {
  getSingularPluralLabel,
  leaderBoardAsked,
} from '@common/helpers/defaults';

const StyledBox: any = styled(Box, {
  shouldForwardProp: (prop) => !['backgroundColor'].includes(prop),
})`
  padding: 1.25rem;
  border-radius: 12px;
  background-color: ${({ backgroundColor }: any) =>
    backgroundColor || 'var(--module-card-back-color)'};
`;

const CustomBadge = styled(Badge)`
  .MuiBadge-badge {
    width: 1.5rem;
    height: 1.5rem;
    border-radius: 50%;
    background-color: #fff;
    box-shadow: 0px 4px 4px 0px #00000040;
    left: 8%;
    top: 8%;
    font-size: 14px;
    white-space: nowrap;
    color: var(--primary-button-background-color);
  }
`;

const LeaderBoard = ({
  data,
  type,
  ranking,
  isBiked,
  isWeightCh = false,
  height = '300px',
}: any) => {
  const mainData = data;
  const real_steps = data?.sc?.rank_type === 'average_steps';
  const rank_type = data?.sc?.rank_type;
  const challengeType = data?.ch?.bio_challenge_type;
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const LeaderBoardData = data?.data?.toptenusers;
  const { t } = useTranslation();
  const Team = data?.sc?.team === 1;
  const Group = data?.sc?.group_status === 1;

  const leaderBoardListHeight = Team || Group ? '100%' : height;

  return (
    <StyledBox height='100%'>
      <Typography
        variant='body2'
        fontWeight={500}
        mb={2}
        color='var(--theme-color)'
      >
        {t('User Leaderboard')}
      </Typography>

      <Stack
        className='overflow-y-auto'
        height={!_isEmpty(LeaderBoardData) ? leaderBoardListHeight : 'auto'}
        maxHeight={'850px'}
        gap={2}
      >
        {_isEmpty(LeaderBoardData) ? (
          <Typography variant='body1' fontWeight={500} mt={2}>
            {t('The challenge has just begun. Log your activity today')}
          </Typography>
        ) : (
          _map(LeaderBoardData, (data, index: any) => (
            <StyledBox
              key={index}
              backgroundColor='var(--card-background-color)'
            >
              <Stack
                justifyContent={'space-between'}
                direction={'row'}
                gap={2}
                alignItems={'center'}
              >
                <Stack
                  direction={'row'}
                  spacing={{ xs: 1, sm: 2 }}
                  alignItems={'center'}
                >
                  <CustomBadge
                    anchorOrigin={{
                      vertical: 'top',
                      horizontal: 'left',
                    }}
                    badgeContent={index === 0 ? <WinnerIcon /> : index + 1}
                  >
                    <FallbackImage
                      src={data?.profile_image}
                      alt='Profile Image'
                      fallbackSrc={'/images/logo/company/avatar_0001.png'}
                      fallbackSrcSize={{
                        width: isMobile ? 40 : 50,
                        height: isMobile ? 40 : 50,
                      }}
                      height={isMobile ? 40 : 50}
                      width={isMobile ? 40 : 50}
                      className='image-border-radius-50'
                    />
                  </CustomBadge>
                  <Stack gap={0.5}>
                    <Typography fontWeight={500}>{data?.name}</Typography>
                    {ranking && (
                      <Typography
                        fontWeight={400}
                        color='var(--module-card-light-text-color)'
                      >
                        {t('Team')}:{''}
                        {data?.tname}
                      </Typography>
                    )}
                  </Stack>
                </Stack>
                {!isBiked && (
                  <Stack gap={0.5}>
                    {ranking ? (
                      <Fragment>
                        <Typography
                          variant='body1'
                          fontWeight={500}
                          textAlign={'end'}
                        >
                          {`${t('Touchdowns')}: ${
                            data?.touchdowns?.toLocaleString() || 0
                          }`}
                        </Typography>
                        <Typography
                          variant='body1'
                          fontWeight={500}
                          textAlign={'end'}
                        >
                          {`${t('Score')}: ${
                            data?.score?.toLocaleString() || 0
                          }`}
                        </Typography>
                      </Fragment>
                    ) : isWeightCh ? (
                      <Typography
                        fontSize='0.875rem'
                        fontWeight={500}
                        color='var(--module-card-light-text-color)'
                      >
                        {mainData?.sc?.rank_type === 'weight_loss_per'
                          ? `${t('Percentage Loss :')}`
                          : mainData?.sc?.rank_type === 'weight_loss_per_avg'
                          ? `${t('Avg. Percentage Loss :')}`
                          : `${t('Weight Loss :')}`}{' '}
                        <span
                          style={{
                            fontSize: '1.3rem',
                            fontWeight: 500,
                            color: 'var(--theme-color)',
                          }}
                        >
                          {mainData?.sc?.rank_type === 'weight_loss'
                            ? `${data?.uweightloss || 0} ${t('Lbs')}`
                            : `${data?.weightloosper || 0}%`}
                        </span>
                      </Typography>
                    ) : (
                      <Typography
                        variant='body1'
                        fontWeight={500}
                        textAlign={'end'}
                        textTransform={'capitalize'}
                      >
                        {real_steps
                          ? data?.averagestep?.toLocaleString()
                          : data?.completedsteps?.toLocaleString()}{' '}
                        {challengeType === 'Mile_layout'
                          ? rank_type === 'average_steps'
                            ? t(
                                getSingularPluralLabel(
                                  data?.averagestep,
                                  t('Avg. Miles'),
                                  t('Avg. Mile')
                                )
                              )
                            : t(
                                getSingularPluralLabel(
                                  data?.completedsteps,
                                  t('Total Miles'),
                                  t('Total Mile')
                                )
                              )
                          : type === 'Oz'
                          ? 'Oz'
                          : rank_type === 'average_steps'
                          ? `${t(type) || ''}`
                          : `${t('Total')} ${t(type) || ''}`}
                      </Typography>
                    )}
                  </Stack>
                )}
              </Stack>
              {isBiked === true && (
                <ProgressBar
                  progress={data?.progress}
                  height={8}
                  showProgress={true}
                  rightText={`${data?.progress}% Completed`}
                  bottomLeftText={`${data?.completedsteps?.toLocaleString()}% Miles Completed`}
                  bottomRightText={`${data?.averagestep?.toLocaleString()}% Avg Daily Miles`}
                  blSize={16}
                  blWeight={400}
                />
              )}
            </StyledBox>
          ))
        )}
      </Stack>
    </StyledBox>
  );
};

export default LeaderBoard;
