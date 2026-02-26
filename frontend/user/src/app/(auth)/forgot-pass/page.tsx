'use client';

// Libraries
import { Fragment } from 'react';

// Utils
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import useMediaQuery from '@mui/material/useMediaQuery';
import ForgotPassUserFormik from '../components/ForgotPassUserFormik';
import Typography from '@mui/material/Typography';

const ForgetPassword = () => {
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

  return (
    <Fragment>
      <Fragment>
        <Typography
          textAlign={isMobile ? 'left' : 'center'}
          fontSize={isMobile ? '22px' : '32px'}
          fontWeight={600}
          mb={isMobile ? '11px' : '13px'}
          color={isMobile ? 'var(--white-color)' : '#184942'}
        >
          Forgot Password?
        </Typography>
        <Typography
          fontSize={isMobile ? '14px' : '16px'}
          textAlign={isMobile ? 'left' : 'center'}
          color='#1A2932'
          mb={isMobile ? '27px' : '24px'}
        >
          Please enter your first name, last name, and e-mail/username or date
          of birth below to reset your password.
        </Typography>
        <ForgotPassUserFormik type='forgot_password' />
      </Fragment>
    </Fragment>
  );
};

export default ForgetPassword;
