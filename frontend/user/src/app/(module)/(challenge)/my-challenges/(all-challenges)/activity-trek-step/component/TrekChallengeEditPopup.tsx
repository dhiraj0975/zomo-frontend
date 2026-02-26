// Libraries
import { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import moment from 'moment';
import _map from 'lodash/map';
import _find from 'lodash/find';

// Material-UI Components
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import Grid from '@mui/material/Grid';

// Common Components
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
import { getDateFormat } from '@common/helpers/date';

// Contexts
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';

// API
import { useApiQueries } from '@/api';

const TrekChallengeEditPopup = ({ data, onClose, refreshList }: any) => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const { t } = useTranslation();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const activityList = [
    { value: 16, name: 'Running' },
    { value: 18, name: 'Swimming' },
    { value: 17, name: 'Cycling' },
    { value: 15, name: 'Walking' },
  ];

  const getInitialValues = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        'tracker/activity-feeds/get-one',
        {
          acId: data?.acId,
          userId: user?.id,
          user_id: user?.id,
          org_id: user?.org_id,
        }
      );
      if (response?.data?.success === 1) {
        setLoading(false);
        formik.setValues({
          acId: data?.acId,
          activityType: _find(
            activityList,
            (list: any) => list?.value == data?.activityTypeId
          ),
          startTimeHr: response.data.data.s_hour,
          startTimeMin: response.data.data.s_minutes,
          durationTimeHr: response.data.data.d_hour,
          durationTimeMin: response.data.data.d_minutes,
          durationTimeSec: response.data.data.d_seconds,
          activityDistance: response.data.data.steps,
          activityCalories: response.data.data.calories,
          activityDate: getDateFormat(response.data.data.collectionDate),
          activityUnit: _find(
            stepsList,
            (list: any) => list?.id == response.data.data.activityTypeId
          ),
        });
        const timeFormat = _find(
          timeFormate,
          (list: any) => list?.id == response.data.data.timeFormat
        );
        formik.setFieldValue('timeFormat', timeFormat || NULL);
      } else {
        return serverErrorToast(response?.data?.message);
      }
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (data) {
      getInitialValues();
    }
  }, [data]);

  const formik = useFormik({
    initialValues: {
      activityType: activityList[0],
      activityName: activityList[0],
      activityDate: NULL,
      startTimeHr: '',
      startTimeMin: '',
      timeFormat: timeFormate[0],
      durationTimeHr: '',
      durationTimeMin: '',
      durationTimeSec: '',
      activityDistance: '',
      activityUnit: stepsList[0],
      activityCalories: '',
    },
    onSubmit: async (values: any) => {
      setLoading(true);
      try {
        const createActivityFeed: any = await addUpdateQuery(
          'tracker/activity-feeds/update',
          {
            startTime: `${values.startTimeHr}:${values.startTimeMin}`,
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
            activityTypeId: values.activityType?.value,
            acId: data?.acId,
            user_id: user?.id,
            org_id: user?.org_id,
          },
          'put'
        );
        if (createActivityFeed?.data?.success === 1) {
          onClose();
          successToast(createActivityFeed?.data?.message);
          formik.resetForm();
          refreshList();
        }
      } catch (error) {
        return serverErrorToast(error);
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div>
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container columns={{ xs: 4, sm: 8, md: 12 }}>
          <Grid size={{ xs: 12 }}>
            <RadioGroupButton
              formik={formik}
              lableWeight={500}
              name='activityType'
              checked={formik.values.activityType}
              onClick={(value: string) => {
                formik.setFieldValue('activityType', value);
              }}
              label='Choose Activity'
              gridGap={8}
              list={activityList}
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
                mt: 1,
                mb: 2,
              }}
            >
              {t('Start Time')}
            </InputLabel>
            <Grid container spacing={2}>
              <Grid size={{ xs: 4 }}>
                <Input
                  formik={formik}
                  name='startTimeHr'
                  type='number'
                  placeHolder='HH'
                  height={56}
                />
              </Grid>
              <Grid size={{ xs: 4 }}>
                <Input
                  formik={formik}
                  name='startTimeMin'
                  type='number'
                  placeHolder='MM'
                  height={56}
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
          </Grid>
          <Grid size={{ xs: 12 }}>
            <InputLabel
              id='startTimeHr'
              sx={{
                p: 0,
                fontSize: '16px',
                fontWeight: 500,
                color: 'var(--card-text-color) !important',
                mt: 2,
                mb: 2,
              }}
            >
              {t('Duration')}
            </InputLabel>
            <Grid container spacing={2}>
              <Grid size={{ xs: 4 }}>
                <Input
                  formik={formik}
                  name='durationTimeHr'
                  type='number'
                  placeHolder='HH'
                  height={56}
                />
              </Grid>
              <Grid size={{ xs: 4 }}>
                <Input
                  formik={formik}
                  name='durationTimeMin'
                  type='number'
                  placeHolder='MM'
                  height={56}
                />
              </Grid>
              <Grid size={{ xs: 4 }}>
                <Input
                  formik={formik}
                  name='durationTimeSec'
                  type='number'
                  placeHolder='ss'
                  height={56}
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
                mt: 2,
                mb: 2,
              }}
            >
              {t('Distance')}
            </InputLabel>
            <Grid container spacing={2}>
              <Grid size={{ xs: 4 }}>
                <Input
                  formik={formik}
                  name='activityDistance'
                  type='number'
                  placeHolder='00'
                  height={56}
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
          </Grid>
          <Grid size={{ xs: 12 }}>
            <InputLabel
              id='startTimeHr'
              sx={{
                p: 0,
                fontSize: '16px',
                fontWeight: 500,
                color: 'var(--card-text-color) !important',
                mt: 2,
                mb: 2,
              }}
            >
              {t('Calories')}
            </InputLabel>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Input
                  formik={formik}
                  name='activityCalories'
                  placeHolder='Optional'
                  type='number'
                  height={56}
                />
              </Grid>
            </Grid>
          </Grid>
        </Grid>
        <Box mt={4} sx={{ flexGrow: 1 }}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Update Log'
            effect='progress'
            width={57}
            mr={10}
          />
          <Button
            className='outline-primary'
            onClick={onClose}
            width={79}
            text={'Cancel'}
          />
        </Box>
      </Form>
    </div>
  );
};

export default TrekChallengeEditPopup;
