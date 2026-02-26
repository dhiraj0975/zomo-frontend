'use client';

// Libraries
import { useState } from 'react';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import moment from 'moment';
import _map from 'lodash/map';

// Material-UI Components
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import Grid from '@mui/material/Grid';

// Common Components
import TextFieldStyled from '@/components/DatePicker';
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input/index';
import Button from '@/components/Button';
import RadioGroupButton from '@/components/RadioButton/RadioGroupButton';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
} from '@common/constants/defaults';
import { stepsList, timeFormate } from '@common/mocks/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';

// Contexts
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';

// API
import { useApiQueries } from '@/api';
import Stack from '@mui/material/Stack';
import { activityFeedList } from '@common/mocks/challenges';
import { getDateFormat, setDatePickerFormat } from '@common/helpers/date';
import { dispatch } from '@/redux/store';
import { fetchMyChallengeList } from '@/redux/slices/userSlices/myChallengeSlice';

const activityList = [
  { value: 16, name: 'Running' },
  { value: 18, name: 'Swimming' },
  { value: 17, name: 'Cycling' },
  { value: 15, name: 'Walking' },
];
const TrekChallengeLogForm = ({ refreshList, data }: any) => {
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

  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();
  const { user } = useAuth();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const fieldDisable = data?.challengeDetails?.challengeStatus !== 1;

  const initialValues = {
    activityType:
      activityFeedList[
        activityLists.findIndex((item: any) => item?.disabled === false)
      ],
    activityName: activityList[0],
    activityDate: moment(),
    startTimeHr: '',
    startTimeMin: '',
    timeFormat: timeFormate[0],
    durationTimeHr: '',
    durationTimeMin: '',
    durationTimeSec: '',
    activityDistance: NULL,
    activityUnit: stepsList[0],
    activityCalories: '',
  };

  const validationSchema = Yup.object({
    activityDistance: Yup.number()
      .required(t('Activity Distance Is Required'))
      .min(1, t('Activity Distance Should Be Greater Then Zero')),
  });

  const formik: any = useFormik({
    initialValues: initialValues,
    validationSchema: validationSchema,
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
              getDateFormat(values?.activityDate, 'YYYY-MM-DD') ||
              moment().format('YYYY-MM-DD') +
                ' ' +
                moment().format('HH:mm:ss') ||
              NULL,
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
          errorToast(t('Something went wrong'));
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
  return (
    <Stack component={'form'} gap={2} onSubmit={formik.handleSubmit} noValidate>
      <RadioGroupButton
        formik={formik}
        disabled={fieldDisable}
        lableWeight={500}
        name='activityType'
        checked={formik.values?.activityType}
        onClick={(value: string) => {
          formik.setFieldValue('activityType', value);
        }}
        gridGap={8}
        list={activityLists}
        fontSize={'0.875rem'}
      />
      <TextFieldStyled
        formik={formik}
        disabled={fieldDisable}
        name='activityDate'
        label='Date'
        type='date'
        disableFuture
        height={56}
        minDate={setDatePickerFormat(data?.challengeDetails?.sdate)}
        disableClearable={true}
      />
      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          <InputLabel
            id='startTimeHr'
            sx={{
              p: 0,
              fontSize: '16px',
              fontWeight: 500,
              color: 'var(--card-text-color) !important',
            }}
          >
            {t('Start Time')}
          </InputLabel>
        </Grid>

        <Grid size={{ xs: 4 }}>
          <Input
            formik={formik}
            disabled={fieldDisable}
            name='startTimeHr'
            type='number'
            placeHolder='HH'
            height={56}
            maxLength={2}
            maxValue={12}
            minValue={0}
          />
        </Grid>
        <Grid size={{ xs: 4 }}>
          <Input
            formik={formik}
            disabled={fieldDisable}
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
            disabled={fieldDisable}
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
      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          <InputLabel
            id='startTimeHr'
            sx={{
              p: 0,
              fontSize: '16px',
              fontWeight: 500,
              color: 'var(--card-text-color) !important',
            }}
          >
            {t('Duration')}
          </InputLabel>
        </Grid>

        <Grid size={{ xs: 4 }}>
          <Input
            formik={formik}
            disabled={fieldDisable}
            name='durationTimeHr'
            type='number'
            placeHolder='HH'
            height={56}
            maxValue={12}
            minValue={0}
          />
        </Grid>
        <Grid size={{ xs: 4 }}>
          <Input
            formik={formik}
            disabled={fieldDisable}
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
            disabled={fieldDisable}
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
      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          <InputLabel
            id='startTimeHr'
            sx={{
              p: 0,
              fontSize: '16px',
              fontWeight: 500,
              color: 'var(--card-text-color) !important',
            }}
          >
            {t('Distance')}
          </InputLabel>
        </Grid>

        <Grid size={{ xs: 4 }}>
          <Input
            formik={formik}
            disabled={fieldDisable}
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
            disabled={fieldDisable}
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
      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          <InputLabel
            id='startTimeHr'
            sx={{
              p: 0,
              fontSize: '16px',
              fontWeight: 500,
              color: 'var(--card-text-color) !important',
            }}
          >
            {t('Calories')}
          </InputLabel>
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Input
            formik={formik}
            disabled={fieldDisable}
            name='activityCalories'
            placeHolder='Optional'
            type='number'
            height={56}
          />
        </Grid>
      </Grid>

      <Box mt={1} sx={{ flexGrow: 1 }}>
        <Button
          type={BUTTON_TYPE.SUBMIT}
          loading={loading}
          variant={BUTTON_VARIANT_TYPE.CONTAINED}
          text='Add Log'
          effect='progress'
          width={57}
          mr={10}
          formik={formik}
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
    </Stack>
  );
};

export default TrekChallengeLogForm;
