'use client';

// Libraries
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import useMediaQuery from '@mui/material/useMediaQuery';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import clsx from 'clsx';
import _trim from 'lodash/trim';

// Common Components
import { Form } from '@/styles/common';
import Input from '@/components/Input/boxInput';
import Button from '@/components/Button';
import useAuth from '@/contexts/useAuth';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { useServerToast } from '@/utils/serverError';

// Icons
import { UserIcon, LockIcon } from '@/images/icons';
import { ZomoHealthLoginLogoIcon } from '@/images/auth';

const Login = () => {
  const serverErrorToast = useServerToast();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [initialValues] = useState({
    username: EMPTY_STRING,
    password: EMPTY_STRING,
  });

  const validationSchema = Yup.object().shape({
    username: Yup.string().required('Email is required.'),
    password: Yup.string().required('Password is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      await login(
        _trim(values.username),
        _trim(values.password),
        serverErrorToast,
        setLoading
      );
    },
  });

  return (
    <Box
      className={clsx(
        'login-section',
        isMobile ? 'mobile-screen' : 'web-screen'
      )}
    >
      <Meta title='Login' description='' />
      <Grid container minHeight={{ xs: '100svh', sm: '100vh' }}>
        <Grid
          size={{ xs: 12, sm: 12, md: 12, lg: 12 }}
          className='flex-justify-align'
        >
          {isMobile && (
            <Box className='mobile-logo'>
              <ZomoHealthLoginLogoIcon />
            </Box>
          )}
          <Box
            className={clsx(isMobile && 'login-form')}
            width='100%'
            padding={{ xs: '30px 22px', lg: '30px 0', xl: '30px 0' }}
            maxWidth='30rem'
          >
            {!isMobile && (
              <Box className='flex-justify-center'>
                <ZomoHealthLoginLogoIcon />
              </Box>
            )}
            <Typography
              className='creator'
              color={
                isMobile ? 'var(--color-white)' : 'var(--color-login-title)'
              }
              textAlign={isMobile ? 'left' : 'center'}
              fontSize={{ xs: 22, sm: 32 }}
              fontWeight={600}
              marginTop={isMobile ? 0 : 3}
            >
              Welcome back creator!
            </Typography>
            <Typography
              textAlign={isMobile ? 'left' : 'center'}
              color='var(--color-login-content)'
              fontSize={16}
              fontWeight={400}
              marginBottom={3}
              className='enter'
            >
              Enter your username or email and password
            </Typography>
            <Form onSubmit={formik.handleSubmit} noValidate>
              <Input
                formik={formik}
                icon={<UserIcon />}
                type='text'
                name='username'
                label='Username or Email'
                autoComplete='username'
                backgroundColor='var(--color-button-background-secondary)'
                borderColor='var(--color-button-background-secondary)'
                marginBottom={2.5}
              />
              <Input
                formik={formik}
                icon={<LockIcon />}
                type='password'
                name='password'
                label='Password'
                autoComplete='current-password'
                backgroundColor='var(--color-button-background-secondary)'
                borderColor='var(--color-button-background-secondary)'
                isPassword
                marginBottom={2.5}
              />
              <Box className='flex-justify-center'>
                <Button
                  type={BUTTON_TYPE.SUBMIT}
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Log In'
                  radius={100}
                  fontSize={18}
                  backgroundColor='var(--color-background-login-button)'
                  borderColor='var(--color-background-login-button)'
                  loading={loading}
                  width={245}
                  height={60}
                  className={clsx(isMobile && 'block-button')}
                  marginTop={18}
                />
              </Box>
            </Form>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Login;
