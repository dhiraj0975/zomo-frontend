'use client';
import CardStyled from '@/components/Card';
import useAuth from '@/contexts/useAuth';
import Typography from '@mui/material/Typography';
import styled from '@emotion/styled';
import _map from 'lodash/map';
import { useTranslation } from '@/contexts/LangContext';
import { CoinIconPopup, WinnerIcon } from '@/images/icons/input';
import Box from '@mui/material/Box';
import Badge from '@mui/material/Badge';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Image from 'next/image';
import moment from 'moment';
import { Fragment } from 'react';
import FallbackImage from '@/components/FallBackImage/FallBackImg';
import EventIcon from '@mui/icons-material/Event';

const StyledBox = styled(Box)`
  padding: 1rem;
  height: 100%;
  background-color: var(--module-card-back-color);
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  flex-direction: column;
`;

const CustomBadge = styled(Badge)`
  .MuiBadge-badge {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background-color: #fff;
    box-shadow: 0px 4px 4px 0px #00000040;
    left: 8%;
    top: 8%;
    font-size: 14px;
    color: var(--theme-color);
    white-space: nowrap;
  }
`;

const RandomActUserProgress = ({ data }: any) => {
  const TokenMockData = [
    {
      id: 1,
      title: data?.data?.MyTotalEarnTokensText,
      tokenNumber: data?.data?.MyTotalEarnTokens,
    },
    {
      id: 2,
      title: data?.data?.MyTotalGivenTokensText,
      tokenNumber: data?.data?.MyTotalGivenTokens,
    },
    {
      id: 3,
      title: data?.data?.TotalLeftTokensText,
      tokenNumber: data?.data?.TotalLeftTokens,
    },
  ];

  const { user } = useAuth();
  const { t } = useTranslation();

  return (
    <Fragment>
      <CardStyled IncardTitle='My Progress' mb='0' height='100%'>
        <Box className='overflow-y-auto' maxHeight={489} height={'100%'} p={0}>
          <Stack spacing={2} direction='row' mt={3}>
            <Box>
              <CustomBadge
                anchorOrigin={{
                  vertical: 'top',
                  horizontal: 'left',
                }}
                badgeContent={<WinnerIcon />}
              >
                <FallbackImage
                  src={user?.profile_image}
                  alt='progress'
                  width={82}
                  height={82}
                  className='image-border-radius-50'
                  fallbackSrc={'/images/logo/company/avatar_0001.png'}
                  fallbackSrcSize={{ width: 82, height: 82 }}
                />
              </CustomBadge>
            </Box>
            <Box>
              <Typography variant='h2' fontWeight={500} mt={'14px'}>
                {user?.full_name}
              </Typography>
              {data?.challengeDetails?.sdate &&
                data?.challengeDetails?.edate && (
                  <Stack alignItems='center' direction='row' gap={0.8}>
                    <EventIcon
                      sx={{
                        color: 'var(--light-color)',
                        fontSize: '1.125rem',
                      }}
                    />

                    <Typography
                      color='var(--light-color)'
                      fontWeight={400}
                      mt={0.5}
                      fontSize='0.875rem'
                    >
                      {data?.challengeDetails?.sdate} -{' '}
                      {data?.challengeDetails?.edate}
                    </Typography>
                  </Stack>
                )}
            </Box>
          </Stack>
          <Box mt={{ xs: 2, md: 3 }}>
            <Grid container spacing={2}>
              {_map(TokenMockData, (item, index) => {
                return (
                  <Grid size={{ xs: 6, sm: 6, md: 4 }} key={index}>
                    <StyledBox>
                      <Typography
                        fontSize='1rem'
                        fontWeight={400}
                        color='var(--theme-color)'
                      >
                        {item?.title}
                      </Typography>

                      <Stack
                        alignItems='center'
                        direction='row'
                        gap={{ xs: 0.5, md: 1 }}
                        mt={{ xs: 1, md: 1.5 }}
                      >
                        <Box
                          width={50}
                          height={50}
                          display='flex'
                          alignItems='center'
                          justifyContent='center'
                        >
                          <Image
                            src='/images/icons/Token.gif'
                            alt='Coin Icon'
                            width={100}
                            unoptimized
                            height={100}
                          />
                        </Box>
                        <Typography
                          fontSize='1.25rem'
                          color='var(--module-card-light-text-color)'
                        >
                          {`x ${item?.tokenNumber}`}
                        </Typography>
                      </Stack>
                    </StyledBox>
                  </Grid>
                );
              })}
            </Grid>
          </Box>
        </Box>
      </CardStyled>
    </Fragment>
  );
};

export default RandomActUserProgress;
