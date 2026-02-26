'use client';

import React, { Fragment, useState } from 'react';
import TextFieldStyled from '@/components/DatePicker';
import Input from '@/components/Input/index';
import Button from '@/components/Button';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
} from '@common/constants/defaults';
import { useFormik } from 'formik';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useTranslation } from '@/contexts/LangContext';
import { Form } from '@/styles/common';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import InputLabel from '@mui/material/InputLabel';
import { useApiQueries } from '@/api';
import moment from 'moment';
import useAuth from '@/contexts/useAuth';
import _find from 'lodash/find';
import * as Yup from 'yup';
import _get from 'lodash/get';
import _has from 'lodash/has';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import _filter from 'lodash/filter';
import { getDateFormat, setDatePickerFormat } from '@common/helpers/date';
import { activityFeedList } from '@common/mocks/challenges';
import { stepsList, timeFormate } from '@common/mocks/defaults';
import { dispatch } from '@/redux/store';
import { fetchMyChallengeList } from '@/redux/slices/userSlices/myChallengeSlice';
import SelectBox from '@/components/SelectBox';
import RadioGroupButton from '@/components/RadioButton/RadioGroupButton';

const FootballChallengeLogForm = ({ data, refreshList }: any) => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const s_walking = data?.sc?.s_walking === 1;
  const s_running = data?.sc?.s_running === 1;
  const s_cycling = data?.sc?.s_cycling === 1;
  const s_swimming = data?.sc?.s_swimming === 1;
  const activityLists = _map(activityFeedList, (item: any) => {
    let isDisabled = false;
    switch (item?.value) {
      case 15: // Walking
        isDisabled = !s_walking;
        break;
      case 16: // Running
        isDisabled = !s_running;
        break;
      case 18: // Swimming
        isDisabled = !s_swimming;
        break;
      case 17: // Cycling
        isDisabled = !s_cycling;
        break;
      default:
        break;
    }
    return {
      ...item,
      disabled: isDisabled,
    };
  });

  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const { t } = useTranslation();
  const fieldDisable = data?.challengeDetails?.challengeStatus !== 1;
  const ucurrentdate_more = moment(
    _get(data, 'challengeDetails.ucurrentdate')
  ).format('YYYY-MM-DD');
  const currentUserDetail = _get(data, 'data.currentUserDetail', {});
  const todaydayssteps = _has(currentUserDetail, ucurrentdate_more)
    ? currentUserDetail[ucurrentdate_more]
    : 0;

  const initialValues = {
    timeFormat: timeFormate[0],
    activityUnit: stepsList[0],
    activityType:
      activityFeedList[
        activityLists?.findIndex((item: any) => item?.disabled === false)
      ],
    activityDate: moment(),
    startTimeHr: '',
    startTimeMin: '',
    durationTimeHr: '',
    durationTimeMin: '',
    durationTimeSec: '',
    activityDistance: NULL,
    activityCalories: '',
  };
  const formik = useFormik({
    initialValues,
    validationSchema: Yup.object().shape({
      activityDistance: Yup.number()
        .required('Activity Distance Is Required')
        .min(1, 'Activity Distance Should Be Greater Then Zero'),
    }),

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
            activityTypeId: values?.activityType?.value,
            collectionDate:
              getDateFormat(values?.activityDate, 'YYYY-MM-DD') +
                ' ' +
                moment().format('HH:mm:ss') || NULL,
            user_id: user?.id,
            org_id: user?.org_id,
          }
        );

        if (createActivityFeed?.data?.success === 1) {
          successToast(createActivityFeed?.data?.message);
          formik.resetForm();
          refreshList();
          dispatch(
            fetchMyChallengeList(getListQuery, {
              user_id: user?.id,
              org_id: user?.org_id,
              challenge_id: data?.challengeDetails?.challenge_id,
            })
          );
        } else {
          errorToast('Something went wrong');
        }
      } catch (error) {
        return serverErrorToast(error);
      } finally {
        setLoading(false);
      }
    },
  });

  const handleCancel = () => {
    formik.resetForm();
    setLoading(false);
  };

  const currentWeek = _find(
    data?.data?.stepweeks,
    (week: { current_week: boolean }) => week?.current_week === true
  );

  return (
    <Fragment>
      <Stack direction='row' mb={3}>
        <Stack pt={2} pb={2} alignItems='left' justifyContent='center'>
          <Typography variant='body2' fontWeight={600}>
            {t('Today')}
          </Typography>
          <Typography
            variant='h2'
            fontWeight={500}
            mt={1}
            color='var(--theme-color)'
          >
            {todaydayssteps?.toLocaleString() || 0} {t('Steps')}
          </Typography>
        </Stack>
        <Divider
          orientation='vertical'
          flexItem
          sx={{
            borderColor: 'var(--body-text-color)',
            margin: '0 24px',
          }}
        />

        <Stack alignItems='left' justifyContent='center'>
          <Typography variant='body1' fontWeight={600}>
            {t(`Goal of steps per day`)}{' '}
            <Typography
              component={'span'}
              variant='body1'
              fontWeight={600}
              color='var(--theme-color)'
            >
              {data?.sc?.numberofsteps?.toLocaleString() ||
                (currentWeek
                  ? currentWeek?.week_steps?.toLocaleString()
                  : '') ||
                data?.sc?.dailymaxstepscnt?.toLocaleString() ||
                ''}
            </Typography>
          </Typography>
          <Typography
            fontSize={'1.5rem'}
            fontWeight={500}
            mt={1}
            color='var(--theme-color)'
          >
            {currentWeek ? `${t('Week')} ${currentWeek?.week_no}` : t('Week')}
          </Typography>
        </Stack>
      </Stack>
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container spacing={2}>
          {!_isEmpty(_filter(activityLists, (item) => !item?.disabled)) && (
            <Grid size={{ xs: 12 }}>
              <RadioGroupButton
                formik={formik}
                lableWeight={500}
                name='activityType'
                checked={formik?.values?.activityType}
                onClick={(value: string) => {
                  formik.setFieldValue('activityType', value);
                }}
                gridGap={7}
                list={activityLists}
                disabled={fieldDisable}
              />
            </Grid>
          )}

          <Grid size={{ xs: 12 }}>
            <TextFieldStyled
              formik={formik}
              name='activityDate'
              label='Date'
              type='date'
              disableClearable
              disableFuture
              minDate={setDatePickerFormat(data?.challengeDetails?.sdate)}
              disabled={fieldDisable}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <InputLabel
              id='startTimeHr'
              sx={{
                fontWeight: 500,
                color: 'var(--body-text-color) !important',
                textTransform: 'capitalize',
              }}
            >
              {t('Start time')}
            </InputLabel>
          </Grid>

          <Grid size={{ xs: 4 }}>
            <Input
              formik={formik}
              name='startTimeHr'
              type='number'
              placeHolder='HH'
              maxLength={2}
              maxValue={12}
              minValue={0}
              disabled={fieldDisable}
            />
          </Grid>
          <Grid size={{ xs: 4 }}>
            <Input
              formik={formik}
              name='startTimeMin'
              type='number'
              placeHolder='MM'
              maxLength={2}
              maxValue={59}
              minValue={0}
              disabled={fieldDisable}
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
              disabled={fieldDisable}
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <InputLabel
              id='startTimeHr'
              sx={{
                fontWeight: 500,
                color: 'var(--body-text-color) !important',
              }}
            >
              {t('Duration')}
            </InputLabel>
          </Grid>

          <Grid size={{ xs: 4 }}>
            <Input
              formik={formik}
              name='durationTimeHr'
              type='number'
              placeHolder='HH'
              maxValue={12}
              minValue={0}
              disabled={fieldDisable}
            />
          </Grid>
          <Grid size={{ xs: 4 }}>
            <Input
              formik={formik}
              name='durationTimeMin'
              type='number'
              placeHolder='MM'
              maxLength={2}
              maxValue={59}
              minValue={0}
              disabled={fieldDisable}
            />
          </Grid>
          <Grid size={{ xs: 4 }}>
            <Input
              formik={formik}
              name='durationTimeSec'
              type='number'
              placeHolder='SS'
              maxLength={2}
              maxValue={59}
              minValue={0}
              disabled={fieldDisable}
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <InputLabel
              id='startTimeHr'
              sx={{
                fontWeight: 500,
                color: 'var(--body-text-color) !important',
              }}
            >
              {t('Distance')}
            </InputLabel>
          </Grid>

          <Grid size={{ xs: 4 }}>
            <Input
              formik={formik}
              name='activityDistance'
              type='number'
              placeHolder='00'
              // required={true}
              minValue={0}
              disabled={fieldDisable}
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
              disabled={fieldDisable}
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <InputLabel
              id='startTimeHr'
              sx={{
                fontWeight: 500,
                color: 'var(--body-text-color) !important',
              }}
            >
              {t('Calories')}
            </InputLabel>
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Input
              formik={formik}
              name='activityCalories'
              placeHolder='Optional'
              type='number'
              disabled={fieldDisable}
            />
          </Grid>
        </Grid>
        <Box
          mt={2}
          sx={{ flexGrow: 1 }}
          display='flex'
          alignItems='center'
          gap={1}
        >
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Add Log'
            formik={formik}
            effect='progress'
            width={57}
            disabled={fieldDisable}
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

export default FootballChallengeLogForm;
