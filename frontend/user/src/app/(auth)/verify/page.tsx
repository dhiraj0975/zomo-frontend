'use client';

// Libraries
import { Fragment } from 'react';
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';

// Common Components
import Button from '@/components/Button';
import { useRouter } from 'next/navigation';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import { useServerToast } from '@/utils/serverError';
import OTPInput from '@/components/OTPinput';
import Countdown from '@/components/OTPResend';
import clsx from 'clsx';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';

const VerifyPass = ({ email, VerifyOTP, resentOtp }: any) => {
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);
  const initialValues = {
    otp: '',
  };

  const validationSchema = Yup.object().shape({
    otp: Yup.string()
      .length(4, 'OTP must be 4 characters')
      .matches(/^\d+$/, 'OTP must contain only digits')
      .required('OTP is required'),
  });
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        if (values.otp == VerifyOTP) {
          router.push('reset-password');
          setLoading(false);
        } else {
          formik.setFieldError('otp', 'Invalid OTP');
          setLoading(false);
        }
      } catch (error) {
        setLoading(false);
        serverErrorToast(error);
      }
    },
  });
  const router = useRouter();

  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

  return (
    <Fragment>
      <Typography
        textAlign={isMobile ? 'left' : 'center'}
        fontSize={isMobile ? '22px' : '32px'}
        fontWeight={600}
        mb={isMobile ? '11px' : '13px'}
        color={isMobile ? 'var(--white-color)' : '#184942'}
      >
        Verification
      </Typography>
      <Typography
        textAlign={isMobile ? 'left' : 'center'}
        color='#1A2932'
        mb={isMobile ? '27px' : '24px'}
      >
        We have sent a verification code to
        {email ||
          (resentOtp && (
            <Typography
              textAlign={isMobile ? 'left' : 'center'}
              mt={1}
              fontSize={'20px'}
              fontWeight={600}
              mb={isMobile ? 0 : '30px'}
            >
              {email}
              {resentOtp}
            </Typography>
          ))}
      </Typography>
      <Stack
        component={'form'}
        onSubmit={formik.handleSubmit}
        noValidate
        width={{ xs: '100%', sm: '560px' }}
      >
        <OTPInput
          value={formik.values.otp}
          onChange={formik.handleChange('otp')}
        />
        <Box
          display='flex'
          flexDirection={'column'}
          justifyContent='center'
          mt={isMobile ? '66px' : '40px'}
        >
          <Countdown />
          <Button
            textColor='#fff'
            fontSize={18}
            weight={500}
            type={BUTTON_TYPE.SUBMIT}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Verify OTP'
            radius={100}
            backgroundColor='linear-gradient(0deg, #2A4A50 0%, #209985 100%)'
            borderColor='linear-gradient(0deg, #2A4A50 0%, #209985 100%)'
            className={clsx('animate-login', isMobile && 'block-button')}
            loading={loading}
            width='100%'
            height={50}
            mt={18}
          />
        </Box>
      </Stack>
    </Fragment>
  );
};

export default VerifyPass;
