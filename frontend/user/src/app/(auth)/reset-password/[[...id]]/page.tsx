'use client';

// Libraries
import { Fragment, useLayoutEffect } from 'react';
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
// Common Components
import Input from '@/components/Input/boxInput';
import Button from '@/components/Button';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useParams, useRouter } from 'next/navigation';
import clsx from 'clsx';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import _size from 'lodash/size';
import {
  checkResetPasswordToken,
  resetPassword,
} from '@/redux/actions/authActions/auth';
import { useApiQueries } from '@/api';
import useMediaQuery from '@mui/material/useMediaQuery';
import { getAccessToken, getRefreshToken } from '@/utils/localStorage';
import useAuth from '@/contexts/useAuth';

const ResetPassword = () => {
  const { logout, user } = useAuth();
  const { addUpdateQuery } = useApiQueries();
  const { id } = useParams<any>();
  const username = _size(id) > 0 ? id[0] : NULL;
  const token = _size(id) > 1 ? id[1] : NULL;
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');
  const successToast = useErrorToast('success');

  const [loading, setLoading] = useState(false);
  const [initialValues] = useState({
    password: '',
    confirmPassword: '',
  });

  const checkResetPasswordLink = async (
    username: string | null,
    token: string | null
  ) => {
    const res = await checkResetPasswordToken(addUpdateQuery, {
      username,
      activation_key: token,
    });
    if (res?.success === 1) {
      if (res?.data?.password_reset !== 1) {
        errorToast(res?.data?.message);
        router.push('/login');
      }
    } else {
      serverErrorToast(res);
      router.push('/login');
    }
  };

  useLayoutEffect(() => {
    if (username !== NULL || token !== NULL) {
      checkResetPasswordLink(username, token);
    } else {
      router.push('/login');
    }
  }, [username, token]);

  const validationSchema = Yup.object().shape({
    password: Yup.string()
      .min(8, 'New password must be at least 8 characters long')
      .required('New password is required'),
    confirmPassword: Yup.string()
      .min(8, 'Confirm password must be at least 8 characters long')
      .required('Confirm password is required')
      .test(
        'passwords-match',
        'Passwords do not match. Please, try again.',
        function (value) {
          return this?.parent?.password === value;
        }
      ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values: any) => {
      setLoading(true);
      const payload = {
        password: values?.password,
        activation_key: token,
        username: username,
      };

      const res = await resetPassword(addUpdateQuery, payload);
      if (res?.success === 1) {
        const accessToken = getAccessToken();
        const refreshToken = getRefreshToken();
        if ((accessToken || refreshToken) && user) {
          logout(user?.email);
        }
        successToast(res.message);
        router.push('/login');
      } else {
        serverErrorToast(res);
      }

      setLoading(false);
    },
  });
  const router = useRouter();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

  return (
    <Fragment>
      <Typography
        variant='h1'
        fontSize={isMobile ? '22px' : '32px'}
        fontWeight={600}
        lineHeight={isMobile ? '22.5px' : '32.8px'}
        mb={isMobile ? '11px' : '13px'}
        color={isMobile ? 'var(--white-color)' : '#184942'}
      >
        Reset Password
      </Typography>
      <Typography
        variant='body1'
        color='#1A2932'
        fontWeight={400}
        mb={isMobile ? '27px' : '24px'}
      >
        Enter your new password and confirm
      </Typography>
      <Stack
        component={'form'}
        onSubmit={formik.handleSubmit}
        noValidate
        width={{ xs: '100%', sm: '35em' }}
      >
        <Input
          formik={formik}
          type='password'
          name='password'
          label='Password'
          isPassword
          mb={'14px'}
        />
        <Input
          formik={formik}
          type='password'
          name='confirmPassword'
          label='Confirm Password'
          isPassword
          mb={'14px'}
        />
        <Button
          textColor='#fff'
          fontSize={18}
          weight={500}
          type={BUTTON_TYPE.SUBMIT}
          variant={BUTTON_VARIANT_TYPE.CONTAINED}
          text='Submit'
          radius={100}
          backgroundColor='linear-gradient(0deg, #2A4A50 0%, #209985 100%)'
          borderColor='linear-gradient(0deg, #2A4A50 0%, #209985 100%)'
          className={clsx('animate-login', isMobile && 'block-button')}
          loading={loading}
          width='100%'
          height={50}
          mt={18}
        />
      </Stack>
    </Fragment>
  );
};

export default ResetPassword;
