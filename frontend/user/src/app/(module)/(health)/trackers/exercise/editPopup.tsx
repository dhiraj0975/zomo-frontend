import React, { Fragment, useEffect, useState } from 'react';
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input/index';
import Button from '@/components/Button';
import { useFormik } from 'formik';
import _map from 'lodash/map';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  DATE_FORMATE,
  NULL,
} from '@common/constants/defaults';
import { stepsList, timeFormate } from '@common/mocks/defaults';
import Stack from '@mui/material/Stack';
import Skeleton from '@mui/material/Skeleton';
import InputLabel from '@mui/material/InputLabel';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { Form } from '@/styles/common';
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';
import { useApiQueries } from '@/api';
import moment from 'moment';
import _find from 'lodash/find';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import RadioGroupButton from '@/components/RadioButton/RadioGroupButton';
import { activityFeedList } from '@common/mocks/challenges';
import * as Yup from 'yup';
import { getDateFormat } from '@common/helpers/date';

const ExercideEditPopup = ({
  mainData,
  data,
  onClose,
  refreshList,
  isMileChallenge,
  isDisplayAllActivity = false,
}: any) => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const { t } = useTranslation();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const [getOneLoading, setGetOneLoading] = useState(false);

  const s_walking = mainData?.sc?.s_walking === 1;
  const s_running = mainData?.sc?.s_running === 1;
  const s_swimming = mainData?.sc?.s_swimming === 1;
  const s_cycling = mainData?.sc?.s_cycling === 1;
  const sctivityLists = _map(activityFeedList, (item: any) => {
    let isDisabled = false;

    if (!isDisplayAllActivity) {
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
    }

    return {
      ...item,
      disabled: isDisabled,
    };
  });

  const initialData = {
    startTimeHr: '',
    startTimeMin: '',
    timeFormat: NULL,
    durationTimeHr: '',
    durationTimeMin: '',
    durationTimeSec: '',
    activityDistance: '',
    activityUnit: stepsList[0],
    activityCalories: '',
    activityType:
      activityFeedList[
        sctivityLists.findIndex((item: any) => item?.disabled === false)
      ],
  };
  const activityTypeId =
    data?.activityName === 'Running'
      ? 16
      : data?.activityName === 'Cycling'
      ? 17
      : data?.activityName === 'Swimming'
      ? 18
      : data?.activityName === 'Walking' && 15;

  const getInitialValues = async () => {
    try {
      setGetOneLoading(true);
      // linear issue no 376 set fasle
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
          startTimeHr: Contentresponse?.data?.data?.s_hour,
          startTimeMin: Contentresponse?.data?.data?.s_minutes,
          durationTimeHr: Contentresponse?.data?.data?.d_hour,
          durationTimeMin: Contentresponse?.data?.data?.d_minutes,
          durationTimeSec: Contentresponse?.data?.data?.d_seconds,
          activityDistance: isMileChallenge
            ? Contentresponse?.data?.data?.distance
            : Contentresponse?.data?.data?.steps,
          activityCalories: Contentresponse?.data?.data?.calories,
          activityType: _find(
            activityFeedList,
            (list: any) =>
              list?.name === Contentresponse?.data?.data?.activityName
          ),
          activityUnit: stepsList[0],
        });

        const timeFormat = _find(
          timeFormate,
          (list: any) => list?.id == Contentresponse?.data?.data?.timeFormat
        );
        formik.setFieldValue('timeFormat', timeFormat || NULL);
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
      .required(t('Activity Distance Is Required'))
      .min(1, t('Activity Distance Should Be Greater Then Zero')),
  });
  const formik = useFormik({
    initialValues: initialData,
    validationSchema: validationSchema,
    onSubmit: async (values: any) => {
      setLoading(true);
      try {
        const createActivityFeed: any = await addUpdateQuery(
          'tracker/activity-feeds/update',
          {
            acId: data?.acId,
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
            activityTypeId: activityTypeId,
            user_id: user?.id,
            org_id: user?.org_id,
          },
          'put'
        );
        if (createActivityFeed?.data?.success === 1) {
          onClose();
          successToast(createActivityFeed?.data?.message);
          formik.resetForm();
          refreshList(
            getDateFormat(data?.collectionDate_copy, DATE_FORMATE.YYYY_MM_DD)
          );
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
              checked={formik?.values?.activityType}
              onClick={(value: string) => {
                formik.setFieldValue('activityType', value);
              }}
              label='Choose Activity'
              gridGap={8}
              list={sctivityLists}
              loading={getOneLoading}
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
          </Grid>
          <Grid container size={{ xs: 12 }} spacing={2}>
            <Grid size={{ xs: 4 }}>
              <Input
                formik={formik}
                name='startTimeHr'
                type='number'
                placeHolder='HH'
                height={56}
                maxLength={2}
                maxValue={12}
                minValue={0}
                loading={getOneLoading}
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
                loading={getOneLoading}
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
                loading={getOneLoading}
              />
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
          </Grid>

          <Grid container size={{ xs: 12 }} spacing={2}>
            <Grid size={{ xs: 4 }}>
              <Input
                formik={formik}
                name='durationTimeHr'
                type='number'
                placeHolder='HH'
                height={56}
                maxValue={12}
                minValue={1}
                loading={getOneLoading}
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
                loading={getOneLoading}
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
                loading={getOneLoading}
              />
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
          </Grid>
          <Grid container size={{ xs: 12 }} spacing={2}>
            <Grid size={{ xs: 4 }}>
              <Input
                formik={formik}
                name='activityDistance'
                type='number'
                placeHolder='00'
                height={56}
                loading={getOneLoading}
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
                loading={getOneLoading}
              />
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
          </Grid>
          <Grid size={{ xs: 12 }} container spacing={2}>
            <Grid size={{ xs: 12 }}>
              <Input
                formik={formik}
                name='activityCalories'
                placeHolder='Optional'
                type='number'
                height={56}
                loading={getOneLoading}
              />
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
          text='Cancel'
        />
      </Box>
    </Form>
  );
};

export default ExercideEditPopup;
