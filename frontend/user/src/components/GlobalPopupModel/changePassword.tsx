'use client';

import { useState } from 'react';
import Input from '@/components/Input/index';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import Typography from '@mui/material/Typography';
import { Form } from '@/styles/common';
import { useFormik } from 'formik';
import { BUTTON_TYPE } from '@common/constants/defaults';
import Button from '@/components/Button';
import * as Yup from 'yup';
import { useErrorToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';
import { getLoginResponse, getUserMeta } from '@/utils/localStorage';
import useAuth from '@/contexts/useAuth';
import ConfirmationModal from '../Modal/ConfirmtionModal';
import { dispatch } from '@/redux/store';
import {
  setAllPopupHandler,
  setLoginPopupFlag,
} from '@/redux/slices/commonSlice';
import { useTranslation } from '@/contexts/LangContext';

const ChangePassword = ({ close, popupClose }: any) => {
  const { addUpdateQuery } = useApiQueries();
  const { t } = useTranslation();
  const { pluginSetup, user, companySettings } = useAuth();
  // const { fetchActivePluginsdata, activeplugin } = NavbarMenuFilter();
  const [loading, setLoading] = useState(false);
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const [confermationModal, setConfermationModal] = useState(false);
  const userMeta = getUserMeta();
  const logInData = getLoginResponse();

  const closeModal = (closeBtn: boolean) => {
    if (companySettings?.reset_password_mandatory === 1 && closeBtn) {
      close();
      return;
    }

    pluginSetup(user?.org_id, user, companySettings);
    popupClose();
    // fetchActivePluginsdata();
    // activeplugin();
    logInData?.first_login_by
      ? (logInData.first_login_by = 0)
      : logInData.first_login_by
      ? (logInData.first_login_by = 0)
      : (logInData.first_login_by = 0);
    dispatch(setLoginPopupFlag(false));
    localStorage.setItem('user_data', JSON.stringify(logInData));
  };

  const formik = useFormik({
    initialValues: {
      newPasername: '',
      rePassword: '',
    },
    validationSchema: Yup.object({
      newPasername: Yup.string()
        .min(8, 'Passwords must be at least 8 characters long.')
        .max(255, 'Passwords must be at most 255 characters long.')
        .required('New password field is required.'),
      rePassword: Yup.string()
        .oneOf([Yup.ref('newPasername')], 'Passwords must match')
        .required('Re-enter password field is required.')
        .min(
          8,
          'Password and Re-enter Password must be at least 8 characters long.'
        )
        .max(
          255,
          'Password and Re-enter Password must be at most 255 characters long.'
        ),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      if (values?.newPasername !== values?.rePassword) {
        errorToast('Password does not match');
        setLoading(false);
        formik.resetForm();
        return;
      }
      try {
        const response = await addUpdateQuery(
          '/user/update',
          {
            id: userMeta?.id,
            new_password: values?.newPasername,
            user_id: user?.id,
            org_id: user?.org_id,
          },
          'put'
        );
        if (response?.data?.success === 1) {
          successToast(response?.data?.message);
          closeModal(false);
          dispatch(setAllPopupHandler(true));
        } else {
          errorToast(response?.data?.message);
        }
      } catch (error) {
        // Handle error
      } finally {
        setLoading(false);
      }
    },
  });
  const handleCancel = () => {
    companySettings?.reset_password_mandatory === 1
      ? setConfermationModal(true)
      : closeModal(true);
  };

  return (
    <div>
      <ConfirmationModal
        description='Are you sure you want to cancel, you will be logged out?'
        openModal={confermationModal}
        action={() => closeModal(true)} // confirm button
        toggle={() => setConfermationModal(false)} // cancel button
        buttonName='Cancel'
        width={650}
      />
      <Form onSubmit={formik.handleSubmit}>
        <Box>
          <Typography variant='h2' fontWeight={500} mb={2} textAlign='center'>
            {t(`Change Password`)}
          </Typography>
        </Box>
        <Box mb={2}>
          <Input
            formik={formik}
            placeHolder='New Password'
            name='newPasername'
            type='password'
            isPassword
            maxLength={255}
            required
            helperText={`(${t('minimum of 8 characters are required')})`}
          />
        </Box>

        <Box mb={2}>
          <Input
            formik={formik}
            placeHolder='Re-Enter Password'
            name='rePassword'
            type='password'
            isPassword
            minValue={8}
            required
          />
        </Box>
        <FormControl
          sx={{
            mt: 1.5,
            mb: 1.5,
            flexDirection: 'row',
            gap: 1.3,
            width: '100%',
            justifyContent: 'center',
            textAlign: 'center',
          }}
        >
          <Button
            className='outline-primary'
            onClick={handleCancel}
            text='Cancel'
            HoverbgColor='var(--primary-button-background-color)'
            HoverColor='white'
          />
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            text='Save Changes'
            formik={formik}
            effect='progress'
            width={131}
            mr={10}
          />
        </FormControl>
      </Form>
    </div>
  );
};

export default ChangePassword;
