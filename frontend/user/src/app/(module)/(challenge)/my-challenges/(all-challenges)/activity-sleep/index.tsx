'use client';

// Libraries
import React, { Fragment, useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useRouter } from 'next/navigation';
import moment from 'moment';

// Material-UI Components
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';

//  Styles
import { Form } from '@/styles/common';
import styled from '@emotion/styled';

// Common Components
import CardStyled from '@/components/Card';
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import TextFieldStyled from '@/components/DatePicker';
import WaterLogTable from './components/SleepLogTable';
import SleepGraph from './components/SleepGraph';
import Sleep_Log_component from './components/Sleep_Log_component';
import DateRangeInput from '@/components/DateRange/DateRangeInput';

// Utils
import {
  BUTTON_TYPE,
  DATE_FORMATE,
  NULL,
  SLEEP_TIME_HR,
  TIME_MIN,
} from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { getDateFormat, setDatePickerFormat } from '@common/helpers/date';
import useAuth from '@/contexts/useAuth';

// API
import { useApiQueries } from '@/api';
import { dispatch } from '@/redux/store';
import { fetchMyChallengeWidgetsList } from '@/redux/slices/userSlices/myChallengeSlice';
import { useTranslation } from '@/contexts/LangContext';
import Divider from '@mui/material/Divider';
import Challenge4X8Grid from '../../components/Challenge4X8Grid';

const StyledBox = styled(Box)`
  height: 100%;
  padding: 20px;
  border-radius: 12px;
  background-color: var(--module-card-back-color);
`;

const A_SleepChallenge = ({ data, teamidchat, refreshList, type }: any) => {
  const { getListQuery } = useApiQueries();
  const { t } = useTranslation();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [isToday, setisToday] = useState(2);
  const successToast = useErrorToast('success');
  const errotToast = useErrorToast('error');
  const fieldDisable = data?.challengeDetails?.challengeStatus !== 1;

  const [selectedValue, setSelectedValue] = useState<any>(2);
  const initialValues = {
    sleep_log_date: moment(),
    logSleepAmount: SLEEP_TIME_HR[0],
    sleepUnit: TIME_MIN[0],
  };
  const [sleepList, setSleepList] = useState([]);

  const handleTabChange = (selectedValue: number) => {
    setisToday(selectedValue);
  };

  const formik = useFormik({
    initialValues,
    validationSchema: Yup.object().shape({
      logSleepAmount: Yup.object().required('Enter Sleep In Hr Or Min'),
      sleepUnit: Yup.object().required('Enter Sleep In Hr Or Min'),
    }),
    onSubmit: async (values: any) => {
      setButtonLoading(true);
      try {
        if (
          values?.logSleepAmount?.id === '0' &&
          values?.sleepUnit?.id === '0'
        ) {
          errotToast('Enter Sleep In Hr Or Min');
          setButtonLoading(false);
          return;
        }
        const createFoodFeed: any = await getListQuery(
          'tracker/food-feeds/create',
          {
            logDate: getDateFormat(
              values?.sleep_log_date,
              DATE_FORMATE.YYYY_MM_DD
            ),
            activityTypeId: 19,
            mealTypeId: 8,
            activityType: 'Activity Tracker- Sleep',
            name: 'Sleep',
            user_id: user?.id,
            water: values?.logSleepAmount?.id,
            foodUnit: 'bad',
            amount: values?.sleepUnit?.id,
          }
        );
        if (createFoodFeed?.data?.success === 1) {
          successToast(createFoodFeed?.data?.message);
          formik.resetForm();
          dispatch(
            fetchMyChallengeWidgetsList(getListQuery, {
              challenge_id: data?.sc?.id,
              user_id: user?.id,
              org_id: user?.org_id,
              show_type: 2,
              call_from: 'main',
            })
          );
          refreshList();
          fatchListData(
            data?.sc?.start_date,
            getDateFormat(new Date(), 'YYYY-MM-DD')
          );
          setButtonLoading(false);
        } else {
          errotToast(createFoodFeed?.data?.message);
          setButtonLoading(false);
        }
      } catch (error) {
        serverErrorToast(error);
        setButtonLoading(false);
      }
    },
  });

  const handleCancel = () => {
    formik.resetForm();
    setButtonLoading(false);
  };

  // const DateFilter = (value: any) => {
  //   fatchListData(value?.startDate, value?.endDate);
  // };

  const fatchListData: any = async (start_date: any, end_date: any) => {
    setLoading(true);
    try {
      const response = await getListQuery('tracker/food-feeds/list', {
        name: 'Sleep',
        user_id: user?.id,
        collect_date: { start_date: start_date, end_date: end_date },
        // start_date: getDateFormat(start_date, 'YYYY-MM-DD'),
        // end_date: getDateFormat(end_date, 'YYYY-MM-DD'),
        schedule_id: data?.sc?.id,
      });

      if (response?.data?.success === 1) {
        setSleepList(response?.data?.data);
        setLoading(false);
      }
    } catch (error) {
      serverErrorToast(error);
      setLoading(false);
    }
  };

  const DateFilter = (value: any) => {
    fatchListData(value?.startDate, value?.endDate);
  };

  useEffect(() => {
    router.push(
      `/my-challenges/${data?.challengeDetails?.challenge_id}?${data?.ch?.bio_challenge_type}&tab=2`
    );
  }, []);

  return (
    <Fragment>
      <Challenge4X8Grid
        refreshList={refreshList}
        data={data}
        // Form -------------------
        formContainerTitle={t('Add New Entry')}
        formContainer={
          <Form onSubmit={formik.handleSubmit}>
            <Stack direction='row' columnGap={2} alignItems='center'>
              <Box>
                <Typography fontSize='1.5rem' fontWeight={600}>
                  {data?.data?.todaysleepreallog || 0}
                </Typography>
                <Typography fontSize='1.125rem' fontWeight={600}>
                  {t('TODAY')}
                </Typography>
              </Box>
              <Divider
                orientation='vertical'
                variant='middle'
                flexItem
                sx={{
                  margin: 0,
                  borderRightWidth: '1px',
                  borderColor: 'var(--card-text-color)',
                }}
              />
              <Box>
                <Typography fontWeight={800} mb={1} color='var(--light-color)'>
                  {data?.data?.dailysleeprequired || 0}
                </Typography>
                <Typography fontWeight={500} color='var(--light-color)'>
                  {t('Daily Goal of Sleep Duration')}
                </Typography>
              </Box>
            </Stack>
            <Box marginTop={3}>
              <TextFieldStyled
                label='Select Date'
                disableFuture={true}
                name='sleep_log_date'
                minDate={setDatePickerFormat(data?.challengeDetails?.sdate)}
                formik={formik}
                disableClearable
                disabled={fieldDisable}
              />
            </Box>
            <Stack direction='row' gap={2} marginTop={3}>
              <Box width={'100%'}>
                <Typography fontWeight={500}>{t('Hour')}</Typography>
                <SelectBox
                  mb='0'
                  formik={formik}
                  placeHolder='00'
                  name='logSleepAmount'
                  optionKey='type'
                  disableClearable={true}
                  size={14}
                  height={56}
                  list={SLEEP_TIME_HR}
                  disabled={fieldDisable}
                />
              </Box>
              <Box width={'100%'}>
                <Typography fontWeight={500}>{t('Min')}</Typography>
                <SelectBox
                  mb='0'
                  formik={formik}
                  placeHolder='00'
                  name='sleepUnit'
                  optionKey='type'
                  disableClearable={true}
                  size={14}
                  height={56}
                  list={TIME_MIN}
                  disabled={fieldDisable}
                />
              </Box>
            </Stack>
            <Box marginTop={3}>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                loading={buttonLoading}
                text='Add Log'
                formik={formik}
                effect='progress'
                width={100}
                mr={10}
                disabled={fieldDisable}
              />
              <Button
                className='outline-primary'
                onClick={handleCancel}
                width={70}
                text='Clear'
                disabled={fieldDisable}
              />
            </Box>
          </Form>
        }
        // Log History -------------------
        LogHistoryTitle={t('Log History')}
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
        LogHistoryContainer={
          <Grid container spacing={3} mt={3.5}>
            <Grid size={{ xs: 12, md: 6 }}>
              <StyledBox>
                <SleepGraph
                  data={data}
                  sleepList={sleepList}
                  loading={loading}
                />
              </StyledBox>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <CardStyled
                height='100%'
                mb='0px'
                boxShadow='none'
                p={'0'}
                backgroundColor='var(--module-card-back-color)'
              >
                <WaterLogTable
                  mainData={data}
                  data={sleepList}
                  loading={loading}
                />
              </CardStyled>
            </Grid>
          </Grid>
        }
        // Team Leader Board -------------------
        TeamLeaderContainerTitle={t('Log')}
        TeamLeaderContainer={
          data?.sc?.team == 1 && (
            <Grid size={{ xs: 12 }}>
              <Sleep_Log_component
                data={data}
                type={type}
                refreshList={() => {
                  refreshList();
                  fatchListData(
                    data?.sc?.start_date,
                    getDateFormat(new Date(), 'YYYY-MM-DD')
                  );
                }}
              />
            </Grid>
          )
        }
        showTeamsTopButtons={true}
        onTabChange={handleTabChange}
      />
    </Fragment>
  );
};

export default A_SleepChallenge;
