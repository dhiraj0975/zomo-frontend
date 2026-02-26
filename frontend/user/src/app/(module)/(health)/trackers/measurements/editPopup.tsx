'use client';
import React, { Fragment, useEffect, useState } from 'react';
import Input from '@/components/Input/index';
import Button from '@/components/Button';
import _map from 'lodash/map';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
} from '@common/constants/defaults';
import { trackersMeasurement } from '@common/mocks/defaults';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import { Form } from '@/styles/common';
import GroupButtons from '@/components/RadioButton';
import TextFieldStyled from '@/components/DatePicker';
import { useTranslation } from '@/contexts/LangContext';
import { useFormik } from 'formik';
import useAuth from '@/contexts/useAuth';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import * as Yup from 'yup';
import moment from 'moment';
import { setDatePicker } from '@common/helpers/date';

const MeasurementEditPopup = ({ data, onClose, refreshList, Tabtype }: any) => {
  const { addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const { user } = useAuth();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);

  const initialValues = {
    age: NULL,
    weight: NULL,
    date: NULL,
    chest: NULL,
    midaxillary: NULL,
    suprailiac: NULL,
    abdominal: NULL,
    thigh: NULL,
    subscapular: NULL,
    tricep: NULL,
  };

  const baseSchema = {
    age: Yup.number()
      .typeError(t('Age must be a number'))
      .required(t('Age is required'))
      .integer(t('Age must be a number')),
    weight: Yup.number().required(t('Weight is required')),
    date: Yup.string().required(t('Date is required')),
    chest: Yup.number().required(t('Chest is required')),
    abdominal: Yup.number().required(t('Abdominal is required')),
    thigh: Yup.number().required(t('Thigh is required')),
  };

  const additionalFields = {
    midaxillary: Yup.number().required(t('Midaxillary is required')),
    suprailiac: Yup.number().required(t('Suprailiac is required')),
    subscapular: Yup.number().required(t('Subscapular is required')),
    tricep: Yup.number().required(t('Tricep is required')),
  };

  const validationSchema = Yup.object().shape(
    Tabtype === 7 ? { ...baseSchema, ...additionalFields } : baseSchema
  );

  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: validationSchema,
    onSubmit: async (values: any) => {
      setLoading(true);
      try {
        const createBodyFeed: any = await addUpdateQuery(
          'tracker/body-feeds/update',
          {
            ...values,
            id: data?.id,
            date: values?.date_copy
              ? moment(values?.date_copy).format('YYYY-MM-DD')
              : moment().format('YYYY-MM-DD'),
            user_id: user?.id,
            org_id: user?.org_id,
            measurementUnit: values?.measurementunit,
          },
          'put'
        );
        if (createBodyFeed?.data?.success === 1) {
          successToast(createBodyFeed?.data?.message);
          formik.resetForm();
          refreshList();
          onClose();
          setLoading(false);
        }
        setLoading(false);
      } catch (error) {
        setLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  useEffect(() => {
    formik.setValues({
      age: data?.age,
      weight: data?.weight,
      date: setDatePicker(data?.date_copy),
      chest: data?.chest,
      midaxillary: data?.midaxillary,
      suprailiac: data?.suprailiac,
      abdominal: data?.abdominal,
      thigh: data?.thigh,
      subscapular: data?.subscapular,
      tricep: data?.tricep,
      measurementunit: data?.measurementUnit,
    });
  }, [data]);

  const handleCancel = () => {
    setLoading(false);
    onClose();
  };

  return (
    <div>
      <Form onSubmit={formik?.handleSubmit} noValidate>
        <Grid container spacing={3} columns={{ xs: 4, sm: 6, md: 12 }}>
          <Grid size={{ xs: 4 }}>
            <Input
              formik={formik}
              name='age'
              type='number'
              label='Age'
              height={56}
            />
          </Grid>
          <Grid size={{ xs: 4 }}>
            <Input
              formik={formik}
              name='weight'
              type='number'
              label='Weight'
              height={56}
            />
          </Grid>

          <Grid size={{ xs: 4 }}>
            <TextFieldStyled
              formik={formik}
              name='date'
              label='Select Date'
              disableFuture={true}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <GroupButtons
              name='measurementunit'
              formik={formik}
              label={
                <Typography
                  variant='body2'
                  component={'span'}
                  color='var(--card-text-color)'
                  fontWeight={500}
                >
                  {t('Weight Measurement')}
                </Typography>
              }
              list={trackersMeasurement}
            />
          </Grid>
          <Grid size={{ xs: 6 }}>
            <Input
              formik={formik}
              name='chest'
              type='number'
              label='Chest'
              height={56}
            />
          </Grid>
          <Grid size={{ xs: 6 }}>
            <Input
              formik={formik}
              name='abdominal'
              type='number'
              label='Abdominal'
              height={56}
            />
          </Grid>
          <Grid size={{ xs: 6 }}>
            <Input
              formik={formik}
              name='thigh'
              type='number'
              label='Thigh'
              height={56}
            />
          </Grid>
          {Tabtype === 7 && (
            <Fragment>
              <Grid size={{ xs: 6 }}>
                <Input
                  formik={formik}
                  name='midaxillary'
                  type='number'
                  label='Midaxillary'
                  height={56}
                />
              </Grid>
              <Grid size={{ xs: 6 }}>
                <Input
                  formik={formik}
                  name='suprailiac'
                  type='number'
                  label='Suprailiac'
                  height={56}
                />
              </Grid>
              <Grid size={{ xs: 6 }}>
                <Input
                  formik={formik}
                  name='subscapular'
                  type='number'
                  label='Subscapular'
                  height={56}
                />
              </Grid>
              <Grid size={{ xs: 6 }}>
                <Input
                  formik={formik}
                  name='tricep'
                  type='number'
                  label='Tricep'
                  height={56}
                />
              </Grid>
            </Fragment>
          )}
        </Grid>
        <Box mt={3} sx={{ flexGrow: 1 }}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Update Record'
            width={57}
            mr={10}
          />
          <Button
            className='outline-primary'
            onClick={handleCancel}
            width={79}
            text={'Cancel'}
          />
        </Box>
      </Form>
    </div>
  );
};

export default MeasurementEditPopup;
