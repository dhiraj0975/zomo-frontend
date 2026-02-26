'use client';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import { useFormik } from 'formik';
import React, { useEffect, useState } from 'react';
import Input from '@/components/Input/index';
import Button from '@/components/Button';
import SelectBox from '@/components/SelectBox';
import * as Yup from 'yup';
import TextFieldStyled from '@/components/DatePicker';
import { Fragment } from 'react';

import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
  TIME_HR,
  TIME_MIN,
  UNDEFINED,
} from '@common/constants/defaults';
import { HEIGHT_FOOT, HEIGHT_INCH } from '@common/constants/form';
import { timeFormate } from '@common/mocks/defaults';
import GroupButtons from '@/components/RadioButton';
import { useTranslation } from '@/contexts/LangContext';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import { getDateFormat } from '@common/helpers/date';
import moment from 'moment';
import _find from 'lodash/find';

const BiometricsAllForm: any = ({
  TabsName,
  refreshList,
  data,
  otherData,
}: any) => {
  const { addUpdateQuery } = useApiQueries();
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const TrackersBgrf = [
    { value: 1, name: 'Random' },
    { value: 2, name: 'Fasting' },
  ];

  const initialValues: any = {
    systolic: NULL,
    diastolic: NULL,
    total: NULL,
    hdl: NULL,
    ldl: NULL,
    triglycerides: NULL,
    trackersBgrf: TrackersBgrf[0]?.value,
    time_hr: TIME_HR[1],
    time_min: TIME_MIN[0],
    time_ap: timeFormate[0],
    glucose: NULL,
    medication: NULL,
    selectdate: moment(),
    height_ft: NULL,
    height_in: NULL,
    weight: NULL,
  };

  const validationSchema = Yup.object().shape({
    ...(TabsName === 1 && {
      weight: Yup.string().required('Weight is required'),
      height_ft: Yup.object().required('Height Ft is required'),
    }),
    ...(TabsName === 2 && {
      systolic: Yup.number().required('Systolic is required'),
      diastolic: Yup.number().required('Diastolic is required'),
    }),
    ...(TabsName === 3 && {
      total: Yup.number().required('Total cholesterol is required'),
      hdl: Yup.number().required('HDL is required'),
      ldl: Yup.number().required('LDL is required'),
      triglycerides: Yup.number().required('Triglycerides is required'),
    }),
    ...(TabsName === 4 && {
      glucose: Yup.number().required('Glucose is required'),
    }),
  });

  const setDefaultValue = () => {
    const weightData = otherData?.weight?.[0]?.weight;
    if (weightData === UNDEFINED) return;

    formik.setValues({
      trackersBgrf: TrackersBgrf[0]?.value,
      weight: weightData || NULL,
      time_hr: TIME_HR[1],
      time_min: TIME_MIN[0],
      time_ap: timeFormate[0],
    });

    const heightFtId = data?.[0]?.height_ft;
    const heightInId = data?.[0]?.height_in;

    const heightFt = HEIGHT_FOOT?.find(
      (h: any) => h?.id === Number(heightFtId) || 0
    );
    const heightIn = HEIGHT_INCH?.find((h: any) => h?.id === heightInId || 0);

    formik.setFieldValue(
      'height_ft',
      heightFt ? { id: heightFt.id, title: `${heightFt?.id} ${t('ft')}` } : NULL
    );

    formik.setFieldValue(
      'height_in',
      heightIn ? { id: heightIn.id, title: `${heightIn?.id} ${t('in')}` } : NULL
    );

    formik.setFieldValue('selectdate', moment());
  };

  useEffect(() => {
    if (TabsName == 1) {
      formik.resetForm();
      setDefaultValue();
    } else {
      formik.resetForm();
    }
  }, [otherData, data]);

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const createBiometricForm: any = await addUpdateQuery(
          'tracker/biometrics/create',
          {
            user_id: user?.id,
            org_id: user?.org_id,
            type: TabsName,
            weight: values?.weight,
            height_ft: values?.height_ft?.id || 0,
            height_in: values?.height_in?.id || 0,
            systolic: values?.systolic,
            diastolic: values?.diastolic,
            chol_total: values?.total,
            hdl: values?.hdl,
            ldl: values?.ldl,
            triglycerides: values?.triglycerides,
            glucose_type: values?.trackersBgrf,
            glucose_time: `${values?.time_hr?.title || '00'}_${
              values?.time_min?.title || '00'
            }_${values?.time_ap?.title || '00'}`,
            glucose: values?.glucose,
            medication: values?.medication,
            status: 1,
            added_date: getDateFormat(values?.selectdate, 'YYYY-MM-DD'),
          }
        );
        if (createBiometricForm?.data?.success === 1) {
          successToast(createBiometricForm?.data?.message);
          setLoading(false);
          formik.resetForm();
          refreshList();
        } else {
          errorToast('Something went wrong');
          setLoading(false);
        }
      } catch (error) {
        setLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  const handleCancel = () => {
    if (TabsName == 1) {
      formik.resetForm();
      setDefaultValue();
      formik.values.trackersBgrf = [1];
    } else {
      formik.resetForm();
      // setDefaultValue();
    }
  };

  return (
    <Stack
      component={'form'}
      onSubmit={formik.handleSubmit}
      noValidate
      mt={{ xs: 2, md: 3 }}
    >
      {TabsName == 1 ? (
        <Fragment>
          <Grid
            spacing={2}
            display='flex'
            alignItems='center'
            gap={{ xs: 1, md: 2 }}
            mb={2}
          >
            <Box borderRight='1px solid var(--body-text-color)'>
              <Typography
                variant='h2'
                fontWeight={500}
                mb={1}
                mt={1}
                mr={{ xs: 1, md: 3 }}
                color='var(--theme-color)'
              >
                {otherData?.current_weight || '00'} {t('Lbs')}
              </Typography>
            </Box>
            <Typography variant='body2' fontWeight={500}>
              {otherData?.weight_difference || '00'}{' '}
              {`${t('Lbs')} (${t('Since Last Updated')})`}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Typography fontWeight={500} mb={1}>
              {t('Current Weight')}
            </Typography>
            <Input
              formik={formik}
              name='weight'
              height={56}
              placeHolder='Lbs'
              type='number'
              minValue={0}
            />
          </Grid>
          <Typography fontWeight={500} mb={1} mt={2}>
            {t('Current Height')}
          </Typography>
          <Grid container spacing={2}>
            <Grid size={{ xs: 6 }}>
              <SelectBox
                formik={formik}
                name='height_ft'
                height={56}
                placeHolder='00'
                list={HEIGHT_FOOT.map((item) => ({
                  id: item?.id,
                  title: `${item?.id} ${t('ft')}`,
                }))}
                optionKey='title'
                mb={0}
              />
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Fragment>
                <SelectBox
                  formik={formik}
                  name='height_in'
                  height={56}
                  placeHolder='00'
                  list={HEIGHT_INCH.map((item: any) => ({
                    id: item?.id,
                    title: `${item?.id} ${t('in')}`,
                  }))}
                  optionKey='title'
                  mb={0}
                />
              </Fragment>
            </Grid>
            <Grid size={{ xs: 12 }} mt={1} mb={2}>
              <TextFieldStyled
                label='Activity Date'
                disableFuture={true}
                name='selectdate'
                formik={formik}
              />
            </Grid>
          </Grid>
        </Fragment>
      ) : TabsName == 2 ? (
        <Fragment>
          <Typography fontWeight={500} mb={2}>
            {t('Current Blood Pressure Systolic')}
          </Typography>
          <Input
            formik={formik}
            name='systolic'
            height={56}
            placeHolder='Systolic (mmHg)'
            type='number'
            mb={16}
            minValue={0}
          />
          <Typography fontWeight={500} mb={2}>
            {t('Current Blood Pressure Diastolic')}
          </Typography>
          <Input
            formik={formik}
            name='diastolic'
            height={56}
            placeHolder='Diastolic (mmHg)'
            mb={0}
            type='number'
            minValue={0}
          />
          <Grid size={{ xs: 12 }} mt={'24px'} mb={2}>
            <TextFieldStyled
              label='Activity Date'
              disableFuture={true}
              name='selectdate'
              formik={formik}
            />
          </Grid>
        </Fragment>
      ) : TabsName == 3 ? (
        <Fragment>
          <Input
            formik={formik}
            name='total'
            height={56}
            placeHolder='Total'
            type='number'
            mb={16}
            minValue={0}
          />
          <Input
            formik={formik}
            name='hdl'
            height={56}
            placeHolder='HDL (mg/dL)'
            mb={16}
            type='number'
            minValue={0}
          />
          <Input
            formik={formik}
            name='ldl'
            height={56}
            placeHolder='LDL (mg/dL)'
            mb={16}
            type='number'
            minValue={0}
          />
          <Input
            formik={formik}
            name='triglycerides'
            height={56}
            placeHolder='Triglycerides (mg/dL)'
            mb={0}
            type='number'
            minValue={0}
          />
          <Grid size={{ xs: 12 }} mt={'15px'} mb={2}>
            <TextFieldStyled
              label='Activity Date'
              disableFuture={true}
              name='selectdate'
              formik={formik}
            />
          </Grid>
        </Fragment>
      ) : TabsName == 4 ? (
        <Fragment>
          <GroupButtons
            name='trackersBgrf'
            formik={formik}
            list={TrackersBgrf}
          />
          <Grid container spacing={2}>
            <Grid size={{ xs: 4 }}>
              <SelectBox
                formik={formik}
                name='time_hr'
                height={56}
                placeHolder='00'
                list={TIME_HR}
                optionKey='label'
                mb={18}
              />
            </Grid>
            <Grid size={{ xs: 4 }}>
              <SelectBox
                formik={formik}
                name='time_min'
                height={56}
                placeHolder='00'
                list={TIME_MIN}
                optionKey='label'
                mb={18}
              />
            </Grid>
            <Grid size={{ xs: 4 }}>
              <SelectBox
                formik={formik}
                name='time_ap'
                height={56}
                list={timeFormate}
                optionKey='title'
                mb={18}
              />
            </Grid>
          </Grid>
          <Input
            formik={formik}
            name='glucose'
            height={56}
            placeHolder='Glucose (mg/dL)'
            mb={18}
            type='number'
            minValue={0}
          />
          <Input
            formik={formik}
            name='medication'
            height={56}
            placeHolder='Medication (optional)'
            mb={0}
            type='number'
            minValue={0}
          />
          <Grid size={{ xs: 12 }} mt={2.25} mb={2.25}>
            <TextFieldStyled
              label='Activity Date'
              disableFuture={true}
              name='selectdate'
              formik={formik}
            />
          </Grid>
        </Fragment>
      ) : (
        ''
      )}
      <Box sx={{ flexGrow: 1 }}>
        <Button
          type={BUTTON_TYPE.SUBMIT}
          loading={loading}
          variant={BUTTON_VARIANT_TYPE.CONTAINED}
          text='Add Log'
          formik={formik}
          effect='progress'
          width={90}
          height={42}
          mr={10}
        />
        <Button
          className='outline-primary'
          onClick={handleCancel}
          text={'Clear'}
          width='79px'
        />
      </Box>
    </Stack>
  );
};

export default BiometricsAllForm;
