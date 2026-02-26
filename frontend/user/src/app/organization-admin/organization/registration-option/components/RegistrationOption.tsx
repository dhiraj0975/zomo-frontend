import { useApiQueries } from '@/api';
import Button from '@/components/Button';
import ControlledCheckbox from '@/components/CheckBox';
import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import Input from '@/components/Input';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import RadioButton from '@/components/RadioButton';
import useAuth from '@/contexts/useAuth';
import { allUserResetPassword } from '@/redux/actions/authActions/auth';
import { organizationCheckList } from '@common/mocks/organizations';
import { useErrorToast } from '@/utils/serverError';
import React, { Fragment, useState } from 'react';
import { useTranslation } from '@/contexts/LangContext';

const RegistrationOption = ({ formik }: any) => {
  const { t } = useTranslation();
  const { addUpdateQuery } = useApiQueries();
  const { user } = useAuth();
  const [resetPasswordLoading, setResetPasswordLoading] = useState(false);
  const [resetPassModal, setResetPassModal] = useState(false);
  const successToast = useErrorToast('success');
  const serverErrorToast = useErrorToast('error');

  const handleResetPassword = async () => {
    setResetPasswordLoading(true);
    const res = await allUserResetPassword(addUpdateQuery, {
      code: user.membership_code,
    });
    if (res?.success === 1) {
      successToast(res.message);
      setResetPassModal(false);
    } else {
      serverErrorToast(res);
    }
    setResetPasswordLoading(false);
  };

  const handleClose = () => {
    setResetPassModal(false);
  };
  return (
    <Fragment>
      {resetPassModal && (
        <ConfirmationModal
          openModal={resetPassModal}
          title='Reset Password'
          loading={resetPasswordLoading}
          toggle={handleClose}
          description='Are you sure that you want to reset password for all users?'
          action={() => {
            handleResetPassword();
          }}
        />
      )}
      <RadioButton
        formik={formik}
        name='allow_username'
        label={t(
          'Options For Username',
          'Select registration options for username'
        )}
        list={organizationCheckList?.registrationOptionRadio}
        size={'small'}
        value={formik?.values?.allow_username?.value}
        isObject={true}
      />
      <RadioButton
        formik={formik}
        name='lock_username'
        label={t('Option Below', 'Select from the option below')}
        list={organizationCheckList?.registrationOptionBelowRadio}
        size={'small'}
        value={formik?.values?.lock_username?.value}
        isObject={true}
      />
      <RadioButton
        formik={formik}
        name='first_login_by'
        label={t(
          'First Time Login By',
          'Select the option first time login by'
        )}
        list={organizationCheckList?.registrationOptionFirstLoginBy}
        size={'small'}
        value={formik?.values?.first_login_by?.value}
        isObject={true}
      />
      <Input
        formik={formik}
        name='pre_first_login_by'
        label={t('First Time Login', 'Add prefix for first time login')}
      />
      <ControlledCheckbox
        formik={formik}
        name='block_email'
        label='Check to block email for this Organization.'
        tooltip={false}
      />
      <CheckBoxGroup
        list={formik?.values?.allow_password}
        onClick={(newList: any) =>
          formik.setFieldValue('allow_password', newList)
        }
      />
      <Button
        onClick={() => {
          setResetPassModal(true);
        }}
        loading={resetPasswordLoading}
        text='Click Here To Reset All Users Password.'
        minwidth={'fit-content'}
      />
      <ControlledCheckbox
        formik={formik}
        name='reset_password_mandatory'
        label='Password Reset Mandatory For All New Users'
        tooltip={false}
      />
    </Fragment>
  );
};

export default RegistrationOption;
