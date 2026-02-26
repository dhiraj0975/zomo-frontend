'use client';

// Libraries
import { useState } from 'react';

// Third-party Libraries
import _map from 'lodash/map';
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
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import { stepsList, timeFormate } from '@common/mocks/defaults';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { activityFeedList } from '@common/mocks/challenges';
import { getDateFormat, setDatePickerFormat } from '@common/helpers/date';

// Contexts
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';
import { dispatch } from '@/redux/store';
import { fetchMyChallengeList } from '@/redux/slices/userSlices/myChallengeSlice';
import useMediaQuery from '@mui/material/useMediaQuery';

const MileChallengeLogForm = ({ refreshList, data }: any) => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const s_walking = data?.sc?.s_walking === 1;
  const s_running = data?.sc?.s_running === 1;
  const s_cycling = data?.sc?.s_cycling === 1;
  const s_swimming = data?.sc?.s_swimming === 1;
  const sctivityLists = _map(activityFeedList, (item: any) => {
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
  const isLaptop = useMediaQuery(SCREEN_SOLUTION.LAPTOP);
  const fieldDisable = data?.challengeDetails?.challengeStatus !== 1;

  const initialValues = {
    timeFormat: timeFormate[0],
    activityUnit: stepsList[0],
    activityType:
      activityFeedList[
        sctivityLists.findIndex((item: any) => item?.disabled === false)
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
    <div>
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container spacing={2}>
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
              list={sctivityLists}
              disabled={fieldDisable}
            />
          </Grid>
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
              sx={{
                ...(isLaptop && {
                  '& .MuiAutocomplete-endAdornment': {
                    right: '0px !important',
                  },
                }),
              }}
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
    </div>
  );
};

export default MileChallengeLogForm;
