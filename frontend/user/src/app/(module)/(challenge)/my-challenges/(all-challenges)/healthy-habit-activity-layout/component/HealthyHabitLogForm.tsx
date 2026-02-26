'use client';

// Libraries
import React, { Fragment, useState } from 'react';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import moment from 'moment';

// Material-UI Components
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import InputLabel from '@mui/material/InputLabel';

// Common Components
import Button from '@/components/Button';
import Input from '@/components/Input/index';
import RadioGroupButton from '@/components/RadioButton/RadioGroupButton';
import SelectBox from '@/components/SelectBox';
import TextFieldStyled from '@/components/DatePicker';

// Styles
import { Form } from '@/styles/common';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
} from '@common/constants/defaults';
import { stepsList, timeFormate } from '@common/mocks/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';

// Contexts
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';
import { setDatePickerFormat } from '@common/helpers/date';
import { activityFeedList } from '@common/mocks/challenges';

const HealthyHabitLogForm = ({ refreshList, data }: any) => {
  const { addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const { user } = useAuth();
  const fieldDisable = data?.challengeDetails?.challengeStatus !== 1;
  const initialValues = {
    timeFormat: timeFormate[0],
    activityUnit: stepsList[0],
    activityType: activityFeedList[0],
    activityDate: moment(),
    startTimeHr: '',
    startTimeMin: '',
    durationTimeHr: '',
    durationTimeMin: '',
    durationTimeSec: '',
    activityDistance: NULL,
    activityCalories: '',
  };
  const validationSchema = Yup.object({
    activityDistance: Yup.number()
      .required(t('Activity Distance Is Required'))
      .min(1, t('Activity Distance Should Be Greater Then Zero')),
  });

  const formik: any = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values: any) => {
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
            activityName: values.activityType?.name,
            duration:
              moment
                .duration({
                  hours: values.durationTimeHr,
                  minutes: values.durationTimeMin,
                  seconds: values.durationTimeSec,
                })
                .asSeconds() * 1000,
            userId: user?.id,
            timeFormat: values.timeFormat?.id,
            calories: values.activityCalories,
            distance: values.activityDistance,
            unit: values.activityUnit?.id,
            collectionDate: values.activityDate,
            user_id: user?.id,
            org_id: user?.org_id,
          }
        );

        if (createActivityFeed?.data?.success === 1) {
          successToast(createActivityFeed?.data?.message);
          refreshList();
          formik.resetForm();
          setLoading(false);
        } else {
          setLoading(false);
          errorToast(createActivityFeed?.data?.message);
        }
      } catch (error) {
        setLoading(false);
        return serverErrorToast(error);
      }
    },
  });
  const handleCancel = () => {
    formik.resetForm();
  };
  return (
    <Fragment>
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container columns={{ xs: 4, sm: 8, md: 12 }} spacing={2} mt={0}>
          <Grid size={{ xs: 12 }}>
            <RadioGroupButton
              formik={formik}
              disabled={fieldDisable}
              lableWeight={500}
              name='activityType'
              checked={formik.values.activityType}
              onClick={(value: string) => {
                formik.setFieldValue('activityType', value);
              }}
              gridGap={8}
              list={activityFeedList}
              fontSize={'0.875rem'}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <TextFieldStyled
              formik={formik}
              disabled={fieldDisable}
              name='activityDate'
              label='Date'
              type='date'
              disableFuture
              // height={56}
              minDate={setDatePickerFormat(data?.challengeDetails?.sdate)} // bug id 264
              disableClearable
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <InputLabel
              id='startTimeHr'
              sx={{
                p: 0,
                fontSize: '16px',
                fontWeight: 500,
                color: 'var(--card-text-color) !important',
                mb: 2,
              }}
            >
              {t('Start Time')}
            </InputLabel>
            <Grid container spacing={2}>
              <Grid size={{ xs: 4 }}>
                <Input
                  formik={formik}
                  disabled={fieldDisable}
                  name='startTimeHr'
                  type='number'
                  placeHolder='HH'
                  // height={56}
                  maxLength={2}
                  maxValue={12}
                  minValue={1}
                />
              </Grid>
              <Grid size={{ xs: 4 }}>
                <Input
                  formik={formik}
                  disabled={fieldDisable}
                  name='startTimeMin'
                  type='number'
                  placeHolder='MM'
                  // height={56}
                  maxLength={2}
                  maxValue={59}
                  minValue={0}
                />
              </Grid>
              <Grid size={{ xs: 4 }}>
                <SelectBox
                  mb='0'
                  formik={formik}
                  disabled={fieldDisable}
                  name='timeFormat'
                  list={timeFormate}
                  optionKey='value'
                  placeHolder='Select'
                  disableClearable={true}
                  size={14}
                  // height={56}
                />
              </Grid>
            </Grid>
          </Grid>
          <Grid size={{ xs: 12 }}>
            <InputLabel
              id='startTimeHr'
              sx={{
                p: 0,
                fontSize: '16px',
                fontWeight: 500,
                color: 'var(--card-text-color) !important',
                mb: 2,
              }}
            >
              {t('Duration')}
            </InputLabel>
            <Grid container spacing={2}>
              <Grid size={{ xs: 4 }}>
                <Input
                  formik={formik}
                  disabled={fieldDisable}
                  name='durationTimeHr'
                  type='number'
                  placeHolder='HH'
                  // height={56}
                  maxValue={12}
                  minValue={1}
                />
              </Grid>
              <Grid size={{ xs: 4 }}>
                <Input
                  formik={formik}
                  disabled={fieldDisable}
                  name='durationTimeMin'
                  type='number'
                  placeHolder='MM'
                  // height={56}
                  maxLength={2}
                  maxValue={59}
                  minValue={0}
                />
              </Grid>
              <Grid size={{ xs: 4 }}>
                <Input
                  formik={formik}
                  disabled={fieldDisable}
                  name='durationTimeSec'
                  type='number'
                  placeHolder='SS'
                  // height={56}
                  maxLength={2}
                  maxValue={59}
                  minValue={0}
                />
              </Grid>
            </Grid>
          </Grid>
          <Grid size={{ xs: 12 }}>
            <InputLabel
              id='startTimeHr'
              sx={{
                p: 0,
                fontSize: '16px',
                fontWeight: 500,
                color: 'var(--card-text-color) !important',
                mb: 2,
              }}
            >
              {t('Distance')}
            </InputLabel>
            <Grid container spacing={2}>
              <Grid size={{ xs: 4 }}>
                <Input
                  formik={formik}
                  disabled={fieldDisable}
                  name='activityDistance'
                  type='number'
                  placeHolder='00'
                  required={true}
                  // height={56}
                />
              </Grid>
              <Grid size={{ xs: 8 }}>
                <SelectBox
                  mb='0'
                  formik={formik}
                  disabled={fieldDisable}
                  name='activityUnit'
                  list={stepsList}
                  optionKey='value'
                  placeHolder='Select'
                  disableClearable={true}
                  size={14}
                  // height={56}
                />
              </Grid>
            </Grid>
          </Grid>
          <Grid size={{ xs: 12 }}>
            <InputLabel
              id='startTimeHr'
              sx={{
                p: 0,
                fontSize: '16px',
                fontWeight: 500,
                color: 'var(--card-text-color) !important',
                mb: 2,
              }}
            >
              {t('Calories')}
            </InputLabel>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Input
                  formik={formik}
                  disabled={fieldDisable}
                  name='activityCalories'
                  placeHolder='Optional'
                  type='number'
                  // height={56}
                />
              </Grid>
            </Grid>
          </Grid>
        </Grid>
        <Box mt={2} sx={{ flexGrow: 1 }}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Add Log'
            formik={formik}
            disabled={fieldDisable}
            effect='progress'
            width={57}
            mr={10}
          />
          <Button
            className='outline-primary'
            onClick={handleCancel}
            width={79}
            text={'Clear'}
            disabled={fieldDisable}
          />
        </Box>
      </Form>
    </Fragment>
  );
};

export default HealthyHabitLogForm;
