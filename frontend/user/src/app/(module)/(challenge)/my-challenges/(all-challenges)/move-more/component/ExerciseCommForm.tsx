'use client';

// Libraries
import { Fragment, useState } from 'react';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import moment from 'moment';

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
import { getDateFormat, setDatePickerFormat } from '@common/helpers/date';
import { useApiQueries } from '@/api';
import { activityFeedList } from '@common/mocks/challenges';

// Contexts
import { useTranslation } from '@/contexts/LangContext';
import useAuth from '@/contexts/useAuth';
import { dispatch } from '@/redux/store';
import { fetchMyChallengeList } from '@/redux/slices/userSlices/myChallengeSlice';
import _map from 'lodash/map';

const ExerciseCommForm = ({ refreshList, data }: any) => {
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
  const { user } = useAuth();
  const { t } = useTranslation();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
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
      .required(t('Activity distance is required'))
      .min(1, t('Activity distance should be greater then zero')),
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

  const handleClear = () => {
    formik.resetForm();
    formik.setFieldValue('activityType', sctivityLists[0]);
    formik.setFieldValue('activityUnit', stepsList[0]);
    formik.setFieldValue('timeFormat', timeFormate[0]);
    // onClose();
  };
  return (
    <Fragment>
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12 }}>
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
              list={sctivityLists}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <TextFieldStyled
              formik={formik}
              disabled={fieldDisable}
              name='activityDate'
              label='Date'
              disableFuture
              type='date'
              height={56}
              minDate={setDatePickerFormat(data?.challengeDetails?.sdate)}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <InputLabel
              id='startTimeHr'
              sx={{
                p: 0,
                fontWeight: 500,
                color: 'var(--card-text-color) !important',
                mt: 1,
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

          <Grid size={{ xs: 12 }}>
            <InputLabel
              id='startTimeHr'
              sx={{
                p: 0,
                fontWeight: 500,
                color: 'var(--card-text-color) !important',
                mt: 1,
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

          <Grid size={{ xs: 12 }}>
            <InputLabel
              id='startTimeHr'
              sx={{
                p: 0,
                fontWeight: 500,
                color: 'var(--card-text-color) !important',
                mt: 1,
              }}
            >
              {t('Distance')}
            </InputLabel>
          </Grid>
          <Grid container spacing={2} size={{ xs: 12 }}>
            <Grid size={{ xs: 4 }}>
              <Input
                formik={formik}
                disabled={fieldDisable}
                name='activityDistance'
                type='number'
                placeHolder='00'
                minValue={0}
                height={56}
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
          <Grid size={{ xs: 12 }}>
            <InputLabel
              id='startTimeHr'
              sx={{
                p: 0,
                fontWeight: 500,
                color: 'var(--card-text-color) !important',
                mt: 1,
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
        <Box mt={3} sx={{ flexGrow: 1 }}>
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
            // onClick={onClose} // zomo 978
            onClick={handleClear}
            width={79}
            text='Clear'
            disabled={fieldDisable}
          />
        </Box>
      </Form>
    </Fragment>
  );
};

export default ExerciseCommForm;
