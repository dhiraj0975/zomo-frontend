'use client';

// Libraries
import { Fragment, useEffect, useState } from 'react';
import styled from '@emotion/styled';
import { useFormik } from 'formik';

// Material-UI Components
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import ChatIcon from '@mui/icons-material/Chat';

// Common Components
import CardStyled from '@/components/Card';
import ChallengesHeader from '../../components/ChallengesHeader';
import Under_dev from '@/components/under_dev';
import Button from '@/components/Button';
import StepChallengeLogForm from './component/StepChallengeLogForm';
import StepChallengeLogHistory from './component/StepChallengeLogHistory';
import StepChallengeLogGraph from './component/StepChallengeLogGraph';
import StepChallengeTabs from './tabs/StepChallengeTabs';

// Utils
import { useServerToast } from '@/utils/serverError';
import { getDateFormat } from '@common/helpers/date';

// Contexts
import { useTranslation } from '@/contexts/LangContext';
import useAuth from '@/contexts/useAuth';

// API
import { useApiQueries } from '@/api';
import StyledToggleButton from '@/components/Button/ToggleButton';
import moment from 'moment';
import {
  challengeButtonStatus,
  challengeNoTodayButtonStatus,
} from '@common/mocks/challenges';
import _map from 'lodash/map';
import { useRouter } from 'next/navigation';
import { BUTTON_TYPE, NULL } from '@common/constants/defaults';
import DateRangeInput from '@/components/DateRange/DateRangeInput';
import Stack from '@mui/material/Stack';
import { dispatch, RootState, useSelector } from '@/redux/store';
import { setChatDrawerToggle } from '@/redux/slices/commonSlice';
import StepCheckpoints from './component/StepCheckpoints';

const StyledBox = styled(Box)`
  padding: 20px;
  margin-top: 20px;
  overflow-y: auto;
  border-radius: 12px;
  background-color: var(--module-card-back-color);
`;

const A_StepChallenge = ({ data, type, refreshList }: any) => {
  const { getListQuery } = useApiQueries();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const { user } = useAuth();
  const [listData, setListData] = useState<any>([]);
  const [selectedValue, setSelectedValue] = useState<any>(2);
  const router = useRouter();
  const hasEnded =
    getDateFormat(data?.sc?.end_date, 'YYYY-MM-DD') >
    moment().format('YYYY-MM-DD');

  const { chatDrawerToggle } = useSelector(
    (state: RootState) => state.commonSlice
  );
  const { pluginData: activePlugins } = useSelector(
    (state: RootState) => state.UserPlugin
  );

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

  const initialValues = {
    water_log_date: '',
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
          schedule_id: data?.sc?.id,
          logType: data?.sc?.countstepswith === 'realstep' ? 'Tracker' : NULL,
        }
      );
      if (listDataResponse?.data?.success === 1) {
        setListData(listDataResponse?.data?.data);
      }
    } catch (error) {
      serverErrorToast(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    router.push(`/my-challenges/${data?.challengeDetails?.challenge_id}?tab=2`);
  }, []);

  const formik = useFormik({
    initialValues,
    // validationSchema,
    onSubmit: async (values) => {
      // Handle form submission logic here
    },
  });

  const DateFilter = (value: any) => {
    fetchTableData(value?.startDate, value?.endDate);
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
  return (
    <div>
      {!data ? (
        <CardStyled>
          <Under_dev modulename={t('Step Challenge')} />
        </CardStyled>
      ) : (
        <Fragment>
          <ChallengesHeader data={data} />
          <Grid container spacing={2} mb={3}>
            {data?.sc?.countstepswith !== 'realstep' && (
              <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 4 }}>
                <CardStyled IncardTitle='Activity Log' height='100%' mb={'0'}>
                  <StyledBox
                    height={
                      data?.sc?.is_leaderboard_ask === 0 ? '400px' : '425px'
                    }
                  >
                    <StepChallengeLogForm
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
                lg: 12,
                xl: data?.sc?.countstepswith === 'realstep' ? 12 : 8,
              }}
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
                          options={_map(
                            hasEnded
                              ? challengeButtonStatus
                              : challengeNoTodayButtonStatus,
                            ({ id, name }) => ({
                              value: id,
                              label: name,
                            })
                          )}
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
                <Grid container spacing={2} mt={'20px'}>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <CardStyled
                      IncardTitleColor='inherit'
                      height='100%'
                      mb='0px'
                      p='20px'
                      boxShadow='none'
                      backgroundColor='var(--module-card-back-color)'
                    >
                      <StepChallengeLogGraph
                        data={data}
                        isToday={selectedValue}
                        type={type}
                      />
                    </CardStyled>
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <CardStyled
                      mb='0px'
                      height='100%'
                      boxShadow='none'
                      backgroundColor='var(--module-card-back-color)'
                      p='0px'
                    >
                      <StepChallengeLogHistory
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
                  </Grid>
                </Grid>
              </CardStyled>
            </Grid>
          </Grid>
          {data?.sc?.ft_average_per_week === 2 && (
            <CardStyled
              IncardTitle={
                data?.sc?.ft_average_per_week === 2 ? 'Total Steps:' : 'Log'
              }
            >
              <Grid container spacing={3}>
                <Grid size={{ xs: 12 }}>
                  <StepCheckpoints data={data} />
                </Grid>
              </Grid>
            </CardStyled>
          )}
          {data?.sc?.is_leaderboard_ask === 0 ? (
            <Grid size={{ xs: 12 }}>
              <StepChallengeTabs
                data={data}
                type={type}
                onTabChange={handleTabChange}
                refreshList={refreshList}
              />
            </Grid>
          ) : (
            (data?.in_ranking === 0 ||
              data?.sc?.team === 1 ||
              data?.sc?.group_status === 1) && (
              <Grid size={{ xs: 12 }}>
                <StepChallengeTabs
                  data={data}
                  type={type}
                  onTabChange={handleTabChange}
                  refreshList={refreshList}
                />
              </Grid>
            )
          )}
        </Fragment>
      )}
    </div>
  );
};

export default A_StepChallenge;
