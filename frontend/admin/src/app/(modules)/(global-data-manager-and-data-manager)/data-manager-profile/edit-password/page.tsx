'use client';

// Libraries
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _includes from 'lodash/includes';

// Common Components
import Input from '@/components/Input';
import Button from '@/components/Button';
import { Form, StatusSectionStyled } from '@/styles/common';

// Utils
import ROLE from '@common/constants/roles';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { dataManagerEditPassword } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useSelector, RootState } from '@/redux/store';

// Hook
import useAuth from '@/contexts/useAuth';

// API
import { useApiQueries } from '@/api';

const EditPassword = () => {
  const { user, userRole } = useAuth();

  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const { addUpdateQuery } = useApiQueries();

  const isGlobalDataManager = _includes([ROLE.GLOBAL_DATA_MANAGER], userRole);
  useBreadcrumb(
    'Manager Profile',
    dataManagerEditPassword(isGlobalDataManager)
  );
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [loading, setLoading] = useState(false);
  const [initialValues] = useState<any>({
    newPassword: EMPTY_STRING,
    confirmPassword: EMPTY_STRING,
  });

  const validationSchema = Yup.object().shape({
    newPassword: Yup.string()
      .min(8, 'Password must be at least 8 characters long.')
      .max(255, 'Password must be less than 255 characters long.')
      .required('New password is required'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('newPassword'), EMPTY_STRING], 'Password do not match.')
      .required('Confirm password is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const response: any = await addUpdateQuery(
          '/user/update',
          {
            id: user?.id,
            new_password: values?.newPassword,
          },
          'put'
        );
        if (response?.data?.success) {
          formik.resetForm();
          setLoading(false);
          return successToast('Password has been changed successfully.');
        }
        setLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  return (
    <Box>
      <Meta title='Edit Password' description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>Edit Password</Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Reset'
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              loading={loading}
              width={85}
            />

            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Cancel'
              backgroundColor='var(--color-button-background-secondary)'
              textColor='var(--color-button-text-secondary)'
              borderColor='var(--color-button-background-secondary)'
              onClick={() =>
                router.push(
                  isGlobalDataManager
                    ? '/global-data-manager-dashboard'
                    : '/data-manager-dashboard'
                )
              }
              width={85}
            />
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <Input
            formik={formik}
            type='password'
            name='newPassword'
            label='New Password'
            marginBottom={15}
            required
            isPassword
          />
          <Input
            formik={formik}
            type='password'
            name='confirmPassword'
            label='Confirm Password'
            required
            isPassword
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  EditPassword,
  modulesAccess?.globalDataManagerAndDataManager?.manageProfile?.editPassword
);
