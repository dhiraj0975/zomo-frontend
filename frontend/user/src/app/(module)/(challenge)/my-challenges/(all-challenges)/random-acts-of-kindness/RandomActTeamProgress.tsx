'use client';
// Libraries
import React, { Fragment } from 'react';
import Image from 'next/image';
import styled from '@emotion/styled';
import _map from 'lodash/map';
import _findIndex from 'lodash/findIndex';
import _find from 'lodash/find';
import _size from 'lodash/size';

// Material-UI Components
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import EventIcon from '@mui/icons-material/Event';

// Common Components
import CardStyled from '@/components/Card';
import FallbackImage from '@/components/FallBackImage';
import FallBackImg from '@/components/FallBackImage/FallBackImg';
import { AddMemberForm } from '../../components/AddMember';

// Images
import { CoinIconPopup, WinnerIcon } from '@/images/icons/input';

// Styles
import Typography from '@mui/material/Typography';

// Contexts
import { useTranslation } from '@/contexts/LangContext';
import useAuth from '@/contexts/useAuth';

const StyledBox = styled(Box)`
  padding: 1rem;
  background-color: var(--module-card-back-color);
  border-radius: 8px;
  height: 100%;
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
    font-size: 0.875rem;
    color: var(--theme-color);
    white-space: nowrap;
  }
`;

const RandomActTeamProgress = ({
  data,
  Leaderboard,
  History,
  refreshList,
}: any) => {
  const TokenMockData = [
    {
      id: 1,
      title: data?.data?.myTeamDetails?.TotalEarnTokensText,
      tokenNumber: data?.data?.myTeamDetails?.TotalEarnTokens,
    },
    {
      id: 2,
      title: data?.data?.myTeamDetails?.TotalGivenTokensText,
      tokenNumber: data?.data?.myTeamDetails?.TotalGivenTokens,
    },
    {
      id: 3,
      title: data?.data?.myTeamDetails?.TotalLeftTeamGoalText,
      tokenNumber: data?.data?.myTeamDetails?.TotalLeftTeamGoal,
    },
  ];

  const { t } = useTranslation();
  const { user } = useAuth();

  const myTeamId = data?.data?.myTeamDetails?.id;
  const allTeams = data?.data?.allteams;
  const myTeamMember = data?.data?.myTeamDetails?.teamMember;
  const captainId = _find(myTeamMember, { is_captain: 0 })?.userdetail?.id;

  const teamIndex = _find(
    allTeams,
    (team: { id: any }) => team?.id === myTeamId
  );

  const teamRank = teamIndex?.ranking || 1;

  return (
    <Fragment>
      <CardStyled IncardTitle='Your Team Progress' mb='0' height='100%'>
        <Box
          className='overflow-y-auto'
          maxHeight={data?.sc?.hide_comment === 1 ? 700 : 490}
          height={'100%'}
        >
          <Stack spacing={2} direction='row' mt={{ xs: 2 }} pl={0.7}>
            <CustomBadge
              anchorOrigin={{
                vertical: 'top',
                horizontal: 'left',
              }}
              badgeContent={teamRank === 1 ? <WinnerIcon /> : teamRank}
            >
              <FallbackImage
                src={data?.data?.myTeamDetails?.logo}
                fallbackSrc={'/images/logo/company/avatar_0001.png'}
                alt='Team Logo'
                width={82}
                height={82}
                fallbackSrcSize={{ width: 82, height: 82 }}
                className='image-border-radius-50'
              />
            </CustomBadge>
            <Box>
              <Typography
                variant='h2'
                fontWeight={500}
                mt={'14px'}
                textTransform='capitalize'
              >
                {data?.data?.myTeamDetails?.tname}
              </Typography>
              {data?.joinDate && (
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
                    {data?.joinDate}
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
          <Box mt={{ xs: 2, md: 3 }}>
            <Typography
              variant='body2'
              fontWeight={500}
              color='var(--theme-color)'
            >
              {t('Team Members')}
            </Typography>
            <Box mt={2} mb={1}>
              {data?.sc?.team_created_from === 1 &&
                data?.sc?.team == 1 &&
                _size(myTeamMember) < data?.sc?.teamsize &&
                captainId !== user?.id && (
                  <AddMemberForm
                    data={data}
                    refreshList={refreshList}
                    isBioFootball={true}
                  />
                )}
            </Box>
            <Grid container spacing={2} paddingTop={1}>
              {_map(data?.data?.myTeamDetails?.teamMember, (item, index) => {
                return (
                  <Grid
                    size={{
                      xs: 6,
                      sm: 4,
                      md: !Leaderboard && History ? 3 : 4,
                      lg: !Leaderboard && History ? 2 : 3,
                      xl: !Leaderboard && History ? 2 : 3,
                    }}
                    key={index}
                  >
                    <Box
                      p={1.75}
                      height='100%'
                      bgcolor='var(--module-card-back-color)'
                      sx={{
                        borderRadius: '6px',
                        alignItems: 'center',
                        textAlign: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: 2,
                      }}
                    >
                      <FallBackImg
                        src={item?.user?.profile_image}
                        fallbackSrc={'/images/logo/company/avatar_0001.png'}
                        alt='Member Image'
                        width={60}
                        height={60}
                        fallbackSrcSize={{ width: 60, height: 60 }}
                        className='image-border-radius-50'
                      />

                      <Typography
                        fontSize='0.875rem'
                        fontWeight={500}
                        textAlign='center'
                      >
                        {`${item?.user?.first_name} ${item?.user?.last_name}`}
                      </Typography>
                    </Box>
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

export default RandomActTeamProgress;
