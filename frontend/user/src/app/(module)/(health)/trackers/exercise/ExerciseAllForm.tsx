'use client';
import React, { useEffect, useState } from 'react';
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input/index';
import Button from '@/components/Button';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import _map from 'lodash/map';
import { Fragment } from 'react';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import { stepsList, timeFormate } from '@common/mocks/defaults';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import Stack from '@mui/material/Stack';
import useMediaQuery from '@mui/material/useMediaQuery';
import Grid from '@mui/material/Grid';
import { useTranslation } from '@/contexts/LangContext';
import moment from 'moment';
import BigCalendar from '@/components/BigCalendar';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import CardStyled from '@/components/Card';
import { activityFeedList } from '@common/mocks/challenges';
import RadioGroupButton from '@/components/RadioButton/RadioGroupButton';

const ExerciseAllForm = ({
  Tabtype,
  listData,
  graphData,
  graphRecordData,
  refresh,
  refreshMonth,
  defaultDate,
  pagenameListing,
  listReset,
}: any) => {
  const { addUpdateQuery } = useApiQueries();
  const { user } = useAuth();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const [collectDate, setCollectDate] = useState<any>(null);

  const activityTypeId =
    Tabtype === 'Running'
      ? 16
      : Tabtype === 'Cycling'
      ? 17
      : Tabtype === 'Swimming'
      ? 18
      : Tabtype === 'Walking' && 15;

  const initialValues = {
    timeFormat: timeFormate[0],
    activityUnit: stepsList[0],
    startTimeHr: '',
    startTimeMin: '',
    durationTimeHr: '',
    durationTimeMin: '',
    durationTimeSec: '',
    activityDistance: null,
    activityCalories: '',
    activityType: activityFeedList[0],
    collectionDate: null,
  };

  const handleSelect = (slotInfo: any) => {
    if (!slotInfo) return;

    const selectedDate = moment(slotInfo.start).format('YYYY-MM-DD');
    setCollectDate(selectedDate);
    refresh(selectedDate);
    refreshMonth(selectedDate);
  };

  const validationSchema = Yup.object({
    activityDistance: Yup.number()
      .required(t('Activity Distance Is Required'))
      .min(1, t('Activity Distance Should Be Greater Then Zero')),
  });

  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: validationSchema,
    onSubmit: async (values: any) => {
      if (defaultDate > moment().format('YYYY-MM-DD')) {
        errorToast(t('Please select date from this month'));
        return;
      }
      const startEndTime =
        values?.startTimeHr || values?.startTimeMin
          ? `${values?.startTimeHr}:${values?.startTimeMin}`
          : '';

      setLoading(true);
      try {
        const createActivityFeed: any = await addUpdateQuery(
          'tracker/activity-feeds/create',
          {
            startTime: startEndTime,
            // activityName: Tabtype,
            activityName: values?.activityType?.name,
            duration:
              moment
                .duration({
                  hours: values?.durationTimeHr,
                  minutes: values?.durationTimeMin,
                  seconds: values?.durationTimeSec,
                })
                .asSeconds() * 1000,
            userId: user?.id,
            timeFormat: values?.timeFormat?.id,
            calories: values?.activityCalories,
            distance: values?.activityDistance,
            unit: values?.activityUnit?.id,
            // activityTypeId: activityTypeId,
            activityTypeId: values?.activityType?.value,
            collectionDate: defaultDate,
            user_id: user?.id,
            org_id: user?.org_id,
          }
        );

        if (createActivityFeed?.data?.success === 1) {
          successToast(createActivityFeed?.data?.message);
          formik.resetForm();
          refresh(defaultDate);
          setCollectDate(NULL);
        }
      } catch (error) {
        return serverErrorToast(error);
      } finally {
        setLoading(false);
      }
    },
  });

  const handleChangeMonth = (date: Date) => {
    listReset && listReset();
    const fatchedDate = moment(date).format('YYYY-MM-DD');
    refresh(fatchedDate);
  };

  const handleCancel = () => {
    formik.resetForm();
    setCollectDate(null);
  };

  return (
    <Fragment>
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 5, lg: 4 }}>
          <CardStyled
            height='100%'
            IncardTitle={'Add New'}
            IncardTitleColor='var(--theme-color)'
            mb='0'
            backgroundColor='var(--module-card-back-color)'
            boxShadow='none'
          >
            <Stack
              component={'form'}
              onSubmit={formik.handleSubmit}
              noValidate
              gap={{ xs: 1.5, md: 2 }}
              mt={{ xs: 2, md: 2 }}
            >
              <Stack gap={1.5}>
                <RadioGroupButton
                  formik={formik}
                  lableWeight={500}
                  name='activityType'
                  checked={formik.values.activityType}
                  onClick={(value: string) => {
                    formik.setFieldValue('activityType', value);
                  }}
                  gridGap={8}
                  list={activityFeedList}
                />

                <InputLabel
                  id='startTimeHr'
                  sx={{
                    p: 0,
                    fontWeight: 500,
                    color: 'var(--card-text-color) !important',
                  }}
                >
                  {t('Start Time')}
                </InputLabel>
                <Grid container spacing={1.75}>
                  <Grid size={{ xs: 4 }}>
                    <Input
                      formik={formik}
                      name='startTimeHr'
                      type='number'
                      placeHolder='HH'
                      height={56}
                      maxLength={2}
                      maxValue={12}
                      minValue={1}
                    />
                  </Grid>
                  <Grid size={{ xs: 4 }}>
                    <Input
                      formik={formik}
                      name='startTimeMin'
                      type='number'
                      placeHolder='MM'
                      height={56}
                      maxLength={2}
                      maxValue={59}
                      minValue={0}
                    />
                  </Grid>
                  <Grid size={{ xs: 4 }}>
                    <SelectBox
                      mb='0'
                      formik={formik}
                      name='timeFormat'
                      list={timeFormate}
                      optionKey='value'
                      placeHolder='Select'
                      disableClearable={true}
                      size={14}
                      height={56}
                    />
                  </Grid>
                </Grid>
              </Stack>

              <Stack gap={1.5}>
                <InputLabel
                  id='startTimeHr'
                  sx={{
                    p: 0,
                    fontWeight: 500,
                    color: 'var(--card-text-color) !important',
                  }}
                >
                  {t('Duration')}
                </InputLabel>
                <Grid container spacing={1.75}>
                  <Grid size={{ xs: 4 }}>
                    <Input
                      formik={formik}
                      name='durationTimeHr'
                      type='number'
                      placeHolder='HH'
                      height={56}
                      maxValue={12}
                      minValue={1}
                    />
                  </Grid>
                  <Grid size={{ xs: 4 }}>
                    <Input
                      formik={formik}
                      name='durationTimeMin'
                      type='number'
                      placeHolder='MM'
                      height={56}
                      maxLength={2}
                      maxValue={59}
                      minValue={0}
                    />
                  </Grid>
                  <Grid size={{ xs: 4 }}>
                    <Input
                      formik={formik}
                      name='durationTimeSec'
                      type='number'
                      placeHolder='SS'
                      height={56}
                      maxLength={2}
                      maxValue={59}
                      minValue={0}
                    />
                  </Grid>
                </Grid>
              </Stack>

              <Stack gap={1.5}>
                <InputLabel
                  id='startTimeHr'
                  sx={{
                    p: 0,
                    fontWeight: 500,
                    color: 'var(--card-text-color) !important',
                  }}
                >
                  {t('Distance')}
                </InputLabel>
                <Grid container spacing={1.75}>
                  <Grid size={{ xs: 4 }}>
                    <Input
                      formik={formik}
                      name='activityDistance'
                      type='number'
                      placeHolder='00'
                      height={56}
                      minValue={0}
                    />
                  </Grid>
                  <Grid size={{ xs: 8 }}>
                    <SelectBox
                      mb='0'
                      formik={formik}
                      name='activityUnit'
                      list={stepsList}
                      optionKey='value'
                      placeHolder='Select'
                      disableClearable={true}
                      size={14}
                      height={56}
                    />
                  </Grid>
                </Grid>
              </Stack>

              <Stack gap={1.5}>
                <InputLabel
                  id='startTimeHr'
                  sx={{
                    p: 0,
                    fontWeight: 500,
                    color: 'var(--card-text-color) !important',
                  }}
                >
                  {t('Calories')}
                </InputLabel>

                <Input
                  formik={formik}
                  name='activityCalories'
                  placeHolder='Optional'
                  type='number'
                  height={56}
                />
              </Stack>

              <Box mt={1} sx={{ flexGrow: 1 }}>
                <Button
                  type={BUTTON_TYPE.SUBMIT}
                  loading={loading}
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Add Log'
                  formik={formik}
                  effect='progress'
                  width={57}
                  mr={10}
                />
                <Button
                  className='outline-primary'
                  onClick={handleCancel}
                  width={79}
                  text={'Clear'}
                />
              </Box>
            </Stack>
          </CardStyled>
        </Grid>
        <Grid size={{ xs: 12, md: 7, lg: 8 }}>
          <CardStyled
            height='100%'
            mb='0'
            p={'0'}
            pt={16}
            backgroundColor='var(--module-card-back-color)'
            boxShadow='none'
          >
            <BigCalendar
              defaultDate={defaultDate}
              calendarData={graphData}
              onNavigate={(date: Date) => handleChangeMonth(date)}
              onSelectSlot={(slotInfo) => handleSelect(slotInfo)}
            />
          </CardStyled>
        </Grid>
      </Grid>
    </Fragment>
  );
};

export default ExerciseAllForm;
