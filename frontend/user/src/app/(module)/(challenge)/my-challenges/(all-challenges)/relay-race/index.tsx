'use client';

// Libraries
import React, { Fragment, useEffect, useState } from 'react';
import Image from 'next/image';
import styled from '@emotion/styled';
import _map from 'lodash/map';

// Material-UI Components
import Typography from '@mui/material/Typography';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import ActionButton from '@/components/Table/actionButton';
import InfoIcon from '@mui/icons-material/Info';

// Common Components
import CardStyled from '@/components/Card';
import ChallengesHeader from '../../components/ChallengesHeader';
import Button from '@/components/Button';
import SelectBox from '@/components/SelectBox';
import ProgressBar from '@/components/ProgressBar';
// Styles
import { Form } from '@/styles/common';

import { useFormik } from 'formik';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import Countdown from '../../components/CountDown';
import moment from 'moment';
import { getUsersList } from '@/redux/actions/oragnizationActions/users';

import * as Yup from 'yup';
import {
  addTeamMembers,
  teamMembersListing,
} from '@/redux/actions/oragnizationActions/Challenges';
import { useApiQueries } from '@/api';
import _find from 'lodash/find';
import GlobalModel from '@/components/Modal/GlobalModel';
import RelayRaceChPopup from './component/relayRacePopup';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import useMediaQuery from '@mui/material/useMediaQuery';

import { useTranslation } from '@/contexts/LangContext';
import DateRangeInput from '@/components/DateRange/DateRangeInput';
import _size from 'lodash/size';
import { getDateFormat } from '@common/helpers/date';
import StyledToggleButton from '@/components/Button/ToggleButton';
import RelayRaceLogHistory from './component/RelayRaceLogHistory';
import { useRouter } from 'next/navigation';
import { challengeButtonStatus } from '@common/mocks/challenges';
import { dispatch, RootState, useSelector } from '@/redux/store';
import { setChatDrawerToggle } from '@/redux/slices/commonSlice';
import ChatIcon from '@mui/icons-material/Chat';
import RelayRaceLogForm from './component/RelayRaceLogForm';
import {
  RemainingTimeProgress,
  LiveRunningTimeProgress,
} from './component/timeConversionHelper';
import AlertBarMsgComponent from './component/SnackBarComponent';
import SortableCardComponent from './component/SortableCardComponent';
import TeamRankingCards from './component/TeamRankingCards';
import _isEmpty from 'lodash/isEmpty';

const StyledBox = styled(Box)`
  padding: 24px;
  border-radius: 12px;
  background-color: var(--module-card-back-color);
  margin-top: 20px;
`;
const reasons = [
  'The user’s activity has already started.',
  'The user is duplicate.',
  'The user has already completed their activity.',
];

// baton_status = 0 // Remaining
// baton_status = 1 // pending
// baton_status = 2 // Racing
//  baton_status = 3 // completed

const A_RelayRaceChallenge = ({ data, refreshChallenge, refreshList }: any) => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const { t } = useTranslation();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const { user } = useAuth();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const [userLoading, setUserLoading] = useState(false);
  const [addLoading, setAddLoading] = useState(false);
  const [users, setUsers] = useState([]);
  const [alertOpenModal, setAlertOpenModal] = useState(false);
  const [captainData, setCaptainData] = useState<any>(null);
  const teamData = data?.data?.myTeamDetails;
  const setCaption = captainData?.iscaptain === 1 ? captainData?.user_id : '';
  const [orderedMembers, setOrderedMembers] = useState(
    teamData?.teamMember || []
  );
  const [selectedValue, setSelectedValue] = useState<any>(2);
  const [hasCompleted, setHasCompleted] = useState(false);
  const [infoPopup, setInfoPopup] = useState(false);

  const router = useRouter();
  const [listData, setListData] = useState<any>([]);
  const [isDragEnabled, setIsDragEnabled] = useState(false);
  const { pluginData: activePlugins } = useSelector(
    (state: RootState) => state.UserPlugin
  );
  const { chatDrawerToggle } = useSelector(
    (state: RootState) => state.commonSlice
  );
  const challengeEnded = data?.challengeDetails?.challengeStatus === 3;

  const handleTabChange = (
    event: React.MouseEvent<HTMLElement>,
    newValue: number | null
  ) => {
    setSelectedValue(newValue);
    router.push(
      `/my-challenges/${data?.challengeDetails?.challenge_id}?tab=${
        newValue === null ? 1 : newValue
      }`
    );
  };

  useEffect(() => {
    setOrderedMembers(teamData?.teamMember || []);
  }, [teamData]);

  const handleAddMembers = async (newValue: any) => {
    setAddLoading(true);
    const payload = {
      team_id: data?.data?.myTeamDetails?.id,
      user_id: newValue.id,
      org_id: user.org_id,
      schedule_id: data?.sc?.id,
    };
    const refreshData = async (id: number | null) => {
      const payload = {
        team_id: id,
      };
      setLoading(true);
      const res = await teamMembersListing(getListQuery, payload);
      if (res?.success === 1) {
        setLoading(false);
      } else {
        serverErrorToast(res);
        setLoading(false);
      }
      setLoading(false);
    };
    const res = await addTeamMembers(addUpdateQuery, payload);
    if (res?.success === 1) {
      setAddLoading(false);
      formik.resetForm();
      successToast(res?.message);
      refreshChallenge();
      refreshData(data?.data?.myTeamDetails?.id);
    } else {
      serverErrorToast(res);
    }
    setAddLoading(false);
  };

  const formik = useFormik({
    initialValues: {
      member: NULL,
      water_log_date: '',
    },
    validationSchema: Yup.object().shape({
      member: Yup.object().required(t('Please Select User')),
    }),
    onSubmit: (values) => {
      handleAddMembers(values.member);
    },
  });

  const getUsers = async () => {
    setUserLoading(true);
    const res = await getUsersList(getListQuery, {
      role_id: [ROLE.REGISTERED, ROLE.SPOUSE],
      org_id: user.org_id,
      status: 1,
    });
    if (res?.success === 1) {
      setUsers(res.data);
      setUserLoading(false);
    } else {
      setUserLoading(false);
      serverErrorToast(res);
    }
    setUserLoading(false);
  };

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

  const fetchTableData: any = async (start_date: any, end_date: any) => {
    setLoading(true);
    try {
      const listDataResponse = await getListQuery(
        'tracker/activity-feeds/list',
        {
          userId: user?.id,
          start_date: getDateFormat(start_date, 'YYYY-MM-DD'),
          end_date: getDateFormat(end_date, 'YYYY-MM-DD'),
          team_id: teamData?.id,
          schedule_id: data?.sc?.id,
          logType: data?.sc?.countstepswith === 'realstep' ? 'Tracker' : NULL,
        }
      );
      if (listDataResponse?.data?.success === 1) {
        setListData(listDataResponse?.data?.data);
        refreshList();
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
      serverErrorToast(error);
    } finally {
      setLoading(false);
    }
  };

  const ChatDrawerToggle = (data: any) => {
    if (!chatDrawerToggle) {
      dispatch(
        setChatDrawerToggle({
          chatData: data,
          status: !chatDrawerToggle,
          chatType: 'team',
        })
      );
    }
  };

  const DateFilter = (value: any) => {
    fetchTableData(value?.startDate, value?.endDate);
  };

  const getrunningTime = (time: any, item: any) => {
    if (time === 0 && !hasCompleted) {
      setHasCompleted(true);
      handleReadyClick(item, 'complete');
    }
  };

  useEffect(() => {
    _map(teamData?.teamMember, (item: any, index: number) => {
      if (item?.user_id === user?.id) {
        setCaptainData(item);
      }
    });
  }, [teamData]);

  useEffect(() => {
    if (challengeEnded) return;
    if (!data?.data?.popup) return;
    const teamMembers = data?.data?.myTeamDetails?.teamMember;
    const scheduleId = data?.sc?.id;

    if (!teamMembers || !user?.id || !scheduleId) return;

    const storedAlerts = JSON.parse(
      localStorage.getItem('relayNextInLinePopup') || '[]'
    );

    const alreadyHidden = storedAlerts.some(
      (item: { nextInLinePopup: number }) =>
        item?.nextInLinePopup === scheduleId
    );

    if (alreadyHidden) {
      setAlertOpenModal(false);
      return; // Skip processing if already shown
    }

    const shouldShowAlert = teamMembers.find((item: any) => {
      const isDuplicate = item?.duplicate === undefined ? 'no' : item.duplicate;
      return (
        item?.user_id === user?.id &&
        isDuplicate === 'no' &&
        (item?.baton_status === 1 || item?.baton_status === 0)
      );
    });

    setAlertOpenModal(!!shouldShowAlert);
  }, [data, user]);

  const handleReorderClick = async () => {
    setIsDragEnabled(!isDragEnabled); // Toggle drag-and-drop mode

    if (isDragEnabled) {
      const reorderIds = _map(orderedMembers, (item) => item?.id);
      const joindOrderedIds = reorderIds.join(',');
      const orderPayload = {
        schedule_id: data?.sc?.id,
        team_id: teamData?.id,
        user_id: user?.id,
        org_id: user?.org_id,
        action: 'user',
        reorder_ids: joindOrderedIds,
      };
      try {
        const orderResponse = await addUpdateQuery(
          '/challenge/schedule-challenge/reorder-team-member',
          {
            ...orderPayload,
          }
        );
        if (orderResponse?.data?.success === 1) {
          setLoading(false);
          successToast(orderResponse?.data?.message);
          refreshChallenge();
        } else {
          setLoading(false);
          errorToast(orderResponse?.data?.message);
        }
      } catch (error) {
        setLoading(false);
        errorToast(error);
        serverErrorToast(error);
      }
    }
  };

  const renderProgressbar = (teamData: any) => {
    const LiveProgress = LiveRunningTimeProgress(
      teamData?.timeCompleted,
      teamData?.timeRemaining
    );
    return (
      <ProgressBar
        progress={
          _find(teamData?.teamMember, { baton_status: 2 })
            ? LiveProgress
            : _find(teamData?.teamMember, { baton_status: 1 })
            ? RemainingTimeProgress(
                teamData?.timeCompleted,
                teamData?.timeRequired
              )
            : 100
        }
        height={12}
        bottomLeftText={
          <Fragment>
            <Typography
              variant='h3'
              component={'span'}
              fontWeight={500}
              mr={0.5}
            >
              {teamData?.completedSteps || 0}
            </Typography>
            Steps Completed
          </Fragment>
        }
        bottomRightText={
          <Fragment>
            <Typography
              variant='h3'
              component={'span'}
              fontWeight={500}
              mr={0.5}
            >
              {_find(teamData?.teamMember, { baton_status: 2 }) ? (
                <Countdown
                  initialSeconds={
                    convertTimeToSeconds(teamData?.timeRemaining) || 0
                  }
                  liveTime={(time: number) => {
                    getrunningTime(time, teamData?.teamMember[0]); // Pass the time and team member to getrunningTime
                  }}
                  size={'1.375rem'}
                  weight={600}
                />
              ) : _find(teamData?.teamMember, { baton_status: 1 }) ? (
                teamData?.timeRemaining
              ) : (
                '00:00:00'
              )}
            </Typography>
            Remaining
          </Fragment>
        }
        brSize={'1rem'}
        blSize={'1rem'}
      />
    );
  };

  const handleInfoClick = () => {
    setInfoPopup(true);
  };

  return (
    <Fragment>
      <GlobalModel
        title={''}
        openModal={alertOpenModal}
        toggle={() => setAlertOpenModal(false)}
        width={500}
        backgroundColor='transparent'
        boxShadow='none'
      >
        <RelayRaceChPopup
          data={data}
          handleReadyClick={handleReadyClick}
          item={teamData?.teamMember}
          closePopup={() => setAlertOpenModal(false)}
        />
      </GlobalModel>
      <GlobalModel
        title={'Why can’t I reorder users?'}
        openModal={infoPopup}
        toggle={() => setInfoPopup(false)}
        width={500}
        boxShadow='none'
        closeButton={true}
      >
        <StyledBox>
          <List>
            {_map(reasons, (reason, index) => (
              <ListItem key={index} sx={{ pl: 0 }}>
                <ListItemText
                  primary={
                    <Typography variant='body1' fontWeight={500}>
                      {index + 1}. {reason}
                    </Typography>
                  }
                />
              </ListItem>
            ))}
          </List>
        </StyledBox>
      </GlobalModel>

      <ChallengesHeader data={data} />

      {/* Aleart msg data */}
      {!_isEmpty(teamData) ? <AlertBarMsgComponent data={data} /> : null}

      <Grid container spacing={3} mb={3}>
        {data?.sc?.countstepswith !== 'realstep' && (
          <Grid size={{ xs: 12, sm: 12, md: 12, lg: 6 }}>
            <CardStyled IncardTitle='Activity Log' height='100%' mb={'0'}>
              <StyledBox height='400px' overflow={'auto'}>
                <RelayRaceLogForm
                  refreshList={() => {
                    refreshList();
                    fetchTableData(
                      moment(data?.sc?.start_date),
                      moment().format('YYYY-MM-DD')
                    );
                  }}
                  data={data}
                />
              </StyledBox>
            </CardStyled>
          </Grid>
        )}
        <Grid
          size={{
            xs: 12,
            sm: 12,
            md: 12,
            lg: data?.sc?.countstepswith === 'realstep' ? 12 : 6,
          }}
          height={'100%'}
        >
          <CardStyled
            height='100%'
            IncardTitle='Activity History' /*Bug : 273*/
            mb={'0'}
            filterHere={
              <Stack
                direction={{ xs: 'column', sm: 'row', md: 'row' }}
                width={'100%'}
                justifyContent={{ xs: 'flex-start', md: 'flex-end' }}
                alignItems={{ xs: 'flex-start', md: 'flex-center' }}
                spacing={{ xs: 1, sm: 1, md: 2, lg: 2 }}
              >
                <DateRangeInput
                  minDate={moment(data?.sc?.start_date)}
                  endMiniDate={
                    moment(data?.sc?.end_date).format('YYYY-MM-DD') >
                    moment().format('YYYY-MM-DD')
                      ? moment()
                      : moment(data?.sc?.end_date)
                  }
                  end6daylimit={false}
                  haveMaxDate={true}
                  bothSelectedDates={(value: any) => DateFilter(value)}
                />
                {data?.sc?.is_leaderboard_ask ===
                0 ? null : data?.in_ranking === 0 ||
                  data?.sc?.team === 1 ||
                  data?.sc?.group_status === 1 ? (
                  ''
                ) : (
                  <Fragment>
                    <StyledToggleButton
                      value={selectedValue}
                      onChange={handleTabChange}
                      height={48}
                      options={_map(challengeButtonStatus, ({ id, name }) => ({
                        value: id,
                        label: name,
                      }))}
                    />
                    {data?.sc?.team === 1 &&
                      activePlugins?.includes('Chat') && (
                        <Button
                          type={BUTTON_TYPE.SUBMIT}
                          className='outline-primary'
                          text={<ChatIcon />}
                          width={10}
                          radius={'50'}
                          height={48}
                          ml={24}
                          onClick={() => {
                            ChatDrawerToggle(data);
                          }}
                        />
                      )}
                  </Fragment>
                )}
              </Stack>
            }
          >
            <CardStyled
              mb='0px'
              height='100%'
              boxShadow='none'
              backgroundColor='var(--module-card-back-color)'
              p='0px'
              marginTop={16}
            >
              <RelayRaceLogHistory
                mainData={data}
                data={listData}
                listLoading={loading}
                refreshList={() => {
                  refreshList();
                  fetchTableData(
                    moment(data?.sc?.start_date),
                    moment().format('YYYY-MM-DD')
                  );
                }}
                defaultDate={formik.values.water_log_date}
              />
            </CardStyled>
          </CardStyled>
        </Grid>
      </Grid>
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, sm: 12, md: 12 }}>
          {!_isEmpty(teamData) ? (
            <CardStyled IncardTitle='Team'>
              <Stack
                direction={'row'}
                gap={{ xs: 2, md: 3 }}
                alignItems={'center'}
                mb={{ xs: 2, md: 3 }}
                mt={{ xs: 2, md: 3 }}
              >
                <Image
                  src={teamData?.logo || '/images/logo/company/avatar_0001.png'}
                  width={isMobile ? 60 : 111}
                  height={isMobile ? 60 : 111}
                  className='image-border-radius-50'
                  alt='image1'
                />
                <Stack width={'100%'}>
                  <Typography
                    variant='h3'
                    fontWeight={500}
                    mb={{ xs: 1, md: 2 }}
                  >
                    {teamData
                      ? `${teamData.tname || ''} - ${
                          teamData.memberCount || 0
                        } ${
                          teamData.memberCount === 1
                            ? t('Member')
                            : t('Members')
                        }`
                      : ''}
                  </Typography>
                  {!isMobile && renderProgressbar(teamData)}
                </Stack>
              </Stack>
              {isMobile && renderProgressbar(teamData)}

              <Form onSubmit={formik.handleSubmit}>
                <Grid
                  container
                  mt={{ xs: 2, sm: 0 }}
                  mb={{ xs: 2, md: 3 }}
                  spacing={{ xs: 2, md: 3 }}
                >
                  {teamData?.created_by === user?.id &&
                    captainData?.iscaptain === 1 && (
                      <Fragment>
                        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                          <SelectBox
                            list={users}
                            loading={userLoading}
                            formik={formik}
                            name='member'
                            value={formik?.values?.member || ''} // Ensure primitive value (ID/string)
                            label='Select User'
                            inputOnChange={getUsers}
                            optionKey='full_name'
                            mb='0'
                            height={56}
                            disableClearable
                            required
                          />
                        </Grid>
                        <Grid size={{ xs: 6, sm: 2, md: 2 }}>
                          <Button
                            type='submit'
                            loading={addLoading}
                            padding='6px 15px'
                            height={56}
                            text='Add Member'
                          />
                        </Grid>
                      </Fragment>
                    )}

                  {setCaption === user?.id && (
                    <Grid
                      size={{ xs: 6, sm: 4, md: 4 }}
                      textAlign={
                        teamData?.created_by === user?.id &&
                        captainData?.iscaptain === 1
                          ? 'end'
                          : 'left'
                      }
                      container
                      alignItems='center'
                      justifyContent={
                        teamData?.created_by === user?.id &&
                        captainData?.iscaptain === 1
                          ? 'flex-end'
                          : 'flex-start'
                      }
                    >
                      <Button
                        type={BUTTON_TYPE.BUTTON}
                        loading={loading}
                        variant={BUTTON_VARIANT_TYPE.CONTAINED}
                        text={
                          isDragEnabled
                            ? 'Finish Reordering'
                            : 'Reorder Participants'
                        }
                        width={119}
                        height={52}
                        onClick={handleReorderClick}
                        disabled={
                          !!_find(teamData?.teamMember, { baton_status: 2 })
                        }
                      />
                      {(_find(teamData?.teamMember, { baton_status: 2 }) ||
                        _find(teamData?.teamMember, { baton_status: 3 })) && (
                        <ActionButton
                          icon={<InfoIcon />}
                          mr='0'
                          title='Why can’t I reorder users?'
                          onClick={handleInfoClick}
                        />
                      )}
                    </Grid>
                  )}
                </Grid>
              </Form>

              {isDragEnabled && (
                <Typography variant='h3' fontWeight={500}>
                  {t('Reorder The Participants By Dragging And Dropping')}
                </Typography>
              )}

              {/* members cards */}

              <SortableCardComponent
                data={data}
                refreshChallenge={refreshChallenge}
                refreshList={refreshList}
                setLoading={setLoading}
                isDragEnabled={isDragEnabled}
                setAlertOpenModal={setAlertOpenModal}
                orderedMembers={orderedMembers}
                handleOnDragEnd={(result: any) => {
                  setOrderedMembers(result);
                }}
                setOrderedMembers={setOrderedMembers}
              />
            </CardStyled>
          ) : (
            <CardStyled IncardTitle='Team'>
              <Typography variant='h3' fontWeight={500} mt={{ xs: 1, md: 2 }}>
                {t('The team has been deleted.')}
              </Typography>
            </CardStyled>
          )}

          {/* Team Ranking */}
          <Grid size={{ xs: 12, sm: 12, md: 12 }}>
            <CardStyled IncardTitle='Team Ranking'>
              <TeamRankingCards data={data} />
            </CardStyled>
          </Grid>
        </Grid>
      </Grid>
    </Fragment>
  );
};

export default A_RelayRaceChallenge;
