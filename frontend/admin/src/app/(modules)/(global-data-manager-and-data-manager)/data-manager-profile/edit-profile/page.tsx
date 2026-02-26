'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import _find from 'lodash/find';
import _includes from 'lodash/includes';

// Common Components
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import File from '@/components/Input/file';
import UploadedFileView from '@/components/UploadedFileView';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';

// Utils
import ROLE from '@common/constants/roles';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  validEmail,
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  SUPPORTED_IMAGE_EXTENSIONS,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { dataManagerMyProfile } from '@/utils/breadcrumbList';
import { isBase64 } from '@common/helpers/document';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { userCheckList } from '@common/mocks/users';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setTimezonesList } from '@/redux/slices/commonSlice';

// Hook
import useAuth from '@/contexts/useAuth';

// API
import { useApiQueries } from '@/api';

const MyProfile = () => {
  const { getDetails, getListQuery, addUpdateQuery } = useApiQueries();

  const router = useRouter();
  const { user, userRole, updateProfile } = useAuth();

  const isGlobalDataManager = _includes([ROLE.GLOBAL_DATA_MANAGER], userRole);
  useBreadcrumb('Manager Profile', dataManagerMyProfile(isGlobalDataManager));
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const dispatch = useDispatch();
  const { isLoading, timezonesList } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [profileImageLoading, setProfileImageLoading] = useState(true);
  const [settingId, setSettingId] = useState(NULL);
  const [initialValues, setInitialValues] = useState<any>({
    memberID: EMPTY_STRING,
    username: EMPTY_STRING,
    profileImage: NULL,
    firstName: EMPTY_STRING,
    middleName: EMPTY_STRING,
    lastName: EMPTY_STRING,
    gender: userCheckList?.gender[0],
    email: EMPTY_STRING,
    personalEmail: EMPTY_STRING,
    cellPhone: EMPTY_STRING,
    timezone: timezonesList[0],
  });

  const setValues = (data: any) => {
    const newInitialValues = {
      memberID: data?.code || EMPTY_STRING,
      username: data?.username || EMPTY_STRING,
      profileImage: !isBase64(data?.profile_image)
        ? data?.profile_image
          ? {
              file: NULL,
              uploadedFileView: `${data?.profile_image}?${Date.now()}`,
            }
          : NULL
        : NULL,
      firstName: data?.first_name || EMPTY_STRING,
      middleName: data?.middle_name || EMPTY_STRING,
      lastName: data?.last_name || EMPTY_STRING,
      gender:
        _find(userCheckList?.gender, { value: data?.gender }) ||
        userCheckList?.gender[0],
      email: data?.email || EMPTY_STRING,
      personalEmail: data?.p_email || EMPTY_STRING,
      cellPhone: data?.settings?.cphone || EMPTY_STRING,
      timezone: data?.timezone || timezonesList[0],
    };
    setInitialValues(newInitialValues);
    setSettingId(data?.settings?.id);
  };

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getDetails('/user/get-profile');
      if (response?.data?.success) {
        setValues(response?.data?.data);
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    username: Yup.string()
      .min(8, 'Username must be at least 8 characters long')
      .max(50, 'Username must be less than 50 characters long.')
      .required('Username is required.'),
    firstName: Yup.string().required('First name is required.'),
    lastName: Yup.string().required('Last name is required.'),
    email: Yup.string()
      .matches(validEmail, 'Please enter a valid email address.')
      .required('Email is required.')
      .test(
        'is-email',
        'Email cannot be the same as personal email',
        (value, context) => {
          const { personalEmail } = context.parent;
          return value !== personalEmail;
        }
      ),
    personalEmail: Yup.string()
      .matches(validEmail, 'Please enter a valid email address.')
      .test(
        'is-personal-email',
        'Personal email cannot be the same as email',
        (value, context) => {
          const { email } = context.parent;
          return value !== email;
        }
      ),
  });

  const showMessage = () => {
    successToast('Profile has been updated successfully.');
    setButtonLoading(false);
  };

  const setUpdatedProfile = (values: any, profileImage: string) => {
    const newData = {
      ...user,
      profile_image: profileImage || user?.profile_image,
      full_name: `${values?.firstName} ${values?.lastName}`,
      gender:
        _find(userCheckList?.gender, {
          value: values?.gender,
        }) || userCheckList?.gender[0],
      email: values?.email,
      timezone: values?.timezone,
    };
    updateProfile(newData);
    showMessage();
  };

  const createUserSetting = async (values: any, profileImage: string) => {
    const requestData = {
      cphone: values?.cellPhone,
    };
    try {
      const response: any = await addUpdateQuery(
        '/user/settings/update',
        {
          id: settingId,
          user_id: user?.id,
          ...requestData,
        },
        'put'
      );
      if (response?.data?.success) {
        return setUpdatedProfile(values, profileImage);
      }
      setButtonLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      setButtonLoading(true);
      let data: any = new FormData();
      data.append('id', user?.id);
      if (values?.username) data.append('username', values?.username);
      if (values?.profileImage?.file) {
        data.append('profile_image', values?.profileImage?.file);
      } else {
        if (!values?.profileImage) {
          data.append('profile_image', EMPTY_STRING);
        }
      }
      data.append('first_name', values?.firstName);
      data.append('middle_name', values?.middleName);
      data.append('last_name', values?.lastName);
      data.append('gender', values?.gender?.value);
      data.append('email', values?.email);
      data.append('p_email', values?.personalEmail);
      data.append('timezone', values?.timezone?.timezone_name);
      try {
        const response: any = await addUpdateQuery('/user/update', data, 'put');
        if (response?.data?.success) {
          return createUserSetting(values, response?.data?.data?.profile_image);
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title='Profile Information' description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>Profile Information</Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Save Changes'
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              loading={buttonLoading}
              width={136}
            />
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Cancel'
              backgroundColor='var(--color-button-background-secondary)'
              textColor='var(--color-button-text-secondary)'
              borderColor='var(--color-button-background-secondary)'
              onClick={() =>
                router.push(
                  isGlobalDataManager
                    ? '/global-data-manager-dashboard'
                    : '/data-manager-dashboard'
                )
              }
              width={85}
            />
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <Input
                formik={formik}
                type='text'
                name='memberID'
                label='User ID'
                marginBottom={15}
                disabled
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <Input
                formik={formik}
                type='text'
                name='username'
                label='Username'
                marginBottom={15}
                required
              />
            </Grid>
          </Grid>
          <File
            formik={formik}
            name='profileImage'
            label='Edit Profile Image'
            acceptFile={SUPPORTED_IMAGE_EXTENSIONS}
            message='(Type : JPG, PNG, or JPEG only)'
            fileSize={2}
            marginBottom={15}
          />
          <UploadedFileView
            show={
              formik?.values?.profileImage?.fileView ||
              formik?.values?.profileImage?.uploadedFileView
            }
            src={
              formik?.values?.profileImage?.fileView ||
              formik?.values?.profileImage?.uploadedFileView
            }
            alt='Company Logo'
            loading={profileImageLoading}
            setLoading={setProfileImageLoading}
            onClick={() => formik.setFieldValue('profileImage', NULL)}
            marginBottom={15}
          />
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Input
                formik={formik}
                type='text'
                name='firstName'
                label='First Name'
                marginBottom={15}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Input
                formik={formik}
                type='text'
                name='middleName'
                label='Middle Name'
                marginBottom={15}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Input
                formik={formik}
                type='text'
                name='lastName'
                label='Last Name'
                marginBottom={15}
                required
              />
            </Grid>
          </Grid>
          <RadioGroupButtons
            label='Gender'
            list={userCheckList?.gender}
            checked={formik?.values?.gender}
            onClick={(value: any) => formik.setFieldValue('gender', value)}
            marginBottom={2}
          />
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <Input
                formik={formik}
                type='text'
                name='email'
                label='Email'
                marginBottom={15}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <Input
                formik={formik}
                type='text'
                name='personalEmail'
                label='Personal Email'
                marginBottom={15}
              />
            </Grid>
          </Grid>
          <Input
            formik={formik}
            type='number'
            name='cellPhone'
            label='Cell Phone'
            maxLength={10}
            marginBottom={15}
          />
          <SelectBox
            list={timezonesList}
            formik={formik}
            name='timezone'
            label='Timezone'
            placeHolder='-Select Timezone-'
            onDropdownOpen={() => dispatch(setTimezonesList(getListQuery))}
            optionKey='timezone_name'
            loading={isLoading === 'timezones'}
            disableClearable
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  MyProfile,
  modulesAccess?.globalDataManagerAndDataManager?.manageProfile?.editProfile
);
