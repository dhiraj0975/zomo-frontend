'use client';

import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Input from '@/components/Input/index';

import Button from '@/components/Button';
import { Form } from '@/styles/common';
import { useFormik } from 'formik';
import { BUTTON_TYPE, BUTTON_VARIANT_TYPE } from '@common/constants/defaults';
import * as Yup from 'yup';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { getLoginResponse, getUserMeta } from '@/utils/localStorage';
import useAuth from '@/contexts/useAuth';
import { dispatch } from '@/redux/store';
import {
  setAllPopupHandler,
  setLoginPopupFlag,
} from '@/redux/slices/commonSlice';
import { useTranslation } from '@/contexts/LangContext';
import useLangTranslation from '@/contexts/useLangTranslation';

const SpouseEmailUpdate = ({ close, closePopup, isReqired }: any) => {
  useLangTranslation({
    menu: ['Dashboard'],
    sub_menu: {},
    common: ['SpouseEmail'],
  });
  const { addUpdateQuery } = useApiQueries();
  const { pluginSetup, user, companySettings } = useAuth();
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const serverErrorToast = useServerToast();
  const userMeta = getUserMeta();
  const loginData = getLoginResponse();
  const [openModel, setopenModel] = useState(false);

  const validationSchema = Yup.object({
    spouseEmail: Yup.string()
      .email('Please provide a valid email address')
      .required('Email is required')
      .test('email', 'Please Enter a new email address', function (value) {
        return value !== userMeta?.email;
      })
      .test(
        'has-dot-com',
        'Please provide a valid email address',
        function (value) {
          return value ? value.includes('.com') : false;
        }
      ),
  });

  const localClear = () => {
    loginData.editEmailSpaouse
      ? (loginData.editEmailSpaouse = 0)
      : loginData.editEmailSpaouse
      ? (loginData.editEmailSpaouse = 0)
      : (loginData.editEmailSpaouse = 0);
    localStorage.setItem('user_data', JSON.stringify(loginData));
  };

  useEffect(() => {
    formik.setFieldValue('spouseEmail', userMeta?.email);
  }, []);

  const formik = useFormik({
    initialValues: {
      spouseEmail: '',
    },
    validationSchema,
    onSubmit: async (values: any) => {
      setLoading(true);
      try {
        const response = await addUpdateQuery(
          '/user/update',
          {
            id: userMeta?.id,
            email: values?.spouseEmail,
            user_id: user?.id,
            org_id: user?.org_id,
          },
          'put'
        );

        if (response?.data?.success === 1) {
          successToast(t('Email address successfully saved'));
          pluginSetup(user?.org_id, user, companySettings);
          setLoading(false);
          localClear();
          dispatch(setLoginPopupFlag(false));
          dispatch(setAllPopupHandler(true));

          closePopup();
        } else {
          errorToast(response?.data?.message);
          setLoading(false);
        }
      } catch (error) {
        setLoading(false);
        serverErrorToast(error);
      }
    },
  });

  const handleCancel = () => {
    if (isReqired === 1) {
      formik.resetForm();
      close();
      dispatch(setLoginPopupFlag(false));
    } else {
      setopenModel(true);
      localClear();
      close();
      dispatch(setLoginPopupFlag(false));
      pluginSetup(user?.org_id, user, companySettings);
    }
  };

  return (
    <div>
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Box
          display={'flex'}
          flexDirection={'column'}
          justifyContent={'center'}
        >
          <Typography variant='h2' fontWeight={500} textAlign='center' mb={3}>
            {t('Update Your Email Address')}
          </Typography>
          <Input
            formik={formik}
            name='spouseEmail'
            type='email'
            placeHolder='Enter a email addresss'
            required
            height={56}
          />
          <Typography
            color='var(--error-text-color)'
            mb={'16px'}
            textAlign='left'
            mt={'10px'}
          >
            {`(${t(
              'This email address will be used for wellness program related emails'
            )})`}
          </Typography>
          <Box mt={1} textAlign='center'>
            <Button
              className='outline-primary'
              onClick={handleCancel}
              width={79}
              text={isReqired === 1 ? 'Cancel' : 'Close'}
              mr={10}
            />
            <Button
              type={BUTTON_TYPE.SUBMIT}
              loading={loading}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Update Now'
              width={81}
            />
          </Box>
        </Box>
      </Form>
    </div>
  );
};

export default SpouseEmailUpdate;
