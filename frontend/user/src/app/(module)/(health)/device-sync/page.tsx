'use client';

// Libraries
import React, { useState, useEffect } from 'react';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';

// Common Components
import CardStyled from '@/components/Card';
import Button from '@/components/Button';
import Input from '@/components/Input/index';
import { Form } from '@/styles/common';
import { useTranslation } from '@/contexts/LangContext';
import useLangTranslation from '@/contexts/useLangTranslation';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import UserContainer from '@/components/Container/userContainer';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';

// Contexts
import useAuth from '@/contexts/useAuth';

// Utils
import { BUTTON_TYPE, SCREEN_SOLUTION, NULL } from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  setUsernameSession,
  getUsernameSession,
  removeUsernameSession,
} from '@/utils/localStorage';

// API
import { useApiQueries } from '@/api';

// Icons
import {
  AppleHealthIcon,
  DeviceSynIcon,
  FitBitIcon,
  GoogleFitIcon,
} from './Svgs';

const DeviceSync = () => {
  useLangTranslation({
    menu: ['DeviceSync'],
    sub_menu: {
      DeviceSync: ['DeviceSync'],
    },
  });
  const { getOneQuery, addUpdateQuery, deleteQuery } = useApiQueries();

  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const isTablet = useMediaQuery(SCREEN_SOLUTION.TABLET);

  const { t } = useTranslation();
  const { user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const { matchedTitlesMap } = NavbarMenuFilter();
  const successToast = useErrorToast('success');

  const authorizedCode: any = searchParams.get('code');

  const [loading, setLoading] = useState(false);
  const [authorizedUserDetails, setAuthorizedUserDetails] = useState<any>(NULL);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const [initialValues] = useState<any>({
    email: '',
  });

  // Function to set the authorized user details if already present
  const setAuthorizedUser = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/tracker/authorized-users/get-one',
        { user_id: user?.id }
      );
      if (response?.data?.data) {
        formik.setFieldValue('email', response?.data?.data?.username);
        setAuthorizedUserDetails(response?.data?.data);
        return setLoading(false);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const resetAll = () => {
    removeUsernameSession();
    router.push('/device-sync');
  };

  // Function to create an authorized user if the code is present
  const createAuthorizedUser = async () => {
    const username = getUsernameSession();
    setLoading(true);
    try {
      const response: any = await addUpdateQuery(
        '/tracker/authorized-users/create',
        {
          username,
          code: authorizedCode,
        }
      );
      if (response?.data?.data) {
        successToast(response?.data?.message);
        formik.setFieldValue('email', response?.data?.data?.username);
        setAuthorizedUserDetails(response?.data?.data);
        resetAll();
        return setLoading(false);
      }
      resetAll();
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      resetAll();
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (authorizedCode) {
      createAuthorizedUser();
    } else {
      setAuthorizedUser();
    }
  }, []);

  // Function to delete the authorized user
  const deleteAuthorizedUser = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery(
        '/tracker/authorized-users/delete',
        { id: authorizedUserDetails?.id }
      );
      if (response?.data?.success) {
        formik.resetForm();
        successToast(response?.data?.message);
        setLoading(false);
        return setAuthorizedUserDetails(NULL);
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const validationSchema = Yup.object().shape({
    email: Yup.string()
      .email('Invalid email address')
      .matches(
        /^(?![_\.]+)([a-zA-Z0-9]+[a-zA-Z0-9._%+-]{0,63})(?<![_\.])@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        'Invalid email format'
      )
      .required('Email is required'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      if (authorizedUserDetails)
        return setDeleteConfirmationModal(!deleteConfirmationModal);
      // If the user is not authorized, proceed to get authorization
      setLoading(true);
      try {
        const response: any = await addUpdateQuery(
          '/tracker/authorized-users/get-authorization',
          {
            username: values?.email,
          }
        );
        if (response.data.data) {
          setUsernameSession(values?.email);
          window.location.href = response.data.data;
          return setLoading(false);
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
    <UserContainer
      pageTitle={'Fitbit Sync'}
      plugin={['Deviceconfigurations', 'Trackers']}
    >
      <DeleteConfirmationModal
        openModal={deleteConfirmationModal}
        content='Are you sure you want to disconnect your Fitbit account?'
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteAuthorizedUser}
      />
      <CardStyled
        p={'24px'}
        ModelTitle={t(
          `Devices Sync_${user?.org_id}`,
          matchedTitlesMap['Devices Sync'] || 'Fitbit Sync'
        )}
      >
        <Grid container spacing={2} margin={0}>
          <Grid size={{ xs: isMobile ? 12 : 6 }}>
            <Grid size={{ xs: isMobile ? 12 : 8.5 }}>
              <Typography variant='h1' fontWeight={600}>
                {t('Connect your fitbit account')}
              </Typography>
              <Typography
                mt={1}
                mb={{ xs: '15px', md: '15px' }}
                color='#828486'
                fontWeight={500}
              >
                {`${t('Please provide your email login for your')} ${t(
                  'Device'
                )} ${t('account and click on Sync to import your')} ${t(
                  'Device'
                )} ${t('log information')}`}
              </Typography>
              <Form onSubmit={formik.handleSubmit}>
                <Box marginBottom={1}>
                  <FitBitIcon fillColor={''} fillShirt={''} />
                </Box>
                <Input
                  formik={formik}
                  name='email'
                  type='email'
                  label='Email Address'
                  disabled={!!authorizedUserDetails}
                  mb={24}
                />
                <Button
                  type={BUTTON_TYPE.SUBMIT}
                  loading={loading}
                  text={authorizedUserDetails ? 'Disconnect' : 'Sync Fitbit'}
                  width={119}
                  mr={10}
                />
              </Form>
            </Grid>
            <Grid>
              <Typography
                variant='h1'
                fontWeight={600}
                mt={{ xs: '24px', md: '32px' }}
                mb={'20px'}
              >
                {t('We Support App')}
              </Typography>
              <Stack
                direction='row'
                alignItems='center'
                columnGap={{ xs: 1, md: 2 }}
                rowGap={{ xs: 1, md: 4 }}
                flexWrap={'wrap'}
              >
                <AppleHealthIcon fillColor={''} fillShirt={''} />
                <Box display='flex' alignItems='center' gap={1}>
                  <Image
                    src='/images/icons/health_connect.png'
                    alt='Health Connect'
                    width={55}
                    height={55}
                  />
                  <Typography
                    fontSize={'14px'}
                    fontWeight={500}
                    color='#828486'
                  >
                    {`Health Connect`}
                  </Typography>
                </Box>
                <GoogleFitIcon fillColor={''} fillShirt={''} />
                <FitBitIcon fillColor={''} fillShirt={''} />
              </Stack>
            </Grid>
          </Grid>
          <Grid
            display={isTablet || isMobile ? 'none' : ''}
            size={{ xs: 12, sm: 3 }}
            sx={{
              display: isMobile ? 'none' : 'block',
              textAlign: 'center',
            }}
          >
            <DeviceSynIcon
              fillColor={'var(--primary-button-back-opacity)'}
              fillShirt={'var(--primary-button-background-color)'}
            />
          </Grid>
        </Grid>
      </CardStyled>
    </UserContainer>
  );
};

export default DeviceSync;
