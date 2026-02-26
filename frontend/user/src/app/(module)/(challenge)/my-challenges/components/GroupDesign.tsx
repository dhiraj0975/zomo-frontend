'use client';

// Libraries
import { Fragment } from 'react';
import React, { useState } from 'react';
import styled from '@emotion/styled';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _find from 'lodash/find';
import _size from 'lodash/size';
import { useEffect } from 'react';

// Material-UI Components
import Box from '@mui/material/Box';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';

// Common Components
import IconButtonStyled from '@/components/IconButton';
import ProgressBar from '@/components/ProgressBar';

// Styles
import Typography from '@mui/material/Typography';

// Utils
import { DATA_NOT_FOUND, EMPTY_ARRAY } from '@common/constants/defaults';

// Contexts
import { useTranslation } from '@/contexts/LangContext';
import Stack from '@mui/material/Stack';
import UsersDetailsComponet, { StatBlock } from './UsersDetailsComponet';
import CustomTooltip from '@/components/Tooltip';
import DomainOutlinedIcon from '@mui/icons-material/DomainOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import ChipStyled from '@/components/Chip';
import { useSearchParams } from 'next/navigation';
import { getSingularPluralLabel } from '@common/helpers/defaults';

const StyledBox: any = styled(Box, {
  shouldForwardProp: (prop) => !['backgroundColor'].includes(prop),
})`
  padding: 1.25rem;
  border-radius: 12px;
  background-color: ${({ backgroundColor }: any) =>
    backgroundColor || 'var(--module-card-back-color)'};
`;

const GroupDesign = ({ data, type, ranking, isWeightCh, isTrekCh }: any) => {
  const searchParams = useSearchParams();
  const tab: any = searchParams.get('tab');
  const tabId = tab === '1' ? 1 : 2;
  const GroupData: any = data?.data?.allgroups;
  const { t } = useTranslation();
  const [showTeam, setShowTeam] = useState(true);
  const [showTeamMember, setShowTeamMember] = useState(true);
  const [groupId, setGroupId] = useState<any>('');
  const [teamId, setTeamId] = useState<any>();
  const [selectedTeamId, setselectedTeamId] = useState<any>(null);
  const [selectedGroupId, setselectedGroupId] = useState<any>(null);
  const allTeams = data?.data?.allteams || EMPTY_ARRAY;
  const myGroupId = data?.data?.myTeamDetails?.group_id;
  const myTeamId = data?.data?.myTeamDetails?.id;
  const teamSize = _size(teamId) || 0;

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
    if (!data?.data?.allteams) return;

    const selectedTeam = _find(data?.data?.allteams, { id: selectedTeamId });
    setTeamId(selectedTeam?.teamMember || []);

    const teamList = _filter(data?.data?.allteams, (team: any) => {
      return team?.group_id === selectedGroupId;
    });
    setGroupId(teamList);
  }, [data]);

  const GroupClickId = (data: any) => {
    const teamList = _filter(allTeams, (team: any) => {
      return team?.group_id === data?.group_id;
    });
    setShowTeam(false);
    setGroupId(teamList);
    setselectedGroupId(data?.group_id);
  };
  const TeamClickId = (data: any) => {
    setShowTeamMember(false);
    setTeamId(data?.teamMember);
    setselectedTeamId(data?.id);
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

  const getRankingLabel = () => {
    switch (data?.sc?.rank_type) {
      case 'weight_loss':
      case 'real_steps':
        return `${t('Touchdowns')} :`;
      case 'weight_loss_per':
        return `${t('Total Percentage Loss')} :`;
      default:
        return '';
    }
  };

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

  const showLeaderBoardPrgress = _filter(
    GroupData,
    (team) => team?.show_group === 1
  );

  const groupListHeight =
    _size(GroupData) > 5 || _size(groupId) > 5 || _size(teamId) > 5
      ? 850
      : '100%';

  const isHiddenGroupOrTeam =
    (isTrekCh && !team_leaderboard) ||
    (isMileChallenge && data?.in_ranking !== 0 && team_leaderboard) ||
    (isStepChallenge && data?.in_ranking !== 0 && team_leaderboard);

  return (
    <Fragment>
      {/*  Group Design */}
      <StyledBox height='100%'>
        {showTeam ? (
          <Fragment>
            <Typography
              variant='body2'
              fontWeight={500}
              mb={2}
              color='var(--theme-color)'
            >
              {t(
                _size(GroupData) <= 1 || isHiddenGroupOrTeam
                  ? t('Group Leaderboard')
                  : t('Groups Leaderboard')
              )}
            </Typography>

            <Stack
              overflow='auto'
              height={'100%'}
              maxHeight={groupListHeight}
              gap={2}
              p={0.3}
            >
              {!GroupData ? (
                t('DATA_NOT_FOUND', DATA_NOT_FOUND)
              ) : (
                <Fragment>
                  {GroupData?.length > 1 &&
                  !ranking &&
                  !isWeightCh &&
                  !isTrekCh &&
                  showLeaderBoardPrgress?.length > 1 ? (
                    <Box mb={1}>
                      {isStepTypeChallenge ? (
                        <ProgressBar
                          progress={data?.data?.leaderboard?.progress || 0}
                          height={8}
                          showProgress={true}
                          centeredProgress={false}
                          topText={data?.data?.leaderboard?.rightText || ''}
                          bottomText={
                            data?.data?.leaderboard?.bottomRightText || ''
                          }
                        />
                      ) : (
                        <ProgressBar
                          progress={data?.data?.leaderboard?.progress || ''}
                          height={8}
                          showProgress={true}
                          leftText={data?.data?.leaderboard?.leftText || ''}
                          rightText={data?.data?.leaderboard?.rightText || ''}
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
                  {_map(GroupData, (items: any, index: any) => {
                    if (items?.show_group === 0) return;
                    if (!items?.group_id) {
                      return;
                    }
                    if (isHiddenGroupOrTeam) {
                      if (items?.group_id !== myGroupId) return;
                    }
                    return (
                      <StyledBox
                        backgroundColor={'var(--card-background-color)'}
                        sx={{
                          cursor: 'pointer',
                          ':hover': {
                            boxShadow:
                              '0px 0px 4px 1px var(--primary-button-background-color)',
                          },
                        }}
                        key={items?.group_id}
                        onClick={() => GroupClickId(items)}
                      >
                        <Stack
                          direction='row'
                          justifyContent='space-between'
                          alignItems='center'
                        >
                          <UsersDetailsComponet
                            image={items?.logo}
                            name={items?.name}
                            ranking={isHiddenGroupOrTeam ? 0 : items?.ranking}
                          />
                          <Stack
                            direction='row'
                            justifyContent='space-between'
                            alignItems='center'
                            gap={myGroupId === items?.group_id ? 1 : 0}
                          >
                            {myGroupId === items?.group_id && (
                              <ChipStyled
                                label='My Group'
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
                        {!ranking && !isWeightCh ? (
                          <Box mt='12px'>
                            {tabId === 1 ? (
                              isStepTypeChallenge ? (
                                <ProgressBar
                                  progress={items?.today?.progress}
                                  height={8}
                                  showProgress={true}
                                  topText={items?.today?.leftText || ''}
                                  bottomText={
                                    items?.today?.bottomRightText || ''
                                  }
                                />
                              ) : (
                                <ProgressBar
                                  progress={items?.today?.progress}
                                  height={8}
                                  showProgress={true}
                                  leftText={items?.today?.leftText}
                                  rightText={items?.today?.rightText}
                                  bottomRightText={
                                    items?.today?.bottomRightText
                                  }
                                  bottomLeftText={
                                    items?.today?.bottomLeftText || ''
                                  }
                                />
                              )
                            ) : isStepTypeChallenge ? (
                              <ProgressBar
                                progress={items?.progress || 0}
                                height={8}
                                showProgress={true}
                                topText={items?.leftText || ''}
                                bottomText={items?.bottomRightText || ''}
                              />
                            ) : (
                              <ProgressBar
                                progress={items?.progress}
                                height={8}
                                showProgress={true}
                                leftText={items?.leftText}
                                rightText={items?.rightText}
                                bottomLeftText={items?.bottomLeftText}
                                bottomRightText={items?.bottomRightText}
                              />
                            )}
                          </Box>
                        ) : null}
                        {isWeightCh ? (
                          <StatBlock
                            label={getWeightLabel()}
                            value={
                              data?.sc?.rank_type === 'weight_loss'
                                ? `${items?.weightloss || 0} ${t('Lbs')}`
                                : `${items?.weightloosperavg || 0}%`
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
                                value={getStatValue(items)}
                              />
                              {data?.sc?.rank_type !== 'weight_loss_per' && (
                                <StatBlock
                                  label={`${t('Yards')} :`}
                                  value={items?.yards || 0}
                                />
                              )}
                            </Stack>
                          )
                        )}
                      </StyledBox>
                    );
                  })}
                </Fragment>
              )}
            </Stack>
          </Fragment>
        ) : (
          <Fragment>
            {/* Team Design */}
            {showTeamMember == true ? (
              <Fragment>
                <Typography
                  variant='body2'
                  fontWeight={500}
                  mb={2}
                  color='var(--theme-color)'
                >
                  <IconButtonStyled onClick={() => setShowTeam(true)}>
                    <KeyboardArrowLeftIcon sx={{ fontSize: 'inherit' }} />
                  </IconButtonStyled>
                  {t(
                    _size(groupId) <= 1 || isHiddenGroupOrTeam
                      ? t('Team')
                      : t('Teams')
                  )}
                </Typography>
                <Stack
                  overflow='auto'
                  height={groupListHeight}
                  maxHeight={groupListHeight}
                  gap={2}
                  p={0.3}
                >
                  {!groupId ? (
                    t('No Team Data Found')
                  ) : (
                    <Fragment>
                      {_map(groupId, (item: any, index: any) => {
                        if (item?.show_team === 0) return; // Bug Number 277
                        const captain = _filter(item?.teamMember, {
                          iscaptain: 1,
                        });
                        if (isHiddenGroupOrTeam) {
                          if (item?.id !== myTeamId) return;
                        }

                        return (
                          <StyledBox
                            backgroundColor={'var(--card-background-color)'}
                            sx={{
                              position: 'relative',
                              cursor: 'pointer',
                              ':hover': {
                                boxShadow:
                                  '0px 0px 4px 1px var(--primary-button-background-color)',
                              },
                            }}
                            key={index}
                            onClick={() => TeamClickId(item)}
                          >
                            <Stack
                              direction='row'
                              justifyContent='space-between'
                              alignItems='center'
                            >
                              <UsersDetailsComponet
                                image={item?.logo}
                                name={item?.tname}
                                ranking={
                                  isHiddenGroupOrTeam ? 0 : item?.ranking
                                }
                                secondaryText={
                                  captain?.[0]?.userdetail?.name && (
                                    <Typography>{`Captain: ${captain?.[0]?.userdetail?.name}`}</Typography>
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
                            {!ranking && !isWeightCh ? (
                              <Box mt='12px'>
                                {tabId === 1 ? (
                                  isStepTypeChallenge ? (
                                    <ProgressBar
                                      progress={
                                        item?.today?.progress >= '100'
                                          ? 100
                                          : item?.today?.progress || 0
                                      }
                                      height={8}
                                      showProgress={true}
                                      topText={item?.today?.leftText || ''}
                                      bottomText={
                                        item?.today?.bottomRightText || ''
                                      }
                                    />
                                  ) : (
                                    <ProgressBar
                                      progress={
                                        item?.today?.progress >= '100'
                                          ? 100
                                          : item?.today?.progress
                                      }
                                      height={8}
                                      showProgress={true}
                                      leftText={item?.today?.leftText || 0}
                                      rightText={item?.today?.rightText}
                                      bottomRightText={
                                        item?.today?.bottomRightText || 0
                                      }
                                      bottomLeftText={
                                        item?.today?.bottomLeftText || 0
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
                                    progress={item?.progress}
                                    height={8}
                                    showProgress={true}
                                    leftText={item?.leftText || 0}
                                    rightText={item?.rightText}
                                    bottomLeftText={item?.bottomLeftText || 0}
                                    bottomRightText={item?.bottomRightText || 0}
                                  />
                                )}
                              </Box>
                            ) : null}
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
                                  {data?.sc?.rank_type !==
                                    'weight_loss_per' && (
                                    <StatBlock
                                      label={`${t('Yards')} :`}
                                      value={item?.teamyard || 0}
                                    />
                                  )}
                                </Stack>
                              )
                            )}
                          </StyledBox>
                        );
                      })}
                    </Fragment>
                  )}
                </Stack>
              </Fragment>
            ) : (
              <Fragment>
                {/* Team Member Design */}
                <Typography
                  variant='body2'
                  fontWeight={500}
                  mb={2}
                  color='var(--theme-color)'
                >
                  <IconButtonStyled onClick={() => setShowTeamMember(true)}>
                    <KeyboardArrowLeftIcon sx={{ fontSize: 'inherit' }} />
                  </IconButtonStyled>
                  {getSingularPluralLabel(
                    teamSize,
                    t('Team Members'),
                    t('Team Member')
                  )}
                </Typography>
                <Stack
                  overflow='auto'
                  height={groupListHeight}
                  maxHeight={groupListHeight}
                  gap={2}
                  p={0}
                >
                  {!teamId || teamId.length === 0
                    ? t('No Member Data Found')
                    : _map(teamId, (member: any, index: any) => {
                        return (
                          <StyledBox
                            key={member?.userdetail?.id || index}
                            backgroundColor={'var(--card-background-color)'}
                          >
                            <Stack
                              direction={'row'}
                              justifyContent={'space-between'}
                            >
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
                                    placement='left'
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
                                    placement='left'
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
                                    bottomText={
                                      member?.today?.bottomLeftText || ''
                                    }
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
                                    bottomLeftText={
                                      member?.today?.bottomLeftText || ''
                                    }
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
                                  bottomRightText={
                                    member?.bottomRightText || ''
                                  }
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

                                  {data?.sc?.rank_type !==
                                    'weight_loss_per' && (
                                    <StatBlock
                                      label={`${t('Yards')} :`}
                                      value={member?.yard || 0}
                                    />
                                  )}
                                  {data?.ch?.challenge_type === 'A' &&
                                    data?.ch?.bio_challenge_type ==
                                      'Football_step' && (
                                      <StatBlock
                                        label={`${t('Total Steps')} :`}
                                        value={
                                          parseInt(member?.totalsteps) || 0
                                        }
                                      />
                                    )}
                                </Stack>
                              )
                            )}
                          </StyledBox>
                        );
                      })}
                </Stack>
              </Fragment>
            )}
          </Fragment>
        )}
      </StyledBox>
    </Fragment>
  );
};

export default GroupDesign;
