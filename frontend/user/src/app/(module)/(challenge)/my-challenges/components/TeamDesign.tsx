'use client';

// Libraries
import { Fragment, useEffect, useRef } from 'react';
import React, { useState } from 'react';
import Image from 'next/image';
import styled from '@emotion/styled';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _find from 'lodash/find';
import _size from 'lodash/size';
import _isEmpty from 'lodash/isEmpty';

// Material-UI Components
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Grid from '@mui/material/Grid';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';

// Common Components
import IconButtonStyled from '@/components/IconButton';
import ProgressBar from '@/components/ProgressBar';

// Contexts
import { useTranslation } from '@/contexts/LangContext';
import ButtonStyled from '@/components/Button';
import { BUTTON_TYPE, DATA_NOT_FOUND, NULL } from '@common/constants/defaults';
import { AddMemberForm } from './AddMember';
import Stack from '@mui/material/Stack';
import ChipStyled from '@/components/Chip';
import UsersDetailsComponet, { StatBlock } from './UsersDetailsComponet';
import DomainOutlinedIcon from '@mui/icons-material/DomainOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import CustomTooltip from '@/components/Tooltip';
import useAuth from '@/contexts/useAuth';
import { useSearchParams } from 'next/navigation';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { getSingularPluralLabel } from '@common/helpers/defaults';

const StyledBox: any = styled(Box, {
  shouldForwardProp: (prop) => !['backgroundColor'].includes(prop),
})`
  padding: 1.25rem;
  border-radius: 12px;
  background-color: ${({ backgroundColor }: any) =>
    backgroundColor || 'var(--module-card-back-color)'};
`;

const TeamDesign = ({
  data,
  type,
  refreshList,
  isTrackLayout,
  isWeightCh = false,
  ranking = false,
  showLeaderBoardProgress = true,
  isTrekCh = false,
}: any) => {
  const searchParams = useSearchParams();
  const tab: any = searchParams.get('tab');
  const tabId = tab === '1' ? 1 : 2;
  const TeamData = data?.data?.allteams || [];
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const { t } = useTranslation();
  const [showTeamMember, setShowTeamMember] = useState(true);
  const [teamMembers, setTeamMembers] = useState<any[]>([]);
  const [selectedTeamId, setselectedTeamId] = useState<any>(null);
  const myTeamId = data?.data?.myTeamDetails?.id;

  const isStepChallenge =
    data?.ch?.challenge_type === 'A' && data?.ch?.bio_challenge_type == '';
  const isMileChallenge =
    data?.ch?.challenge_type === 'A' &&
    data?.ch?.bio_challenge_type == 'Mile_layout';
  const isTrekChallenge =
    data?.ch?.challenge_type === 'A' &&
    data?.ch?.bio_challenge_type == 'Trek_step';
  const team_leaderboard =
    data?.sc?.leaderboard_setting === 2 || data?.sc?.leaderboard_setting === 3;

  const isStepTypeChallenge =
    isStepChallenge || isMileChallenge || isTrekChallenge;

  useEffect(() => {
    if (!selectedTeamId) return;

    const selectedTeam = _find(data?.data?.allteams, { id: selectedTeamId });
    setTeamMembers(selectedTeam?.teamMember || []);
  }, [data]);

  const handleTeamClick = (team: any) => {
    setselectedTeamId(team?.id);
    setTeamMembers(team?.teamMember || []);
    setShowTeamMember(false);
    // Scroll to top of the container
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  };

  useEffect(() => {
    if (data?.sc?.teamsize === _size(data?.data?.myTeamDetails?.teamMember)) {
      setShowTeamMember(true);
    }
  }, [data?.data?.myTeamDetails?.teamMember]);

  const getTouchdownLabel = () => {
    if (
      data?.ch?.challenge_type === 'B' &&
      data?.ch?.bio_challenge_type === 'Football'
    ) {
      return `${t('Touchdowns')} :`;
    }
    if (data?.sc?.rank_type === 'weight_loss_per') {
      return `${t('Total Percentage Loss')} :`;
    }
    return `${t('Touchdowns')} :`;
  };

  const getStatValue = (source: any) => {
    if (
      data?.ch?.challenge_type === 'B' &&
      data?.ch?.bio_challenge_type === 'Football'
    ) {
      return source?.touchdown || 0;
    }
    if (data?.sc?.rank_type === 'weight_loss_per') {
      return `${source?.weightloosperavg || 0}%`;
    }
    return source?.touchdown || 0;
  };

  const getWeightLabel = () => {
    switch (data?.sc?.rank_type) {
      case 'weight_loss_per':
        return `${t('Total Percentage Loss')} :`;
      case 'weight_loss_per_avg':
        return `${t('Avg. Percentage Loss')} :`;
      default:
        return `${t('Weight Loss')} :`;
    }
  };
  const showLeaderBoardPrgress = _filter(
    TeamData,
    (team) => team?.show_team === 1
  );

  const teamListHeight =
    _size(TeamData) > 5 || _size(teamMembers) > 5 ? 850 : '100%';

  const isHiddenTeam =
    (isTrekCh && !team_leaderboard) ||
    (isMileChallenge && data?.in_ranking !== 0 && team_leaderboard) ||
    (isStepChallenge && data?.in_ranking !== 0 && team_leaderboard);

  return (
    <StyledBox height='100%'>
      {showTeamMember == true ? (
        <Fragment>
          <Typography
            variant='body2'
            fontWeight={500}
            mb={2}
            color='var(--theme-color)'
          >
            {t(
              _size(TeamData) <= 1 || isHiddenTeam
                ? t('Team Leaderboard')
                : t('Teams Leaderboard')
            )}
          </Typography>

          <Stack
            overflow='auto'
            ref={scrollContainerRef}
            height={'100%'}
            maxHeight={teamListHeight}
            gap={2}
            p={0.3}
          >
            {TeamData?.length > 1 &&
            !ranking &&
            !isWeightCh &&
            showLeaderBoardPrgress?.length > 1 &&
            showLeaderBoardProgress ? (
              <Box mb={1}>
                {isStepTypeChallenge ? (
                  <ProgressBar
                    progress={data?.data?.leaderboard?.progress || 0}
                    height={8}
                    showProgress={true}
                    centeredProgress={false}
                    topText={data?.data?.leaderboard?.rightText || ''}
                    bottomText={data?.data?.leaderboard?.bottomRightText || ''}
                  />
                ) : (
                  <ProgressBar
                    progress={data?.data?.leaderboard?.progress || 0}
                    height={8}
                    showProgress={true}
                    rightText={data?.data?.leaderboard?.rightText || ''}
                    leftText={data?.data?.leaderboard?.leftText || ''}
                    bottomLeftText={
                      data?.data?.leaderboard?.bottomLeftText || ''
                    }
                    bottomRightText={
                      data?.data?.leaderboard?.bottomRightText || ''
                    }
                    centeredProgress={false}
                  />
                )}
              </Box>
            ) : null}
            {TeamData?.length === 0 ? (
              <Typography> {t('NO_RECORD_FOUND', DATA_NOT_FOUND)}</Typography>
            ) : (
              _map(TeamData, (item) => {
                if (item?.show_team === 0) return;
                const captain = _filter(item?.teamMember, { iscaptain: 1 }); // isweightch and  data?.sc?.display_ranking === 'Yes' then show only my team
                if (
                  (isWeightCh && data?.sc?.display_ranking === 'No') ||
                  (isTrekCh && !team_leaderboard) ||
                  (isMileChallenge &&
                    data?.in_ranking !== 0 &&
                    team_leaderboard)
                ) {
                  if (item?.id !== myTeamId) return;
                }

                return (
                  <StyledBox
                    backgroundColor={'var(--card-background-color)'}
                    sx={{
                      position: 'relative',
                      ':hover': {
                        boxShadow:
                          '0px 0px 4px 1px var(--primary-button-background-color)',
                      },
                    }}
                    key={item?.id}
                    onClick={() => handleTeamClick(item)}
                  >
                    <Stack
                      direction='row'
                      justifyContent='space-between'
                      alignItems='center'
                    >
                      <UsersDetailsComponet
                        image={item?.logo}
                        name={item?.tname}
                        ranking={isHiddenTeam ? 0 : item?.ranking}
                        secondaryText={
                          captain?.[0]?.userdetail?.name && (
                            <Typography>{`${t('Captain')}: ${
                              captain?.[0]?.userdetail?.name
                            }`}</Typography>
                          )
                        }
                      />
                      <Stack
                        direction='row'
                        justifyContent='space-between'
                        alignItems='center'
                        gap={myTeamId === item?.id ? 1 : 0}
                      >
                        {myTeamId === item?.id && (
                          <ChipStyled
                            label='My Team'
                            className='approved'
                            radius='8'
                            backgroundColor='#EDF4FE'
                            textColor='#0065A0'
                            border={'1px solid #0065A0'}
                            width='max-content'
                          />
                        )}
                        <ChevronRightIcon sx={{ cursor: 'pointer' }} />
                      </Stack>
                    </Stack>
                    {!isWeightCh && !ranking && (
                      <Box mt='12px'>
                        {tabId === 1 ? (
                          isStepTypeChallenge ? (
                            <ProgressBar
                              progress={
                                item?.today?.progress >= '100'
                                  ? 100
                                  : item?.today?.progress || 0
                              }
                              topText={item?.today?.leftText || ''}
                              bottomText={item?.today?.bottomRightText || ''}
                              height={8}
                              showProgress={true}
                            />
                          ) : (
                            <ProgressBar
                              progress={item?.today?.progress || 0}
                              height={8}
                              showProgress={true}
                              leftText={item?.today?.leftText || ''}
                              rightText={item?.today?.rightText || ''}
                              bottomLeftText={item?.today?.bottomLeftText || ''}
                              bottomRightText={
                                item?.today?.bottomRightText || ''
                              }
                            />
                          )
                        ) : isStepTypeChallenge ? (
                          <ProgressBar
                            progress={item?.progress || 0}
                            height={8}
                            showProgress={true}
                            topText={item?.leftText || ''}
                            bottomText={item?.bottomRightText || ''}
                          />
                        ) : (
                          <ProgressBar
                            progress={item?.progress || 0}
                            height={8}
                            showProgress={true}
                            leftText={item?.leftText || ''}
                            rightText={item?.rightText || ''}
                            bottomLeftText={item?.bottomLeftText || ''}
                            bottomRightText={item?.bottomRightText || ''}
                          />
                        )}
                      </Box>
                    )}
                    {isWeightCh ? (
                      <StatBlock
                        label={getWeightLabel()}
                        value={
                          data?.sc?.rank_type === 'weight_loss'
                            ? `${item?.weightloss || 0} ${t('Lbs')}`
                            : `${item?.weightloosperavg || 0}%`
                        }
                      />
                    ) : (
                      ranking && (
                        <Stack
                          direction='row'
                          alignItems='flex-start'
                          flexWrap={'wrap'}
                          columnGap={{ xs: 1, sm: 1, md: 2, lg: 3 }}
                          rowGap={1}
                        >
                          <StatBlock
                            label={getTouchdownLabel()}
                            value={getStatValue(item)}
                          />
                          {data?.sc?.rank_type !== 'weight_loss_per' && (
                            <StatBlock
                              label={`${t('Yards')} :`}
                              value={item?.teamyard || 0}
                            />
                          )}
                          {data?.ch?.challenge_type === 'B' &&
                          data?.ch?.bio_challenge_type == 'Football' ? (
                            <StatBlock
                              label={`${t('Score')} :`}
                              value={parseInt(item?.weightloss) || 0}
                            />
                          ) : (
                            NULL
                          )}
                        </Stack>
                      )
                    )}
                  </StyledBox>
                );
              })
            )}
          </Stack>
        </Fragment>
      ) : (
        <Fragment>
          <Stack
            direction={'row'}
            justifyContent={'space-between'}
            alignItems={'center'}
            mb={2}
          >
            <Stack direction={'row'} gap={1}>
              <Typography
                variant='body2'
                fontWeight={500}
                color='var(--theme-color)'
              >
                <IconButtonStyled onClick={() => setShowTeamMember(true)}>
                  <KeyboardArrowLeftIcon sx={{ fontSize: 'inherit' }} />
                </IconButtonStyled>
                {getSingularPluralLabel(
                  _size(teamMembers),
                  t('Team Members'),
                  t('Team Member')
                )}
              </Typography>
            </Stack>
          </Stack>

          <Stack
            ref={scrollContainerRef}
            overflow='auto'
            height={teamListHeight}
            maxHeight={teamListHeight}
            gap={2}
            p={0}
          >
            {teamMembers?.length === 0 ? (
              <Typography>{t('No Member Data Found')}</Typography>
            ) : (
              _map(teamMembers, (member, index) => {
                return (
                  <StyledBox
                    key={member?.user?.id || index}
                    backgroundColor={'var(--card-background-color)'}
                  >
                    <Stack direction={'row'} justifyContent={'space-between'}>
                      <UsersDetailsComponet
                        image={member?.userdetail?.profile_image}
                        name={member?.userdetail?.name}
                      />
                      <Stack
                        direction={'row'}
                        justifyContent={'end'}
                        alignItems={'center'}
                        gap={1}
                      >
                        {member?.iscaptain === 1 && (
                          <ChipStyled
                            label='Captain'
                            className='approved'
                            radius='8'
                            backgroundColor='#EDF4FE'
                            textColor='#0065A0'
                            border={'1px solid #0065A0'}
                            width='max-content'
                          />
                        )}
                        {member?.department?.dept_name && (
                          <CustomTooltip
                            title={`${t('Department')} : ${
                              member?.department?.dept_name
                            }`}
                            arrow
                            bgColor='var(--body-background-color)'
                            placement='top'
                          >
                            <DomainOutlinedIcon
                              sx={{
                                fill: 'var(--icon-color)',
                                width: '1.5rem',
                                height: '1.5rem',
                              }}
                            />
                          </CustomTooltip>
                        )}
                        {member?.locations?.lname && (
                          <CustomTooltip
                            title={`${t('Location')} : ${
                              member?.locations?.lname
                            }`}
                            arrow
                            bgColor='var(--body-background-color)'
                            placement='top'
                          >
                            <LocationOnOutlinedIcon
                              sx={{
                                fill: 'var(--icon-color)',
                                width: '1.5rem',
                                height: '1.5rem',
                              }}
                            />
                          </CustomTooltip>
                        )}
                      </Stack>
                    </Stack>
                    {!isWeightCh &&
                      !ranking &&
                      (tabId === 1 ? (
                        isStepTypeChallenge ? (
                          <ProgressBar
                            progress={
                              member?.today?.progress >= '100'
                                ? 100
                                : member?.today?.progress || 0
                            }
                            topText={member?.today?.leftText || ''}
                            bottomText={member?.today?.bottomLeftText || ''}
                            height={8}
                            showProgress={true}
                          />
                        ) : (
                          <ProgressBar
                            progress={
                              member?.today?.progress >= '100'
                                ? 100
                                : member?.today?.progress || 0
                            }
                            height={8}
                            showProgress={true}
                            leftText={member?.today?.leftText || ''}
                            rightText={member?.today?.rightText || ''}
                            bottomRightText={
                              member?.today?.bottomRightText || ''
                            }
                            bottomLeftText={member?.today?.bottomLeftText || ''}
                          />
                        )
                      ) : isStepTypeChallenge ? (
                        <ProgressBar
                          progress={member?.progress || 0}
                          height={8}
                          showProgress={true}
                          topText={member?.leftText || ''}
                          bottomText={member?.bottomRightText || ''}
                        />
                      ) : (
                        <ProgressBar
                          progress={member?.progress || 0}
                          height={8}
                          showProgress={true}
                          leftText={member?.leftText || ''}
                          rightText={member?.rightText || ''}
                          bottomLeftText={member?.bottomLeftText || ''}
                          bottomRightText={member?.bottomRightText || ''}
                        />
                      ))}
                    {isWeightCh ? (
                      <StatBlock
                        label={getWeightLabel()}
                        value={
                          data?.sc?.rank_type === 'weight_loss'
                            ? `${member?.uweightloss || 0} ${t('Lbs')}`
                            : `${member?.weightloosper || 0}%`
                        }
                      />
                    ) : (
                      ranking && (
                        <Stack
                          direction='row'
                          alignItems='flex-start'
                          flexWrap={'wrap'}
                          columnGap={{ xs: 1, sm: 1, md: 2, lg: 3 }}
                          rowGap={1}
                        >
                          <StatBlock
                            label={getTouchdownLabel()}
                            value={getStatValue(member)}
                          />
                          {data?.sc?.rank_type !== 'weight_loss_per' && (
                            <StatBlock
                              label={`${t('Yards')} :`}
                              value={member?.yard || 0}
                            />
                          )}
                          {data?.ch?.challenge_type === 'A' &&
                            data?.ch?.bio_challenge_type == 'Football_step' && (
                              <StatBlock
                                label={`${t('Total Steps')} :`}
                                value={parseInt(member?.totalsteps) || 0}
                              />
                            )}
                          {data?.ch?.challenge_type === 'B' &&
                          data?.ch?.bio_challenge_type == 'Football' ? (
                            <StatBlock
                              label={`${t('Score')} :`}
                              value={member?.score || 0}
                            />
                          ) : (
                            NULL
                          )}
                        </Stack>
                      )
                    )}
                  </StyledBox>
                );
              })
            )}
          </Stack>
        </Fragment>
      )}
    </StyledBox>
  );
};

export default TeamDesign;
