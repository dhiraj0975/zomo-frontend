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
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { getLoginResponse, getUserMeta } from '@/utils/localStorage';
import ConfirmationModal from '../Modal/ConfirmtionModal';
import useAuth from '@/contexts/useAuth';
import { dispatch } from '@/redux/store';
import {
  setAllPopupHandler,
  setLoginPopupFlag,
} from '@/redux/slices/commonSlice';

const ChangeUsernamePassword = ({ close, userData, popupClose }: any) => {
  const { addUpdateQuery } = useApiQueries();
  const { pluginSetup, user, companySettings } = useAuth();
  const [loading, setLoading] = useState(false);
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const userMeta = getUserMeta();
  const logInData = getLoginResponse();
  const [confermationModal, setConfermationModal] = useState(false);
  const [confirlLoading, setconfirlLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      username: '',
      password: '',
    },
    validationSchema: Yup.object({
      username: Yup.string()
        .min(3, 'Username must be at least 3 characters long.')
        .max(61, 'Username must be less than 61 characters long.')
        .matches(/^\S*$/, 'Spaces not allowed in the username.')
        .matches(
          /^[a-zA-Z0-9_-]+$/,
          'Only alphabets (a-z, A-Z), numbers (0-9), underscore (_) and hyphen (-) are allowed'
        )
        .notOneOf(
          [userData?.user_meta?.username],
          'New Username and Current Username should not be the same.'
        )
        .required('Username is required.'),

      password: Yup.string()
        .min(8, 'Passwords must be at least 8 characters long.')
        .max(255, 'Passwords must be at most 255 characters long.')
        .matches(/^\S*$/, 'Spaces not allowed in the password.') // No spaces allowed
        .required('Password is required.'),
    }),

    onSubmit: async (values) => {
      setLoading(true);
      try {
        const response = await addUpdateQuery(
          '/user/update',
          {
            id: userMeta?.id,
            username: values?.username,
            new_password: values?.password,
            popup_status: 1,
            user_id: user?.id,
            org_id: user?.org_id,
          },
          'put'
        );

        if (response?.data?.success === 1) {
          successToast(response?.data?.message);
          pluginSetup(user?.org_id, user, companySettings);

          // change the editEmailPassword status to 0 in local storage in user_data
          const userMeta = getUserMeta();
          userMeta.editEmailPassword
            ? (userMeta.editEmailPassword = 0)
            : userMeta.editEmailPassword
            ? (userMeta.editEmailPassword = 0)
            : (userMeta.editEmailPassword = 0);
          dispatch(setLoginPopupFlag(false));
          localStorage.setItem('user_data', JSON.stringify(userMeta));
          dispatch(setAllPopupHandler(true));

          popupClose();
        } else {
          serverErrorToast(response?.data?.message);
        }
      } catch (error) {
        serverErrorToast(error);
      } finally {
        setLoading(false);
      }
    },
  });

  const handleCancel = () => {
    setConfermationModal(true);
  };

  return (
    <div>
      <ConfirmationModal
        description='Are you sure you want to cancel, you will be logged out?'
        openModal={confermationModal}
        action={() => {
          setconfirlLoading(true);
          close(userMeta?.email);
        }} // confirm button
        toggle={() => setConfermationModal(false)} // cancel button
        loading={confirlLoading}
        buttonName='Cancel'
      />

      <Form onSubmit={formik.handleSubmit}>
        <Box>
          <Typography variant='h2' fontWeight={500} mb={2} textAlign='center'>
            {logInData?.title}
          </Typography>
        </Box>
        <Box mb={2}>
          <Input
            formik={formik}
            placeHolder='Change/Reset Username'
            name='username'
            type='text'
            height='56px'
            required
          />
        </Box>
        <Box mb={2}>
          <Input
            formik={formik}
            placeHolder='Change/Reset Password'
            name='password'
            type='password'
            height='56px'
            isPassword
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

export default ChangeUsernamePassword;
