'use client';

import CardStyled from '@/components/Card';
import SortableCard, { SortableItem } from '@/components/Sortable';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import AccessAlarmIcon from '@mui/icons-material/AccessAlarm';
import { Fragment, useState } from 'react';
import UsersDetailsComponet from '../../../components/UsersDetailsComponet';
import Image from 'next/image';
import Countdown from '../../../components/CountDown';
import useAuth from '@/contexts/useAuth';
import _map from 'lodash/map';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { LiveRunningTimeProgress } from './timeConversionHelper';
import { useTranslation } from '@/contexts/LangContext';
import ChipStyled from '@/components/Chip';
import { DATA_NOT_FOUND, SCREEN_SOLUTION } from '@common/constants/defaults';
import { CheckedSvg } from '@/images/module/challenges';
import ProgressBar from '@/components/ProgressBar';
import Button from '@/components/Button';

const SortableCardComponent = ({
  data,
  refreshChallenge,
  refreshList,
  setLoading,
  isDragEnabled = false,
  orderedMembers = [],
  handleOnDragEnd,
  setAlertOpenModal = (value: boolean) => value,
  setOrderedMembers,
}: any) => {
  const teamData = data?.data?.myTeamDetails;
  const { t } = useTranslation();
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const { user } = useAuth();
  const [hasCompleted, setHasCompleted] = useState(false);

  const errorToast = useErrorToast('error');
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const challengeClosed = data?.challengeDetails?.challengeStatus === 3;

  // const handleOnDragEnd = (result: any) => {
  //   setOrderedMembers(result);
  // };

  const convertTimeToSeconds = (time: string) => {
    const [hours, minutes, seconds] = _map(time.split(':'), (val) => {
      const num = Number(val);
      return isNaN(num) ? 0 : num;
    });
    return (hours ?? 0) * 3600 + (minutes ?? 0) * 60 + (seconds ?? 0);
  };

  const handleReadyClick = async (item: any, autoAction: any) => {
    const payload = {
      team_member_id: item?.id,
      schedule_id: data?.sc?.id,
      join_id: item?.scheduleJoin?.id,
      action: autoAction,
      user_id: user?.id,
      org_id: user?.org_id,
      team_id: teamData?.id,
    };

    try {
      const response: any = await addUpdateQuery(
        '/challenge/schedule-challenge/relay-race-baton-status',
        {
          ...payload,
        }
      );

      if (response?.data?.success === 1) {
        refreshChallenge();
        refreshList();
        setOrderedMembers(teamData?.teamMember);
        setLoading(false);
        successToast(response?.data?.message);
        setAlertOpenModal(false);
      } else {
        setLoading(false);
        setAlertOpenModal(false);
        errorToast(response?.data?.message);
      }
    } catch (error) {
      setLoading(false);
      errorToast(error);
      serverErrorToast(error);
    }
  };

  const getrunningTime = (time: any, item: any) => {
    if (time === 0 && !hasCompleted) {
      setHasCompleted(true);
      handleReadyClick(item, 'complete');
    }
  };
  return (
    <div>
      <SortableCard
        setReordering={handleOnDragEnd}
        list={orderedMembers}
        sortingType={'grid'}
        draggable={isDragEnabled}
        bodyChildren={
          <Fragment>
            <Grid
              container
              spacing={3}
              mt={1}
              sx={
                isDragEnabled
                  ? {
                      flexWrap: 'wrap',
                      border:
                        '2px dashed var(--primary-button-background-color)',
                      borderRadius: '12px',
                      padding: 3,
                      backgroundColor: 'var(--card-background-color)',
                    }
                  : { flexWrap: 'wrap' }
              }
            >
              {orderedMembers.length === 0 ? (
                <Typography variant='h2' fontWeight={500}>
                  {t('NO_RECORD_FOUND', DATA_NOT_FOUND)}
                </Typography>
              ) : (
                _map(orderedMembers, (item: any, index: any) => {
                  const timeRreQuired = item?.timeRequired;
                  const userLiveRunningPorgress = LiveRunningTimeProgress(
                    item?.timeCompleted,
                    item?.timeRemaining
                  );
                  const timeRemainingInSeconds = convertTimeToSeconds(
                    item?.timeRemaining || '00:00:00'
                  );
                  const isSameUser = user?.id === item?.user?.id;

                  return (
                    <SortableItem
                      row={item}
                      key={index}
                      isDragEnabled={isDragEnabled}
                    >
                      {({ listeners, setNodeRef, attributes, style }: any) => (
                        <Grid
                          ref={setNodeRef}
                          {...attributes}
                          {...listeners}
                          size={{ xs: 12, sm: 6, lg: 3 }}
                          position='relative'
                          sx={{
                            ...style,
                            width: '100%',
                            boxSizing: 'border-box',
                            userSelect: 'none',
                            // pointerEvents:
                            //   item?.duplicate !== 'yes' &&
                            //   isDragEnabled &&
                            //   item?.baton_status !== 3
                            //     ? 'auto'
                            //     : 'none',
                          }}
                        >
                          <CardStyled
                            mb='0px'
                            height='100%'
                            boxShadow='none'
                            backgroundColor={
                              item?.duplicate === 'yes' &&
                              (item?.baton_status === 1 ||
                                item?.baton_status === 0)
                                ? 'var(--primary-button-back-opacity)'
                                : 'var(--module-card-back-color)'
                            }
                          >
                            <Stack
                              direction={'row'}
                              justifyContent={'space-between'}
                              gap={1}
                              mb={2}
                            >
                              <UsersDetailsComponet
                                image={item?.user?.profile_image}
                                name={item?.user?.name}
                                width='100%'
                                alignItems={'flex-start'}
                                secondaryText={
                                  <Stack gap={1}>
                                    <Stack
                                      direction={'row'}
                                      gap={0.5}
                                      alignItems={'center'}
                                      mt={0.5}
                                    >
                                      {item?.baton_status !== 2 ? (
                                        <AccessAlarmIcon
                                          sx={{
                                            color:
                                              'var(--primary-button-background-color)',
                                            fontSize: '20px',
                                          }}
                                        />
                                      ) : (
                                        <Image
                                          src={`/images/icons/stop_watch.gif`}
                                          width={20}
                                          height={20}
                                          className='image-border-radius-50'
                                          alt='Stopwatch Icon'
                                          unoptimized
                                        />
                                      )}
                                      {item?.baton_status === 3 &&
                                      data?.sc?.race_type === 3 &&
                                      item?.timeRemaining === '00:00:00' ? (
                                        <Typography variant='caption'>
                                          {`${item?.timeCompleted} Taken`}
                                        </Typography>
                                      ) : (
                                        <Typography variant='caption'>
                                          {item?.baton_status === 2 ? (
                                            <Fragment>
                                              <Countdown
                                                initialSeconds={
                                                  timeRemainingInSeconds
                                                }
                                                timeRreQuired={timeRreQuired}
                                                liveTime={(time) => {
                                                  getrunningTime(time, item);
                                                }}
                                                size={'0.875rem'}
                                                weight={500}
                                              />
                                              &nbsp;
                                              {item?.baton_status === 3
                                                ? data?.sc?.race_type === 3
                                                  ? t('Taken')
                                                  : t('Racer')
                                                : item?.baton_status === 2
                                                ? t('Remaining')
                                                : t('Required')}
                                            </Fragment>
                                          ) : (
                                            <Fragment>
                                              {`${item?.timeRemaining} ${
                                                item?.baton_status === 3
                                                  ? data?.sc?.race_type === 3
                                                    ? t('Taken')
                                                    : t('Racer')
                                                  : item?.baton_status === 0
                                                  ? t('Remaining')
                                                  : t('Required')
                                              }
                                              `}
                                            </Fragment>
                                          )}
                                        </Typography>
                                      )}
                                    </Stack>
                                    <ChipStyled
                                      label={`${item?.user_order}${
                                        item?.user_order === 1
                                          ? 'st'
                                          : item?.user_order === 2
                                          ? 'nd'
                                          : item?.user_order === 3
                                          ? 'rd'
                                          : 'th'
                                      } ${
                                        item?.baton_status === 3
                                          ? 'Racer met the Goal'
                                          : 'Racer'
                                      }`}
                                      fontSize={12}
                                      height='100%'
                                      width={isMobile ? '100%' : 'fit-content'}
                                      pt={4}
                                      pb={4}
                                      status={
                                        item?.user_order === 1 ||
                                        item?.baton_status === 3
                                          ? 'completed'
                                          : 'pending'
                                      }
                                    />
                                  </Stack>
                                }
                              />
                              {item?.baton_status === 3 &&
                                data?.sc?.race_type === 3 &&
                                item?.timeRemaining === '00:00:00' && (
                                  <Box
                                    sx={{
                                      svg: {
                                        width: '32px',
                                        height: '32px',
                                      },
                                    }}
                                  >
                                    <CheckedSvg fillColor='var(--icon-color)' />
                                  </Box>
                                )}
                            </Stack>
                            <ProgressBar
                              progress={
                                item?.baton_status === 2
                                  ? userLiveRunningPorgress
                                  : item?.baton_status === 3
                                  ? 100
                                  : 0
                              }
                              height={8}
                              rightText={`${item?.completedSteps} ${
                                item?.completedSteps > 1 ? 'Steps' : 'Step'
                              } Completed`}
                              blSize={16}
                              blWeight={400}
                            />

                            {data?.data?.popup?.buttonText1 &&
                              data?.data?.popup?.buttonText1 &&
                              item?.duplicate !== 'yes' &&
                              isSameUser && (
                                <Stack
                                  direction={'row'}
                                  mt={1}
                                  gap={{ xs: 1, md: 2 }}
                                >
                                  {data?.data?.popup?.buttonText1 && (
                                    <Button
                                      type='button'
                                      variant='contained'
                                      text={data?.data?.popup?.buttonText1}
                                      width={'fit-content'}
                                      onClick={() => {
                                        handleReadyClick(item, 'accept');
                                      }}
                                      height={35}
                                      disabled={challengeClosed}
                                    />
                                  )}

                                  {data?.data?.popup?.buttonText1 && (
                                    <Button
                                      type='button'
                                      className='outline-primary'
                                      text={data?.data?.popup?.buttonText1}
                                      width={'fit-content'}
                                      height={35}
                                      onClick={() => {
                                        handleReadyClick(item, 'skip');
                                      }}
                                      disabled={challengeClosed}
                                    />
                                  )}
                                </Stack>
                              )}
                          </CardStyled>
                        </Grid>
                      )}
                    </SortableItem>
                  );
                })
              )}
            </Grid>
          </Fragment>
        }
      />
    </div>
  );
};

export default SortableCardComponent;
