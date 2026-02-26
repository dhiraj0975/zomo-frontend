'use client';
// Libraries
import { useState, useEffect, Fragment } from 'react';
import styled from '@emotion/styled';
import _map from 'lodash/map';

// Material-UI Components
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import ChatIcon from '@mui/icons-material/Chat';

// Common Components
import CardStyled from '@/components/Card';
import ChallengesHeader from '../../components/ChallengesHeader';
import MileChallengeLogForm from './Component/MileChallengeLogForm';
import MileChallengeLogHistory from './Component/MileChallengeLogHistory';
import MileChallengeTabs from './Component/MileChallengeTabs';

// Utils
import { useApiQueries } from '@/api';
import { useServerToast } from '@/utils/serverError';

// Contexts
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';
import MileChallengeLogGraph from './Component/MileChallengeLogGraph';
import StyledToggleButton from '@/components/Button/ToggleButton';
import { useRouter } from 'next/navigation';
import { challengeButtonStatus } from '@common/mocks/challenges';
import { dispatch, RootState, useSelector } from '@/redux/store';
import { BUTTON_TYPE, NULL } from '@common/constants/defaults';
import { setChatDrawerToggle } from '@/redux/slices/commonSlice';
import moment from 'moment';
import DateRangeInput from '@/components/DateRange/DateRangeInput';
import { getDateFormat } from '@common/helpers/date';
import Stack from '@mui/material/Stack';

const A_MileChallenge = ({ data, type, refreshList }: any) => {
  const { getListQuery } = useApiQueries();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const { user } = useAuth();
  const { t } = useTranslation();
  const router = useRouter();
  const [feedListData, setListData] = useState<any>([]);
  const [selectedValue, setSelectedValue] = useState<any>(2);

  const { chatDrawerToggle } = useSelector(
    (state: RootState) => state.commonSlice
  );

  const handleTabChange = (
    event: React.MouseEvent<HTMLElement>,
    newValue: any
  ) => {
    setSelectedValue(newValue);
    router.push(
      `/my-challenges/${data?.challengeDetails?.challenge_id}?tab=${
        newValue === null ? 1 : newValue
      }`
    );
  };

  const fetchTableData: any = async (start_date: any, end_date: any) => {
    setLoading(true);
    try {
      const listDataResponse = await getListQuery(
        'tracker/activity-feeds/list',
        {
          userId: user?.id,
          // collectionDate,
          schedule_id: data?.sc?.id,
          start_date: getDateFormat(start_date, 'YYYY-MM-DD'),
          end_date: getDateFormat(end_date, 'YYYY-MM-DD'),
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

  const DateFilter = (value: any) => {
    fetchTableData(value?.startDate, value?.endDate);
  };

  useEffect(() => {
    router.push(
      `/my-challenges/${data?.challengeDetails?.challenge_id}?${data?.ch?.bio_challenge_type}&tab=2`
    );
  }, []);

  const shouldShowLeaderboard =
    data?.sc?.is_leaderboard_ask !== 0 &&
    (data?.in_ranking === 0 ||
      data?.sc?.team === 1 ||
      data?.sc?.group_status === 1);

  return (
    <Fragment>
      <ChallengesHeader data={data} />
      <Grid container spacing={3}>
        {data?.sc?.countstepswith !== 'realstep' && (
          <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 4 }}>
            <CardStyled
              IncardTitle='Activity Log' /*Bug : 762*/
              height='100%'
              mb={'0'}
            >
              <Box
                mt={{ xs: 2, md: 3 }}
                height={
                  data?.sc?.is_leaderboard_ask !== 0 && !shouldShowLeaderboard
                    ? '425px'
                    : '400px'
                }
                sx={{
                  overflowY: 'auto',
                  padding: '20px',
                  borderRadius: '12px',
                  backgroundColor: 'var(--module-card-back-color)',
                }}
              >
                <MileChallengeLogForm
                  refreshList={() => {
                    refreshList();
                    fetchTableData(
                      data?.sc?.start_date,
                      getDateFormat(new Date(), 'YYYY-MM-DD')
                    );
                  }}
                  data={data}
                />
              </Box>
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
            IncardTitle='Activity History' /*Bug : 762*/
            height='100%'
            mb='0px'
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
                {data?.sc?.is_leaderboard_ask !== 0 &&
                  !shouldShowLeaderboard && (
                    <Fragment>
                      <StyledToggleButton
                        value={selectedValue}
                        onChange={handleTabChange}
                        height={48}
                        options={_map(
                          challengeButtonStatus,
                          ({ id, name }) => ({
                            value: id,
                            label: name,
                          })
                        )}
                      />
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
                  <MileChallengeLogGraph data={data} type={type} />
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
                  <MileChallengeLogHistory
                    data={data}
                    listData={feedListData}
                    refreshList={() => {
                      refreshList();
                      fetchTableData(
                        moment(data?.sc?.start_date),
                        getDateFormat(new Date(), 'YYYY-MM-DD')
                      );
                    }}
                  />
                </CardStyled>
              </Grid>
            </Grid>
          </CardStyled>
        </Grid>
        {data?.sc?.is_leaderboard_ask === 0 ? (
          <Grid size={{ xs: 12 }}>
            <MileChallengeTabs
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
              <MileChallengeTabs
                data={data}
                type={type}
                onTabChange={handleTabChange}
                refreshList={refreshList}
              />
            </Grid>
          )
        )}
      </Grid>
    </Fragment>
  );
};

export default A_MileChallenge;
