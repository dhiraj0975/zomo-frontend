// Libraries
import { Fragment, useEffect, useState } from 'react';

// Third-party Libraries
import { useFormik } from 'formik';
import moment from 'moment';
import _map from 'lodash/map';
import _find from 'lodash/find';

// Material-UI Components
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import InputLabel from '@mui/material/InputLabel';

// Common Components
import Button from '@/components/Button';
import Input from '@/components/Input/index';
import RadioGroupButton from '@/components/RadioButton/RadioGroupButton';
import SelectBox from '@/components/SelectBox';

// Styles
import { Form } from '@/styles/common';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
} from '@common/constants/defaults';
import { stepsList, timeFormate } from '@common/mocks/defaults';
import { useApiQueries } from '@/api';
import { getDateFormat } from '@common/helpers/date';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import * as Yup from 'yup';

// Contexts
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';
import { activityFeedList } from '@common/mocks/challenges';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';

const MoveMoreEditPopup = ({ data, onClose, refreshList, mainData }: any) => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const { t } = useTranslation();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [getOneLoading, setGetOneLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const s_walking = mainData?.sc?.s_walking === 1;
  const s_running = mainData?.sc?.s_running === 1;
  const s_cycling = mainData?.sc?.s_cycling === 1;
  const s_swimming = mainData?.sc?.s_swimming === 1;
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

  const getInitialValues = async () => {
    setGetOneLoading(true);
    try {
      const Contentresponse: any = await getOneQuery(
        'tracker/activity-feeds/get-one',
        {
          acId: data?.acId,
          userId: user?.id,
          user_id: user?.id,
          org_id: user?.org_id,
        }
      );
      if (Contentresponse?.data?.success === 1) {
        setGetOneLoading(false);
        formik.setValues({
          acId: data?.acId,
          activityType: _find(
            activityFeedList,
            (list: any) => list?.value == data?.activityTypeId
          ),
          startTimeHr: Contentresponse?.data?.data?.s_hour,
          startTimeMin: Contentresponse?.data?.data?.s_minutes,
          durationTimeHr: Contentresponse?.data?.data?.d_hour,
          durationTimeMin: Contentresponse?.data?.data?.d_minutes,
          durationTimeSec: Contentresponse?.data?.data?.d_seconds,
          activityDistance: Contentresponse?.data?.data?.steps,
          activityCalories: Contentresponse?.data?.data?.calories,
          activityDate: getDateFormat(
            Contentresponse?.data?.data?.collectionDate
          ),
          activityUnit: stepsList[0],
        });
        const timeFormat = _find(
          timeFormate,
          (list: any) => list?.id == Contentresponse?.data?.data?.timeFormat
        );
        formik.setFieldValue('timeFormat', timeFormat || NULL);
      } else {
        setGetOneLoading(false);
        return serverErrorToast(Contentresponse?.data?.message);
      }
    } catch (error) {
      setGetOneLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (data) {
      getInitialValues();
    }
  }, [data]);
  const validationSchema = Yup.object({
    activityDistance: Yup.number()
      .required(t('Activity distance is required'))
      .min(1, t('Activity distance should be greater then zero')),
  });

  const formik = useFormik({
    initialValues: {
      activityType:
        activityFeedList[
          sctivityLists.findIndex((item: any) => item?.disabled === false)
        ],
      activityName: activityFeedList[0],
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
    validationSchema: validationSchema,
    onSubmit: async (values: any) => {
      setLoading(true);
      try {
        const createActivityFeed: any = await addUpdateQuery(
          'tracker/activity-feeds/update',
          {
            startTime: `${values?.startTimeHr}:${values?.startTimeMin}`,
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
            acId: data?.acId,
            user_id: user?.id,
            org_id: user?.org_id,
          },
          'put'
        );
        if (createActivityFeed?.data?.success === 1) {
          onClose();
          successToast('Activity Log Successfully');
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

  const handleClear = () => {
    formik.resetForm();
    formik.setFieldValue('activityType', sctivityLists[0]);
    formik.setFieldValue('activityUnit', stepsList[0]);
    formik.setFieldValue('timeFormat', timeFormate[0]);
    // onClose();
  };

  return (
    <Form onSubmit={formik.handleSubmit} noValidate>
      {getOneLoading ? (
        <Stack gap={2}>
          <Skeleton variant='rounded' height={'62px'} width={'100%'} />
          {_map([1, 2, 3], (_, index) => (
            <Fragment key={index}>
              <Skeleton variant='rounded' height={'20px'} width={'50%'} />
              <Stack direction={{ xs: 'column', md: 'row' }} gap={2}>
                <Skeleton variant='rounded' height={'56px'} width={'100%'} />
                <Skeleton variant='rounded' height={'56px'} width={'100%'} />
                <Skeleton variant='rounded' height={'56px'} width={'100%'} />
              </Stack>
            </Fragment>
          ))}
          <Skeleton variant='rounded' height={'20px'} width={'50%'} />
          <Skeleton variant='rounded' height={'56px'} width={'100%'} />
        </Stack>
      ) : (
        <Grid container columns={{ xs: 4, sm: 8, md: 12 }}>
          <Grid size={{ xs: 12 }}>
            <RadioGroupButton
              formik={formik}
              lableWeight={500}
              name='activityType'
              checked={formik.values?.activityType}
              onClick={(value: string) => {
                formik.setFieldValue('activityType', value);
              }}
              label='Choose Activity'
              gridGap={8}
              list={sctivityLists}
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
      )}
      <Box mt={4} sx={{ flexGrow: 1 }}>
        <Button
          type={BUTTON_TYPE.SUBMIT}
          loading={loading || getOneLoading}
          variant={BUTTON_VARIANT_TYPE.CONTAINED}
          text='Update Log'
          width={'130px'}
          mr={10}
        />
        <Button
          className='outline-primary'
          // onClick={onClose} // zomo 978
          onClick={handleClear}
          width={79}
          text={'Cancel'}
        />
      </Box>
    </Form>
  );
};

export default MoveMoreEditPopup;
