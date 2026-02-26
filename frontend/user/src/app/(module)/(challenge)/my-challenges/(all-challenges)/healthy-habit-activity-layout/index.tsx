'use client';
import CardStyled from '@/components/Card';
import { Fragment } from 'react';
import DateRangePicker from '@/components/DateRange';
import Under_dev from '@/components/under_dev';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { useFormik } from 'formik';
import { useTranslation } from '@/contexts/LangContext';
import HealthyHabitlogGraph from './component/HealthyHabitLogGraph';
import HealthyHabitHistory from './component/HealthyHabitHistory';
import styled from '@emotion/styled';
import ChallengesHeader from '../../components/ChallengesHeader';
import HealthyHabitActivities from './component/HealthyHabitActivities';
import HealthyHabitLogForm from './component/HealthyHabitLogForm';
import { useApiQueries } from '@/api';
import { useEffect, useState } from 'react';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import moment from 'moment';
import Typography from '@mui/material/Typography';
import DateRangeInput from '@/components/DateRange/DateRangeInput';
import Stack from '@mui/material/Stack';
import { getDateFormat } from '@common/helpers/date';
import { NULL } from '@common/constants/defaults';
import Challenge4X8Grid from '../../components/Challenge4X8Grid';
import { getSingularPluralLabel } from '@common/helpers/defaults';

const StyledBox = styled(Box)`
  padding: 20px;
  margin-top: 20px;
  overflow-y: auto;
  border-radius: 12px;
  background-color: var(--module-card-back-color);
`;

const H_HealthyHabitActivityLayoutCha = ({ data, refreshActList }: any) => {
  const { getListQuery } = useApiQueries();
  const { user } = useAuth();
  const chData = data?.data;
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const [collectDate, setCollectDate] = useState<any>({
    start_date: new Date(new Date().setDate(new Date().getDate() - 7)),
    end_date: new Date(),
  });
  const { t } = useTranslation();
  const [listData, setListData] = useState([]);

  const formik: any = useFormik({
    initialValues: {
      water_log_date: '',
    },
    onSubmit: async (values) => {
      // Handle form submission if needed
    },
  });

  const DateFilter = (value: any) => {
    fetchTableData(value?.startDate, value?.endDate);
  };

  const fetchTableData = async (start_date: any, end_date: any) => {
    setLoading(true);
    try {
      const listDataResponse = await getListQuery(
        'tracker/activity-feeds/list',
        {
          userId: user?.id,
          start_date: getDateFormat(start_date, 'YYYY-MM-DD'),
          end_date: getDateFormat(end_date, 'YYYY-MM-DD'),
        }
      );
      if (listDataResponse?.data?.success === 1) {
        setListData(listDataResponse?.data?.data);
        setLoading(false);
      } else {
        errorToast(listDataResponse?.data?.message);
        setLoading(false);
      }
    } catch (error) {
      serverErrorToast(error);
      setLoading(false);
    } finally {
      setLoading(false);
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
          <Grid container spacing={3}>
            {data?.sc?.bingo_self == 0 &&
            data?.sc?.tr_totalgoaltype !== 'points' ? (
              <>
                <Challenge4X8Grid
                  ChallengesHeaderDisplay={false}
                  refreshList={() => {
                    refreshActList();
                    fetchTableData(
                      moment(data?.sc?.start_date),
                      getDateFormat(new Date(), 'YYYY-MM-DD')
                    );
                  }}
                  data={data}
                  // Form -------------------
                  formContainer={
                    <HealthyHabitLogForm
                      refreshList={() => {
                        refreshActList();
                        fetchTableData(
                          moment(data?.sc?.start_date),
                          moment().format('YYYY-MM-DD')
                        );
                      }}
                      data={data}
                    />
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
                  customSizemd={
                    data?.sc?.countstepswith === 'realstep' ? 12 : 8
                  }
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
                          <HealthyHabitlogGraph
                            value={chData?.progress}
                            chData={chData}
                            data={data}
                            text={
                              data?.sc?.tr_totalgoaltype === 'points'
                                ? 'Points Completed '
                                : getSingularPluralLabel(
                                    chData?.progressData >=
                                      chData?.EarnTotalProgress
                                      ? chData?.EarnTotalProgress
                                      : chData?.progressData,
                                    t('Miles Completed'),
                                    t('Mile')
                                  )
                            }
                            perValue={
                              chData?.progressData >= chData?.EarnTotalProgress
                                ? chData?.EarnTotalProgress
                                : chData?.progressData
                            }
                            strokeDasharray={` ${chData?.progress} 100`}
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
                          <HealthyHabitHistory
                            logList={listData}
                            data={data}
                            loading={loading}
                            refreshList={() => {
                              refreshActList();
                              fetchTableData(
                                moment(data?.sc?.start_date),
                                moment().format('YYYY-MM-DD')
                              );
                            }}
                            defaultDate={collectDate}
                          />
                        </CardStyled>
                      </Grid>
                    </Grid>
                  }
                  // Team Leader Board -------------------
                  TeamLeaderContainerTitle={' '}
                  TeamLeaderContainer={NULL}
                />
              </>
            ) : null}

            <Grid size={{ xs: 12 }}>
              <HealthyHabitActivities
                data={chData}
                mainData={data}
                refreshActList={refreshActList}
              />
            </Grid>
          </Grid>
        </Fragment>
      )}
    </div>
  );
};

export default H_HealthyHabitActivityLayoutCha;
