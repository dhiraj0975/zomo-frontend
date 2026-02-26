'use client';

import Button from '@/components/Button';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import { Fragment, useState } from 'react';
import Input from '@/components/Input/index';
import { Form } from '@/styles/common';
import {
  FaceBookIcon,
  InstaIcon,
  LinkdInIcon,
  TwitterIcon,
} from '@/images/module/profileModule';
import { BUTTON_TYPE, BUTTON_VARIANT_TYPE } from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import { useApiQueries } from '@/api';
import { NAVBAR_ROUTE, ORG_ROUTE } from '@/utils/routeConstant';
import { useRouter } from 'next/navigation';
import { dispatch, RootState, useSelector } from '@/redux/store';
import { useTranslation } from '@/contexts/LangContext';
import { checkRole } from '@common/helpers/defaults';
import { setProfileData } from '@/redux/slices/userProfileSlice';

const Social = () => {
  const { addUpdateQuery } = useApiQueries();
  const { profileData } = useSelector((state: RootState) => state.userProfile);
  const { initialize, userRole } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const serverErrorToast = useServerToast();
  const { t } = useTranslation();

  const formik = useFormik({
    initialValues: {
      linkin: profileData?.settings?.linkedin_link || '',
      Instagram: profileData?.settings?.instagram_link || '',
      twitter: profileData?.settings?.twitter_link || '',
      FaceBook: profileData?.settings?.facebook_link || '',
    },
    validationSchema: Yup.object({
      linkin: Yup.string().url('Invalid URL'),
      Instagram: Yup.string().url('Invalid URL'),
      twitter: Yup.string().url('Invalid URL'),
      FaceBook: Yup.string().url('Invalid URL'),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      setLoading(true);
      try {
        const resUserSetting = await addUpdateQuery(
          '/user/settings/update',
          {
            id: profileData?.settings?.id,
            user_id: profileData?.id,
            org_id: profileData?.org_id,
            facebook_link: values.FaceBook,
            twitter_link: values.twitter,
            instagram_link: values.Instagram,
            linkedin_link: values.linkin,
          },
          'put'
        );
        if (resUserSetting?.data?.success === 1) {
          successToast(resUserSetting?.data?.message);
          setLoading(false);
          dispatch(
            setProfileData({
              ...profileData,
              settings: {
                ...profileData?.settings,
                ...resUserSetting?.data?.data,
              },
            })
          );
        }
      } catch (errors) {
        errorToast('Please enter valid URL(s) for all fields.');
        return serverErrorToast(errors);
      } finally {
        setSubmitting(false);
      }
    },
  });
  const handleCancel = () => {
    router.push(
      checkRole([ROLE.ORGANIZATION_ADMIN, ROLE.CHAMPION], userRole)
        ? ORG_ROUTE.DASHBOARD
        : NAVBAR_ROUTE.DASHBOARD
    );
  };

  return (
    <Fragment>
      <Form onSubmit={formik.handleSubmit}>
        <Grid
          container
          flexDirection='column'
          spacing={{ md: 3, sm: 2, xs: 2 }}
          mt={3}
        >
          <Grid size={{ md: 6, sm: 6, xs: 12 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <LinkdInIcon fillColor={''} index={0} />
              <Input formik={formik} name='linkin' label='Enter Link' />
            </Box>
          </Grid>
          <Grid size={{ md: 6, sm: 6, xs: 12 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <InstaIcon fillColor={''} index={0} />
              <Input formik={formik} name='Instagram' label='Enter Link' />
            </Box>
          </Grid>
          <Grid size={{ md: 6, sm: 6, xs: 12 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <TwitterIcon fillColor={''} index={0} />
              <Input formik={formik} name='twitter' label='Enter Link' />
            </Box>
          </Grid>
          <Grid size={{ md: 6, sm: 6, xs: 12 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <FaceBookIcon fillColor={''} index={0} />
              <Input formik={formik} name='FaceBook' label='Enter Link' />
            </Box>
          </Grid>
        </Grid>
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
            onClick={handleCancel}
            text={'Cancel'}
          />
        </Box>
      </Form>
    </Fragment>
  );
};

export default Social;
