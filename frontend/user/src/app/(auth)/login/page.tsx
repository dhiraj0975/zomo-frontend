'use client';

// Libraries
import { useEffect, Fragment } from 'react';
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';

// Common Components
import Button from '@/components/Button';
import useAuth from '@/contexts/useAuth';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  RESET_STORE,
  SCREEN_SOLUTION,
  EMPTY_STRING,
} from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import SwitchButton from '@/components/Switch';
import LoadingScreen from '@/components/LoadingScreen';
import { useRouter, useSearchParams } from 'next/navigation';
import clsx from 'clsx';
import GlobalModel from '@/components/Modal/GlobalModel';
import RenderHTMLText from '@/components/HTMLText';
import Meta from '@/utils/meta';
import Stack from '@mui/material/Stack';
import useMediaQuery from '@mui/material/useMediaQuery';
import TextField from '@/components/Input/boxInput';
import Typography from '@mui/material/Typography';
import { store } from '@/redux/store';

const Login = () => {
  const { login } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  const token: string | null = searchParams.get('token');

  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const serverErrorToast = useServerToast();

  const [loading, setLoading] = useState(false);
  const [initialValues] = useState({
    email: '',
    password: '',
    remember_me: 0,
  });
  const [ssoPopup, setssoPopup] = useState(false);
  const [sspData, setsspData] = useState<any>(null);

  const validationSchema = Yup.object().shape({
    email: Yup.string().trim().required('Email/Username is required.'),
    password: Yup.string().trim().required('Password is required.'),
  });

  const TwoFAValidationSchema = false;

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      store.dispatch({ type: RESET_STORE });
      setLoading(true);
      if (TwoFAValidationSchema) {
        return router.push('/two-factor-auth');
      }
      const response: any = await login(
        values?.email,
        values?.password,
        values?.remember_me
      );
      if (response?.success === 0) {
        setLoading(false);
        return serverErrorToast(response);
      } else if (response?.data?.ssologindata === 1) {
        setLoading(false);
        setssoPopup(true);
        setsspData(response?.data);
      } else {
        setLoading(false);
        return serverErrorToast(response);
      }
    },
  });

  const verifySSOLogin = async (tokenValue: string) => {
    const response: any = await login(
      EMPTY_STRING,
      EMPTY_STRING,
      0,
      tokenValue
    );
    if (response) {
      serverErrorToast(response);
      router.push('/login');
    }
  };

  useEffect(() => {
    if (!token) return;
    verifySSOLogin(token);
  }, [token]);

  if (token) {
    return <LoadingScreen />;
  }

  return (
    <Fragment>
      <Meta title='Login' description='' />
      <GlobalModel
        width={547}
        openModal={ssoPopup}
        toggle={() => setssoPopup(false)}
        closeButton={true}
      >
        <Box textAlign='center' alignItems='center' marginTop={2}>
          <RenderHTMLText text={sspData?.text} />
          <Button
            textColor='#fff'
            type={BUTTON_TYPE.BUTTON}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Login'
            radius={100}
            backgroundColor='linear-gradient(0deg, #2A4A50 0%, #209985 100%)'
            borderColor='var(--transparent)'
            loading={loading}
            mt='20'
            width={245}
            height={50}
            onClick={() => {
              window.open(sspData?.link, '_blank');
            }}
          />
        </Box>
      </GlobalModel>
      <Typography
        variant='h1'
        fontSize={isMobile ? '22px' : '32px'}
        fontWeight={600}
        lineHeight={isMobile ? '22.5px' : '32.8px'}
        mb={isMobile ? '11px' : '13px'}
        color={isMobile ? 'var(--white-color)' : '#184942'}
      >
        Welcome back!
      </Typography>
      <Typography
        fontSize={isMobile ? '14px' : '16px'}
        color='#1A2932'
        fontWeight={400}
        mb={isMobile ? '27px' : '24px'}
      >
        Enter your username or email and password
      </Typography>
      <Stack
        component={'form'}
        onSubmit={formik.handleSubmit}
        noValidate
        width={{ xs: '100%', sm: '35em' }}
      >
        <TextField
          formik={formik}
          type='text'
          name='email'
          label='Username or Email'
          autoComplete='username'
          mb={'14px'}
          required
        />
        <TextField
          formik={formik}
          type='password'
          name='password'
          label='Password'
          autoComplete='current-password'
          isPassword
          required
        />
        <Stack
          direction={'row'}
          alignItems='center'
          justifyContent='space-between'
          mt={{ xs: '14px', md: '16px' }}
        >
          <SwitchButton
            labelName='Remember Me'
            checked={formik.values?.remember_me === 1}
            onSwitchChange={(newValue: any) => {
              formik.setFieldValue('remember_me', newValue ? 1 : 0);
            }}
            value={formik.values?.remember_me}
          />
          <Typography
            variant='body1'
            color={'var(--white-color)'}
            fontWeight={400}
          >
            {isMobile ? (
              <Box
                component={'span'}
                sx={{
                  textDecoration: 'underline',
                  ':hover': {
                    color: '#a2eddb',
                  },
                }}
                className='cursor-pointer'
                onClick={() => router.push('/forgot-pass')}
              >
                Forgot Password?
              </Box>
            ) : (
              <Fragment>
                Forgot{' '}
                <Box
                  component={'span'}
                  sx={{
                    textDecoration: 'underline',
                    ':hover': {
                      color: '#a2eddb',
                    },
                  }}
                  className='cursor-pointer'
                  onClick={() => router.push('/forgot-pass')}
                >
                  Password
                </Box>{' '}
                or{' '}
                <Box
                  component={'span'}
                  sx={{
                    textDecoration: 'underline',
                    ':hover': {
                      color: '#a2eddb',
                    },
                  }}
                  className='cursor-pointer'
                  onClick={() => router.push('/forgot-user')}
                >
                  Username?
                </Box>
              </Fragment>
            )}
          </Typography>
        </Stack>
        <Box
          display='flex'
          justifyContent='center'
          mt={isMobile ? '30px' : '40px'}
        >
          <Button
            fontSize={18}
            weight={500}
            textColor='#fff'
            type={BUTTON_TYPE.SUBMIT}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Log In'
            radius={100}
            backgroundColor='linear-gradient(0deg, #2A4A50 0%, #209985 100%)'
            borderColor='linear-gradient(0deg, #2A4A50 0%, #209985 100%)'
            className={clsx('animate-login', isMobile && 'block-button')}
            loading={loading}
            width={245}
            height={50}
            mt={18}
          />
        </Box>
      </Stack>
    </Fragment>
  );
};

export default Login;
