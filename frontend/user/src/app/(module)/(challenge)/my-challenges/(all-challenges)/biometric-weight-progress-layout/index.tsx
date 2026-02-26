'use client';
//  Libraries
import React, { Fragment, useEffect, useState } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import * as Yup from 'yup';
import _map from 'lodash/map';

//  Material-UI Components
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import useMediaQuery from '@mui/material/useMediaQuery';

// Common Components
import CardStyled from '@/components/Card';
import Button from '@/components/Button';
import Input from '@/components/Input';
import TextFieldStyled from '@/components/DatePicker';

//  Styles
import { Form } from '@/styles/common';
import styled from '@emotion/styled';

//  Utils
import {
  BUTTON_TYPE,
  DATA_NOT_FOUND,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import { getDateFormat, setDatePickerFormat } from '@common/helpers/date';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';

//  Contexts
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';

//  Feature-Specific Components
import ChallengesHeader from '../../components/ChallengesHeader';
import LeaderBoard from '../../components/LeaderBoard';
import TeamDesign from '../../components/TeamDesign';
import GroupDesign from '../../components/GroupDesign';
import Weight_progress_TeamAndGroup from './component/weight-progress-TeamAndGroup';
import WeightGraph from './component/weightGraph';
import WeightProgressHistory from './component/weight-progress-history';
import Weight_progress_Log from './component/weight-progress-Log';
import moment from 'moment';
import DateRangeInput from '@/components/DateRange/DateRangeInput';
import Challenge4X8Grid from '../../components/Challenge4X8Grid';

const StyledBox = styled(Box)`
  padding: 20px;
  border-radius: 12px;
  background-color: var(--module-card-back-color);
  min-height: 400px;
  max-height: 400px;
`;

const B_BiomWeightProgressLayoutCha = ({
  data,
  type,
  teamidchat,
  refreshChallenge,
}: any) => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const { t } = useTranslation();
  const lastweight = data?.data?.lastweight;
  const weightdiff = data?.data?.weightdiff;
  const router = useRouter();
  const [listData, setListData] = useState<any>([]);
  const serverErrorToast = useServerToast();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [isToday, setisToday] = useState(2);
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const initialValues = {
    log_date: moment(),
    logWeight: NULL,
  };
  const fieldDisable = data?.challengeDetails?.challengeStatus !== 1;
  const validationSchema = Yup.object().shape({
    logWeight: Yup.number()
      .min(0, t('Weight range is between 0 to 999.'))
      .max(999, t('Weight range is between 0 to 999.'))
      .required(t('Enter weight in lbs')),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values: any) => {
      try {
        setLoading(true);
        const createWaterLog: any = await addUpdateQuery(
          'challenge/bio-weight/create',
          {
            user_id: user?.id,
            org_id: user?.org_id,
            added_date:
              moment(values?.log_date).format('MM-DD-YYYY') +
                ' ' +
                moment().format('HH:mm:ss') || NULL,
            weight: values?.logWeight,
            schedule_id: data?.sc?.id,
            schedule_join_id: data?.id,
          }
        );
        if (createWaterLog?.data?.success == 1) {
          successToast(createWaterLog?.data?.message);
          refreshChallenge();
          fetchTableData(
            data?.sc?.start_date,
            getDateFormat(new Date(), 'YYYY-MM-DD')
          );
          formik.resetForm();
          setLoading(false);
        } else {
          errorToast(createWaterLog?.data?.message);
          setLoading(false);
        }
      } catch (error) {
        serverErrorToast(error);
        setLoading(false);
      }
    },
  });

  const handleCancel = () => {
    formik.resetForm();
    setLoading(false);
  };

  const DateFilter = (value: any) => {
    fetchTableData(value?.startDate, value?.endDate);
  };

  const fetchTableData: any = async (start_date: any, end_date: any) => {
    setLoading(true);
    try {
      const listDataResponse = await getListQuery('challenge/bio-weight/list', {
        userId: user?.id,
        schedule_id: data?.sc?.id,
        collect_date: { start_date: start_date, end_date: end_date },
      });
      if (listDataResponse?.data?.success === 1) {
        setListData(listDataResponse?.data?.data);
        setLoading(false);
      }
    } catch (error) {
      serverErrorToast(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    router.push(
      `/my-challenges/${data?.challengeDetails?.challenge_id}?${data?.ch?.bio_challenge_type}&tab=2`
    );
  }, []);
  const Leaderboard =
    data?.sc?.leaderboard_setting > 0 && data?.sc?.display_ranking === 'Yes';
  const Team = data?.sc?.team === 1;
  const Group =
    data?.sc?.group_status === 1 && data?.sc?.display_ranking === 'Yes';
  return (
    <div>
      <Challenge4X8Grid
        refreshList={() => {
          refreshChallenge();
          fetchTableData(
            moment(data?.sc?.start_date),
            getDateFormat(new Date(), 'YYYY-MM-DD')
          );
        }}
        data={data}
        // Form -------------------
        formContainer={
          <Form onSubmit={formik.handleSubmit}>
            <Box>
              <Grid container spacing={3} alignItems='center'>
                <Grid>
                  <Box
                    borderRight='2px solid var(--card-text-color)'
                    padding='5px 0px'
                  >
                    <Typography variant='h1' fontWeight={600} mr={'12px'}>
                      {data?.data?.todayWeight || 0} {t('Lbs')}
                    </Typography>
                    <Typography variant='body2' fontWeight={600} mt={1}>
                      {t('TODAY')}
                    </Typography>
                  </Box>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Typography fontWeight={800} color='var(--light-color)'>
                    {data?.data?.weightdiff} {t('lbs')}
                  </Typography>
                  <Typography
                    fontWeight={500}
                    mt={1}
                    color='var(--light-color)'
                  >
                    {t('Since the first weight in')}
                  </Typography>
                </Grid>
              </Grid>
              <Box marginTop={3}>
                <TextFieldStyled
                  label='Select Date'
                  disableFuture={true}
                  minDate={setDatePickerFormat(data?.challengeDetails?.sdate)}
                  name='log_date'
                  formik={formik}
                  disabled={fieldDisable}
                  disableClearable
                />

                <div>
                  <Typography fontWeight={500} mb={2} mt={2}>
                    {t('Weight')}
                  </Typography>
                  <Input
                    formik={formik}
                    disabled={fieldDisable}
                    type='number'
                    placeHolder='00'
                    name='logWeight'
                    required={true}
                    minValue={0}
                    step='any'
                  />
                </div>
                <Box marginTop={3}>
                  <Button
                    type={BUTTON_TYPE.SUBMIT}
                    loading={loading}
                    text='Add Log'
                    formik={formik}
                    disabled={fieldDisable}
                    effect='progress'
                    width={100}
                    mr={10}
                  />
                  <Button
                    className='outline-primary'
                    onClick={handleCancel}
                    width={70}
                    text='Clear'
                    disabled={fieldDisable}
                  />
                </Box>
              </Box>
            </Box>
          </Form>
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
                <WeightGraph graphData={listData} />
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
                <WeightProgressHistory
                  data={data}
                  listData={listData}
                  fetchTableData={() => {
                    refreshChallenge();
                    fetchTableData(
                      data?.sc?.start_date,
                      getDateFormat(new Date(), 'YYYY-MM-DD')
                    );
                  }}
                />
              </CardStyled>
            </Grid>
          </Grid>
        }
        // Log Bars -------------------
        LogContainer={<Weight_progress_Log data={data} />}
        // Team Leader Board -------------------
        TeamLeaderContainerTitle={' '}
        showTeamsTopButtons={true}
        displayTabs={false}
        TeamLeaderContainer={
          (Team || Group || Leaderboard) && (
            <Weight_progress_TeamAndGroup
              data={data}
              type={type}
              refreshList={() => {
                refreshChallenge();
                fetchTableData(
                  data?.sc?.start_date,
                  getDateFormat(new Date(), 'YYYY-MM-DD')
                );
              }}
            />
          )
        }
      />
    </div>
  );
};

export default B_BiomWeightProgressLayoutCha;
