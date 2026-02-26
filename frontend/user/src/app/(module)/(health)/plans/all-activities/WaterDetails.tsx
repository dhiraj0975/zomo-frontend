'use client';

// React and State Management
import React, { Fragment, useEffect, useState } from 'react';
import { useFormik } from 'formik';

// Components
import Button from '@/components/Button';
import Input from '@/components/Input/index';

// Material-UI
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

// API and Data Fetching
import { useApiQueries } from '@/api';

// Contexts
import useAuth from '@/contexts/useAuth';

// Utils
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { BUTTON_TYPE, NULL } from '@common/constants/defaults';
import { getDateFormat } from '@common/helpers/date';

// Validation
import * as Yup from 'yup';

// Styles
import { Form } from '@/styles/common';

const WaterDetails = ({ ActName, getplans }: any) => {
  const { addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const initialValues = {
    logWaterAmount: NULL,
  };

  const formik = useFormik({
    initialValues,
    validationSchema: Yup.object({
      logWaterAmount: Yup.number().required('Required'),
    }),
    onSubmit: async (values: any) => {
      setLoading(true);
      try {
        const createWaterLog: any = await addUpdateQuery(
          'tracker/food-feeds/food-tracker',
          {
            action: 'WaterLog',
            foodUnit: 'oz',
            amount: values?.logWaterAmount,
            user_id: user?.id,
            logDate: getDateFormat(new Date(), 'YYYY-MM-DD'),
            org_id: user?.org_id,
          }
        );
        if (createWaterLog?.data?.success == 1) {
          successToast(createWaterLog?.data?.message);
          getplans();
          formik.resetForm();
          setLoading(false);
        } else {
          setLoading(false);
          errorToast(createWaterLog?.data?.message);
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
      <Form onSubmit={formik.handleSubmit}>
        <Box>
          <Grid container spacing={3} marginTop={1}>
            <Grid size={{ xs: 12 }}>
              <Input
                placeHolder={'OZ'}
                name='logWaterAmount'
                type='number'
                formik={formik}
                minValue={0}
              />
            </Grid>
          </Grid>
          <Box marginTop={3}>
            <Button
              type={BUTTON_TYPE.SUBMIT}
              loading={loading}
              formik={formik}
              effect='progress'
              text='Log'
              width={57}
              mr={10}
            />
            <Button
              className='outline-primary'
              onClick={handleCancel}
              width={70}
              text='Cancel'
            />
          </Box>
        </Box>
      </Form>
    </Fragment>
  );
};

export default WaterDetails;
