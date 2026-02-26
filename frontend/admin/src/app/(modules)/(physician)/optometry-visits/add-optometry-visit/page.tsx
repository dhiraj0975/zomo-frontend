'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

// Common Components
import DatePicker from '@/components/DatePicker';

import Input from '@/components/Input';
import FocusError from '@/components/FocusError';
import Button from '@/components/Button';
import { Form, StatusSectionStyled } from '@/styles/common';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  DATE_FORMATE,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { optometryVisitAllPatientsForm } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { passDateFormatInRequest } from '@common/helpers/date';

// Redux
import { useDispatch } from '@/redux/store';
import { setOptometryVisitsListRefetch } from '@/redux/slices/physicianSlice';

// Hook
import useAuth from '@/contexts/useAuth';

// API
import { useApiQueries } from '@/api';

const AddOptometryVisit = () => {
  const { user } = useAuth();
  const { addUpdateQuery } = useApiQueries();
  const dispatch = useDispatch();

  useBreadcrumb('Optometrist Visits', optometryVisitAllPatientsForm);

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [buttonLoading, setButtonLoading] = useState(false);
  const [initialValues] = useState<any>({
    patientMemberID: EMPTY_STRING,
    confirmDateOfVisit: NULL,
    optometristName: EMPTY_STRING,
  });

  useEffect(() => {
    if (user) {
      formik.setFieldValue('optometristName', user?.full_name);
    }
  }, []);

  const validationSchema = Yup.object().shape({
    patientMemberID: Yup.string().required('Patient Member ID is required.'),
    confirmDateOfVisit: Yup.date().required(
      'Confirm Date Of Visit is required.'
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          '/form/physician-optometrists-steps',
          {
            user_code: values?.patientMemberID,
            visit_date: passDateFormatInRequest(
              values.confirmDateOfVisit,
              DATE_FORMATE.MM_DD_YYYY
            ),
          }
        );
        if (response?.data?.success) {
          successToast(
            'Optometrist visit form data has been saved successfully.'
          );
          dispatch(setOptometryVisitsListRefetch(true));
          return router.push('/optometry-visits/all-patients');
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  return (
    <Box>
      <Meta title='Add Optometrist Visit Form' description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>Add Optometrist Visit Form</Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Box>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Save'
                backgroundColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                loading={buttonLoading}
                width={85}
              />
            </Box>
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Cancel'
                backgroundColor='var(--color-button-background-secondary)'
                textColor='var(--color-button-text-secondary)'
                borderColor='var(--color-button-background-secondary)'
                onClick={() => router.push('/optometry-visits/all-patients')}
                width={85}
              />
            </Box>
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <Input
            formik={formik}
            type='text'
            name='patientMemberID'
            label='Patient/member ID'
            marginBottom={15}
            required
          />
          <DatePicker
            formik={formik}
            name='confirmDateOfVisit'
            label='Confirm Date Of Visit'
            marginBottom={15}
            disableFuture
            required
          />
          <Input
            formik={formik}
            type='text'
            name='optometristName'
            label='Optometrist Name'
            marginBottom={15}
            disabled
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AddOptometryVisit,
  modulesAccess?.physician?.optometryVisits?.addOptometryVisit,
  [24]
);
