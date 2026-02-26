import React, { Fragment } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Input from '@/components/Input/index';
import Button from '@/components/Button';
import { Form } from '@/styles/common';
import { useFormik } from 'formik';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import * as Yup from 'yup';
import { BUTTON_TYPE, BUTTON_VARIANT_TYPE } from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import { NAVBAR_ROUTE, ORG_ROUTE } from '@/utils/routeConstant';
import { useRouter } from 'next/navigation';
import { useTranslation } from '@/contexts/LangContext';
import { checkRole } from '@common/helpers/defaults';

const ResetPassword = () => {
  const { addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const router = useRouter();
  const { t } = useTranslation();
  const { userRole, user } = useAuth();
  const [loading, setLoading] = React.useState(false);
  const { initialize } = useAuth();
  const successToast = useErrorToast('success');
  const errotToast = useErrorToast('error');

  const validationSchema = Yup.object().shape({
    oldPassword: Yup.string()
      .required('Old password is required')
      .min(8, 'Old password must be at least 8 characters long.')
      .max(255, 'Old password must be at most 255 characters long.'),

    newPassword: Yup.string()
      .min(8, 'Passwords must be at least 8 characters long.')
      .max(255, 'Passwords must be at most 255 characters long.')
      .required('New password field is required.')
      .notOneOf(
        [Yup.ref('oldPassword')],
        'New password must be different from old password.'
      )
      .matches(/[A-Z]/, 'Password must contain at least one uppercase letter.')
      .matches(/[a-z]/, 'Password must contain at least one lowercase letter.')
      .matches(/[0-9]/, 'Password must contain at least one numeric digit.')
      .matches(
        /[!@#$%^&*(),.?":{}|<>]/,
        'Password must contain at least one special character.'
      ),

    retypeNewPassword: Yup.string()
      .oneOf([Yup.ref('newPassword')], 'Passwords must match')
      .min(
        8,
        'Password and Re-enter Password must be at least 8 characters long.'
      )
      .max(
        255,
        'Password and Re-enter Password must be at most 255 characters long.'
      )
      .required('Re-enter password field is required.'),
  });

  const formik = useFormik({
    initialValues: {
      oldPassword: '',
      newPassword: '',
      retypeNewPassword: '',
    },
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const { oldPassword, newPassword } = values;
        const response = await addUpdateQuery('/user/reset-password', {
          new_password: newPassword,
          old_password: oldPassword,
          user_id: user?.id,
          org_id: user?.org_id,
        });

        if (response.data?.success === 1) {
          successToast(response.data?.message);
          initialize();
          formik.resetForm();
        } else {
          serverErrorToast(response.data);
          formik.resetForm();
        }
      } catch (error) {
        serverErrorToast(error);
      } finally {
        setLoading(false);
      }
    },
  });

  const handleClear = () => {
    router.push(
      checkRole([ROLE.ORGANIZATION_ADMIN, ROLE.CHAMPION], userRole)
        ? ORG_ROUTE.DASHBOARD
        : NAVBAR_ROUTE.DASHBOARD
    );
  };

  return (
    <Fragment>
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Box sx={{ flexGrow: 1 }}>
          <Grid container spacing={{ md: 2, sm: 2, xs: 1 }} mt={3}>
            <Grid size={{ md: 6, sm: 6, xs: 12 }}>
              <Input
                formik={formik}
                name='oldPassword'
                label='Old Password'
                type='password'
                isPassword
                maxLength={255}
                required
              />
            </Grid>
            <Grid size={{ md: 6, sm: 6, xs: 12 }}></Grid>

            <Grid size={{ md: 6, sm: 6, xs: 12 }}>
              <Input
                formik={formik}
                name='newPassword'
                label='New Password'
                type='password'
                isPassword
                maxLength={255}
                required
                helperText={`(${t('minimum of 8 characters is required')})`}
              />
            </Grid>
            <Grid size={{ md: 6, sm: 6, xs: 12 }}>
              <Input
                formik={formik}
                name='retypeNewPassword'
                label='Retype New Password'
                type='password'
                isPassword
                minValue={8}
                required
              />
            </Grid>
          </Grid>
        </Box>
        <Box mt={3} sx={{ flexGrow: 1 }}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Save Changes'
            formik={formik}
            effect='progress'
            width={119}
            mr={10}
          />
          <Button
            className='outline-primary'
            text={'Cancel'}
            onClick={handleClear}
          />
        </Box>
      </Form>
    </Fragment>
  );
};

export default ResetPassword;
