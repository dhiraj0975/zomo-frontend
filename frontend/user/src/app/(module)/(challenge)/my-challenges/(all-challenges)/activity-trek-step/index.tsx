'use client';

// Libraries
import { Fragment, useEffect, useState } from 'react';
import styled from '@emotion/styled';

// Material-UI Components
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

// Common Components
import CardStyled from '@/components/Card';
import ChallengesHeader from '../../components/ChallengesHeader';
import Under_dev from '@/components/under_dev';
import TrekChallengeLogForm from './component/TrekChallengeLogForm';
import TrekChallengeLogGraph from './component/TrekChallengeLogGraph';
import TrekChallengeLogHistory from './component/TrekChallengeLogHistory';
import TrekChallengeTabs from './component/TrekChallengeTabs';

// Styles
import Typography from '@mui/material/Typography';

// Utils
import { useErrorToast, useServerToast } from '@/utils/serverError';

// Contexts
import { useTranslation } from '@/contexts/LangContext';
import useAuth from '@/contexts/useAuth';

// API
import { useApiQueries } from '@/api';
import { getDateFormat } from '@common/helpers/date';
import { NULL } from '@common/constants/defaults';
import { useRouter } from 'next/navigation';
import DateRangeInput from '@/components/DateRange/DateRangeInput';
import moment from 'moment';
import Challenge4X8Grid from '../../components/Challenge4X8Grid';

const StyledBox = styled(Box)`
  padding: 20px;
  height: 100%;
  overflow-y: auto;
  border-radius: 12px;
  background-color: var(--module-card-back-color);
`;

const A_TrekStepChallenge = ({ data, type, teamidchat, refreshList }: any) => {
  const { getListQuery } = useApiQueries();
  const { t } = useTranslation();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const { user } = useAuth();
  const [isToday, setisToday] = useState(2);
  const [feedListData, setListData] = useState<any>([]);

  const handleTabChange = (selectedValue: number) => {
    setisToday(selectedValue);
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
  const DateFilter = (value: any) => {
    fetchTableData(value?.startDate, value?.endDate);
  };

  useEffect(() => {
    router.push(
      `/my-challenges/${data?.challengeDetails?.challenge_id}?${data?.ch?.bio_challenge_type}&tab=2`
    );
  }, []);

  return !data ? (
    <CardStyled>
      <Under_dev modulename={t('Step Challenge')} />
    </CardStyled>
  ) : (
    <Fragment>
      <Challenge4X8Grid
        refreshList={() => {
          refreshList();
          fetchTableData(
            moment(data?.sc?.start_date),
            getDateFormat(new Date(), 'YYYY-MM-DD')
          );
        }}
        data={data}
        // Form -------------------
        formContainer={
          data?.sc?.countstepswith !== 'realstep' && (
            <TrekChallengeLogForm
              refreshList={() => {
                refreshList();
                fetchTableData(
                  moment(data?.sc?.start_date),
                  moment().format('YYYY-MM-DD')
                );
              }}
              data={data}
            />
          )
        }
        LogHistoryFilter={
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
        }
        // Log History -------------------
        customSizemd={data?.sc?.countstepswith === 'realstep' ? 12 : 8}
        // Log History -------------------
        LogHistoryContainer={
          <Grid container spacing={3} mt={{ xs: 2, md: 3 }}>
            <Grid size={{ xs: 12, md: 6 }}>
              <CardStyled
                height='100%'
                mb='0px'
                p='1.25rem'
                boxShadow='none'
                backgroundColor='var(--module-card-back-color)'
              >
                <TrekChallengeLogGraph data={data} isToday={isToday} />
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
                <TrekChallengeLogHistory
                  data={feedListData}
                  mainData={data}
                  Listloading={loading}
                  refreshList={() => {
                    fetchTableData(
                      moment(data?.sc?.start_date),
                      moment().format('YYYY-MM-DD')
                    );
                    refreshList();
                  }}
                />
              </CardStyled>
            </Grid>
          </Grid>
        }
        // Team Leader Board -------------------
        TeamLeaderContainerTitle={' '}
        TeamLeaderContainer={
          <TrekChallengeTabs
            data={data}
            type={type}
            onTabChange={handleTabChange}
            refreshList={refreshList}
          />
        }
        showTeamsTopButtons={true}
        onTabChange={handleTabChange}
      />
    </Fragment>
  );
};

export default A_TrekStepChallenge;
