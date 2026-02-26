'use client';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import React from 'react';
import _map from 'lodash/map';
import Input from '@/components/Input';
import ControlledCheckbox from '@/components/CheckBox';

const TwoFAEmailVerify = ({ formik, showOtpStep }: any) => {
  return (
    <Box
      sx={{
        minHeight: { xs: showOtpStep ? '230px' : '320px', md: '500px' },
      }}
    >
      <Stack>
        {!showOtpStep ? (
          <Typography fontSize='2rem' color='#D6E4E7' lineHeight={1}>
            2-Step Verification
          </Typography>
        ) : null}
        {!showOtpStep ? (
          <Typography fontSize='1.375rem' color='#D6E4E7' lineHeight={1} mt={2}>
            Get a verification code
          </Typography>
        ) : null}
        {!showOtpStep ? (
          <Typography fontSize='1rem' color='#D6E4E7' lineHeight={1.5} mt={2}>
            To get a verification code, first confirm the email address you
            added to
            <br />
            your account *****z@gmail.com
          </Typography>
        ) : null}

        {!showOtpStep ? (
          <Box mt={2}>
            <Input
              formik={formik}
              type='email'
              placeHolder='Enter Email'
              name='email'
              hideErrorMessage
              radius='8px'
              color='#fff'
            />
          </Box>
        ) : null}
        {showOtpStep ? (
          <Stack>
            <Typography fontSize='1rem' color='#D6E4E7' lineHeight={2} mb={2}>
              A text message with a 6-digit verification code was just sent to{' '}
              <br />
              exwhyzie@gmail.com
            </Typography>
            <Input
              formik={formik}
              type='number'
              placeHolder='Enter code'
              name={'emailOtpCode'}
              maxLength={6}
              hideErrorMessage
              radius='8px'
              color='#fff'
            />
          </Stack>
        ) : null}
        <Box mt={3.4}>
          <ControlledCheckbox
            formik={formik}
            name='checkAll'
            tooltip={false}
            label='Don’t ask again on this device'
          />
        </Box>
      </Stack>
    </Box>
  );
};

export default TwoFAEmailVerify;
