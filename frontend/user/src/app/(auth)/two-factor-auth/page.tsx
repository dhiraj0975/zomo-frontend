'use client';

import { useEffect, useState } from 'react';
import CardStyled from '@/components/Card';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import useMediaQuery from '@mui/material/useMediaQuery';
import _map from 'lodash/map';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import TwoFAMainPage from './twoFAAllSteps/TwoFAMainPage';
import { useRouter, useSearchParams } from 'next/navigation';
import TwoFANumberOtp from './twoFAAllSteps/TwoFANumberOtp';
import Auntheticationverification from './twoFAAllSteps/Auntheticationverification';
import TwoFAPassKey from './twoFAAllSteps/TwoFAPassKey';
import Button from '@/components/Button';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import { Form } from '@/styles/common';
import { BUTTON_TYPE, EMPTY_STRING } from '@common/constants/defaults';
import { countryWithFlagList } from '@common/mocks/countryWithFlag';
import TwoFAEmailVerify from './twoFAAllSteps/TwoFAEmailVerify';

const TwoFactorAuth = () => {
  const isLargDesktop = useMediaQuery(SCREEN_SOLUTION.LARGE_DESKTOP);
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const currentStep = searchParams.get('selectType') || 0;
  const [authSteps, setAuthSteps] = useState<number>(Number(currentStep));
  const [verifySteps, setVerifySteps] = useState<boolean>(false);
  const [showOtpStep, setShowOtpStep] = useState(false);

  useEffect(() => {
    if (authSteps !== Number(currentStep)) {
      setAuthSteps(Number(currentStep));
    }
    setVerifySteps(false);
    setShowOtpStep(false);
  }, [currentStep]);

  const handleBack = (key: number) => {
    setAuthSteps(key);
    setVerifySteps(false);
    setShowOtpStep(false);
    formik.resetForm();
  };
  const message = verifySteps
    ? 'Passkey Created'
    : authSteps === 3
    ? 'Simplify your sign-in'
    : '2-Step Verification';

  const [initialValues] = useState({
    aunthotp: EMPTY_STRING,
    countryCode: countryWithFlagList[30],
    phoneNumber: '',
    checkAll: false,
    email: '',
    aunthOtpCode: EMPTY_STRING,
    numberOtpCode: EMPTY_STRING,
    emailOtpCode: EMPTY_STRING,
  });

  const validationSchema = Yup.object().shape({
    aunthotp:
      authSteps === 1
        ? Yup.string()
            .length(6, 'Authentication code must be exactly 6 digits.') // Ensures exactly 6 digits
            .matches(
              /^\d{6}$/,
              'Authentication code must contain only numbers.'
            )
            .required('Authentication code is required.')
        : Yup.string().notRequired(),
    aunthOtpCode:
      authSteps === 1 && showOtpStep === true
        ? Yup.string()
            .length(6, 'Code must be exactly 6 digits.') // Ensures exactly 6 digits
            .matches(/^\d{6}$/, 'Code must contain only numbers.') // Ensures only numbers
            .required('Code is required.')
        : Yup.string().notRequired(),

    countryCode:
      authSteps === 2
        ? Yup.object().required('Country code is required')
        : Yup.object().notRequired(),

    phoneNumber:
      authSteps === 2
        ? Yup.string().required('Phone number is required')
        : Yup.object().notRequired(),
    numberOtpCode:
      authSteps === 2 && showOtpStep === true
        ? Yup.string()
            .length(6, 'Code must be exactly 6 digits.') // Ensures exactly 6 digits
            .matches(/^\d{6}$/, 'Code must contain only numbers.') // Ensures only numbers
            .required('Code is required.')
        : Yup.string().notRequired(),
    email:
      authSteps === 4
        ? Yup.string()
            .email('Invalid email address')
            .required('Email is required')
            .matches(/^(.*\.com|.*\.org)$/, 'Invalid email address')
        : Yup.string().notRequired(),
    emailOtpCode:
      authSteps === 4 && showOtpStep === true
        ? Yup.string()
            .length(6, 'Code must be exactly 6 digits.') // Ensures exactly 6 digits
            .matches(/^\d{6}$/, 'Code must contain only numbers.') // Ensures only numbers
            .required('Code is required.')
        : Yup.string().notRequired(),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      const props = {
        aunthotp: values?.aunthotp,
        countryCode: values?.countryCode?.code,
        phoneNumber: values?.phoneNumber,
        checkAll: values?.checkAll,
        email: values?.email,
        aunthOtpCode: values?.aunthOtpCode,
        numberOtpCode: values?.numberOtpCode,
        emailOtpCode: values?.emailOtpCode,
      };
      if (authSteps === 3) {
        setVerifySteps(true);
        return null;
      }
      setLoading(true);
      if (values) {
        setShowOtpStep(true);
        setLoading(false);
      }
      try {
      } catch (error) {}
    },
  });

  const renderAuthSteps = () => {
    switch (authSteps) {
      case 1:
        return (
          <Auntheticationverification
            formik={formik}
            showOtpStep={showOtpStep}
          />
        );
      case 2:
        return <TwoFANumberOtp formik={formik} showOtpStep={showOtpStep} />;
      case 3:
        return <TwoFAPassKey formik={formik} showOtpStep={showOtpStep} />;
      case 4:
        return <TwoFAEmailVerify formik={formik} showOtpStep={showOtpStep} />;
      default:
        return <TwoFAMainPage authSteps={(key: number) => handleBack(key)} />;
    }
  };

  return (
    <Box
      sx={{
        maxWidth: { xs: '100%', sm: '960px', md: '960px', lg: '1600px' },
        minWidth: { xs: '100%', sm: '100%', md: '100%', lg: '1600px' },
        width: '100%',
        minHeight: { xs: '100%', md: '100%', lg: '717px' },
        overflow: 'auto',
        position: 'relative',
      }}
    >
      <CardStyled
        mb={'0'}
        backgroundColor={'#1B343A'}
        p={isMobile ? '20px' : isLargDesktop ? '80px' : '40px'}
        width='inherit'
        minHeight='inherit'
      >
        <Grid
          container
          spacing={{ xs: 2, md: 1, lg: 11.25 }}
          justifyContent='center'
          alignItems='flex-start'
        >
          <Grid size={{ xs: 12, md: 6 }}>
            <Stack maxWidth='40.375' width='100%'>
              <Typography
                fontSize={{ xs: '2.5rem', md: '4.125rem' }}
                color='white'
                lineHeight={1}
                fontWeight={400}
              >
                {message}
              </Typography>
              {authSteps === 3 ? null : (
                <Typography
                  variant='body1'
                  color='#D6E4E7'
                  lineHeight={1.5}
                  mt={2}
                >
                  {`To help keep your account safe, Zomo Health wants to make sure it’s really you trying to sign in`}
                </Typography>
              )}
              <Typography
                variant='body1'
                color='#D6E4E7'
                mt={{ xs: '1.5rem', md: '2.125rem' }}
                display='flex'
                alignItems='center'
                gap={1.5}
              >
                <AccountCircleIcon
                  sx={{ width: '1.75rem', height: '1.75rem' }}
                />
                {`abcxyz@zomohealth.com`}
              </Typography>
            </Stack>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Form onSubmit={formik.handleSubmit}>
              <Stack>{renderAuthSteps()}</Stack>
              {authSteps !== 0 ? (
                <Stack direction='row' spacing={2} justifyContent={'flex-end'}>
                  <Button
                    className='outline-primary'
                    onClick={() => {
                      setAuthSteps(0);
                      router.push(`/two-factor-auth`);
                    }}
                    text='Try another way'
                    HoverbgColor='var(--primary-button-background-color)'
                    HoverColor='white'
                    width={143}
                  />
                  {!showOtpStep ? (
                    <Button
                      type={BUTTON_TYPE.SUBMIT}
                      loading={loading}
                      text={[2, 4].includes(authSteps) ? 'Send' : 'Next'}
                      width={66}
                      ml={10}
                    />
                  ) : (
                    <Button
                      type={BUTTON_TYPE.SUBMIT}
                      loading={loading}
                      text='Continue'
                      effect='progress'
                      width={66}
                      ml={10}
                    />
                  )}
                </Stack>
              ) : null}
            </Form>
          </Grid>
        </Grid>
      </CardStyled>
    </Box>
  );
};

export default TwoFactorAuth;
