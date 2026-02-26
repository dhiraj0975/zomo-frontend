import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Input from '@/components/Input/index';
import Button from '@/components/Button';
import { Form } from '@/styles/common';
import { useFormik } from 'formik';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import * as Yup from 'yup';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
} from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import { useRouter } from 'next/navigation';
import { NAVBAR_ROUTE, ORG_ROUTE } from '@/utils/routeConstant';
import { dispatch, RootState, useSelector } from '@/redux/store';
import { setProfileData } from '@/redux/slices/userProfileSlice';
import { getUserMeta } from '@/utils/localStorage';
import { useTranslation } from '@/contexts/LangContext';
import { checkRole } from '@common/helpers/defaults';

const ChangeUser = () => {
  const { addUpdateQuery } = useApiQueries();
  const { profileData } = useSelector((state: RootState) => state.userProfile);
  const { userRole, user } = useAuth();
  const { t } = useTranslation();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errotToast = useErrorToast('error');
  const [loading, setLoading] = useState(false);
  const { updateUserProfile } = useAuth();

  const validationSchema = Yup.object().shape({
    CurrentUsername: Yup.string()
      .required('Current Username is required')
      .min(3, 'Current Username must be at least 3 characters long.')
      .max(61, 'Current Username must be less than 61 characters long.')
      .matches(
        /^[a-zA-Z0-9_-]+$/,
        'Only alphabets (a-z, A-Z), numbers (0-9), underscore (_) and hyphen (-) are allowed'
      )
      .test(
        'is-correct-username',
        'The current username you entered is incorrect.',
        function (value) {
          return value === profileData?.username;
        }
      ),

    NewUsername: Yup.string()
      .required('New Username is required')
      .min(3, 'New Username must be at least 3 characters long.')
      .max(61, 'New Username must be less than 61 characters long.')
      .matches(
        /^[a-zA-Z0-9_-]+$/,
        'Only alphabets (a-z, A-Z), numbers (0-9), underscore (_) and hyphen (-) are allowed'
      )
      .notOneOf(
        [Yup.ref('CurrentUsername')],
        'New Username and Current Username should not be the same.'
      ),
  });

  const formik = useFormik({
    initialValues: {
      CurrentUsername: user?.username || EMPTY_STRING,
      NewUsername: EMPTY_STRING,
    },
    enableReinitialize: false,
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        // API Call
        const useerChangeRes: any = await addUpdateQuery(
          '/user/reset-username',
          {
            username: values?.NewUsername,
            id: profileData?.id,
            user_id: user?.id,
            org_id: user?.org_id,
          }
        );

        if (useerChangeRes?.data?.success === 1) {
          successToast(useerChangeRes?.data?.message);
          setLoading(false);
          const userData = getUserMeta();
          updateUserProfile({
            ...userData,
            username: values?.NewUsername,
          });
          dispatch(
            setProfileData({ ...profileData, username: values?.NewUsername })
          );
        } else {
          serverErrorToast(useerChangeRes?.data);
          setLoading(false);
        }
      } catch (error) {
        setLoading(false);
        serverErrorToast(error);
      }
    },
  });
  const handleCancel = () => {
    router.push(
      checkRole([ROLE.ORGANIZATION_ADMIN, ROLE.CHAMPION], userRole)
        ? ORG_ROUTE.DASHBOARD
        : NAVBAR_ROUTE.DASHBOARD
    );
    setLoading(false);
  };

  return (
    <Form onSubmit={formik.handleSubmit} noValidate>
      <Box sx={{ flexGrow: 1 }}>
        <Grid container flexDirection='column' spacing={2} mt={3}>
          <Grid size={{ md: 6, sm: 6, xs: 12 }}>
            <Input
              formik={formik}
              name='CurrentUsername'
              label={t('Current Username')}
              maxLength={60}
              required
            />
          </Grid>
          <Grid size={{ md: 6, sm: 6, xs: 12 }}>
            <Input
              formik={formik}
              name='NewUsername'
              label={t('New Username')}
              maxLength={60}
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
          text={'Save Changes'}
          formik={formik}
          effect='progress'
          width={119}
          mr={10}
        />
        <Button
          className='outline-primary'
          onClick={handleCancel}
          text={'Cancel'}
        />
      </Box>
    </Form>
  );
};

export default ChangeUser;
