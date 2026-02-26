'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

// Common Components
import Input from '@/components/Input';
import Button from '@/components/Button';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { resetPassword } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useSelector, RootState } from '@/redux/store';

// API
import { useApiQueries } from '@/api';

const ResetPassword = () => {
  const params = useParams<{
    userId: string;
  }>();
  const userId = params?.userId ? parseInt(params?.userId) : NULL;

  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const { addUpdateQuery } = useApiQueries();

  useBreadcrumb('Users', resetPassword);
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');
  const successToast = useErrorToast('success');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [initialValues] = useState<any>({
    newPassword: EMPTY_STRING,
    confirmPassword: EMPTY_STRING,
  });

  useEffect(() => {
    if (!userId) {
      setLoading(true);
      return errorToast('User id is required.');
    }
  }, []);

  const validationSchema = Yup.object().shape({
    newPassword: Yup.string()
      .min(8, 'Password must be at least 8 characters long.')
      .max(255, 'Password must be less than 255 characters long.')
      .required('New password is required.'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('newPassword'), EMPTY_STRING], 'Password do not match.')
      .required('Confirm password is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery('/user/reset-password', {
          user_id: userId,
          new_password: values?.newPassword,
          email: 1,
        });
        if (response?.data?.success) {
          successToast('Password has been changed successfully.');
          return router.push(
            `/users/users-list${tableFilter?.users || EMPTY_STRING}`
          );
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title='Reset Password' description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>Reset Password</Typography>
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
                text='Reset'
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
                onClick={() =>
                  router.push(
                    `/users/users-list${tableFilter?.users || EMPTY_STRING}`
                  )
                }
                width={85}
              />
            </Box>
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
  ResetPassword,
  modulesAccess?.users?.usersList?.resetPassword
);
