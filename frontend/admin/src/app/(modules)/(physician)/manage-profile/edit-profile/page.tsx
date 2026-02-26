'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import moment from 'moment';
import _find from 'lodash/find';

// Common Components
import SingleButton from '@/components/CheckBox/singleButton';
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import DatePicker from '@/components/DatePicker';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import File from '@/components/Input/file';
import UploadedFileView from '@/components/UploadedFileView';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';
import ZipPostalCodeVerification from '@/components/ZipPostalCodeVerification';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  validEmail,
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  SUPPORTED_IMAGE_EXTENSIONS,
  EMPTY_STRING,
  NULL,
  EMPTY_ARRAY,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { managerProfileEditProfile } from '@/utils/breadcrumbList';
import { isBase64 } from '@common/helpers/document';
import {
  setDatePickerFormat,
  passDateFormatInRequest,
} from '@common/helpers/date';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { countryList } from '@common/mocks/defaults';
import { userCheckList } from '@common/mocks/users';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setTimezonesList } from '@/redux/slices/commonSlice';

// Hook
import useAuth from '@/contexts/useAuth';

// API
import { useApiQueries } from '@/api';

const physicianUserTypeList = [
  { id: 1, title: 'Physician' },
  { id: 4, title: 'Dentist' },
  { id: 24, title: 'Optometrist' },
];

const EditProfile = () => {
  const { getListQuery, getDetails, addUpdateQuery } = useApiQueries();

  const router = useRouter();
  const { user, updateProfile } = useAuth();

  useBreadcrumb('Manager Profile', managerProfileEditProfile);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const dispatch = useDispatch();
  const { isLoading, timezonesList } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [loading, setLoading] = useState(false);
  const [receiveInformation, setReceiveInformation] = useState(false);
  const [zipPostalCodeVerify, setZipPostalCodeVerify] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [profileImageLoading, setProfileImageLoading] = useState(true);
  const [settingId, setSettingId] = useState(NULL);
  const [currentUserName, setCurrentUserName] = useState(EMPTY_STRING);
  const [initialValues, setInitialValues] = useState<any>({
    providerType: NULL,
    memberID: EMPTY_STRING,
    profileImage: NULL,
    firstName: EMPTY_STRING,
    middleName: EMPTY_STRING,
    lastName: EMPTY_STRING,
    organizationCode: EMPTY_STRING,
    organizationName: EMPTY_STRING,
    organizationType: NULL,
    departmentName: EMPTY_STRING,
    username: EMPTY_STRING,
    DOB: NULL,
    gender: userCheckList?.gender[0],
    email: EMPTY_STRING,
    personalEmail: EMPTY_STRING,
    cellPhone: EMPTY_STRING,
    officePhone: EMPTY_STRING,
    officeAddress1: EMPTY_STRING,
    officeAddress2: EMPTY_STRING,
    country: countryList[0],
    state: EMPTY_STRING,
    stateCode: EMPTY_STRING,
    city: EMPTY_STRING,
    zipPostalCode: EMPTY_STRING,
    timezone: timezonesList[0],
  });

  const setValues = (data: any) => {
    const newInitialValues = {
      providerType:
        _find(physicianUserTypeList, { id: data?.physiciantype_id }) || NULL,
      memberID: data?.code || EMPTY_STRING,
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
      organizationCode: data?.membership_code || EMPTY_STRING,
      organizationName: data?.company?.name || EMPTY_STRING,
      organizationType: data?.company?.company_type || NULL,
      departmentName: data?.department?.name || EMPTY_STRING,
      username: data?.username || EMPTY_STRING,
      DOB: setDatePickerFormat(data?.dob),
      gender:
        _find(userCheckList?.gender, { value: data?.gender }) ||
        userCheckList?.gender[0],
      email: data?.email || EMPTY_STRING,
      personalEmail: data?.p_email || EMPTY_STRING,
      cellPhone: data?.settings?.cphone || EMPTY_STRING,
      officePhone: data?.settings?.wphone || EMPTY_STRING,
      officeAddress1: data?.settings?.address || EMPTY_STRING,
      officeAddress2: data?.settings?.address2 || EMPTY_STRING,
      country: _find(countryList, { name: data?.country }) || countryList[0],
      state: data?.settings?.state || EMPTY_STRING,
      stateCode: data?.settings?.statecode || EMPTY_STRING,
      city: data?.settings?.city || EMPTY_STRING,
      zipPostalCode: data?.settings?.zip || EMPTY_STRING,
      timezone: data?.timezone || timezonesList[0],
    };
    setInitialValues(newInitialValues);
    setSettingId(data?.settings?.id);
    setZipPostalCodeVerify(data?.settings?.zip ? true : false);
    setCurrentUserName(data?.username || EMPTY_STRING);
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
    firstName: Yup.string().required('First name is required.'),
    lastName: Yup.string().required('Last name is required.'),
    username: Yup.string()
      .min(8, 'Username must be at least 8 characters long')
      .max(50, 'Username must be less than 50 characters long.')
      .required('Username is required.'),
    DOB: Yup.date()
      .required('DOB is required.')
      .test(
        'DOB',
        'You must be over 18 years old.',
        (date) => moment().diff(moment(date), 'years') >= 18
      ),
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
    officePhone: Yup.string().required('Office phone is required.'),
    officeAddress1: Yup.string().required('Office address 1 is required.'),
    zipPostalCode: Yup.string().test(
      'zip-postal-code',
      'Please verify zip/postal code.',
      () => {
        return zipPostalCodeVerify;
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
      wphone: values?.officePhone,
      address: values?.officeAddress1,
      address2: values?.officeAddress2,
      country: values?.country?.id,
      state: values?.stateCode,
      city: values?.city,
      zip: values?.zipPostalCode,
      receive_alert: receiveInformation ? 1 : 0,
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
      if (currentUserName !== values?.username) {
        setCurrentUserName(values?.username);
        data.append('username', values?.username);
      }
      data.append('dob', passDateFormatInRequest(values?.DOB));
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
              onClick={() => router.push('/physician-dashboard')}
              width={85}
            />
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <SelectBox
                list={physicianUserTypeList}
                formik={formik}
                name='providerType'
                label='Provider Type'
                placeHolder='-Select Provider Type-'
                optionKey='name'
                marginBottom={15}
                disabled
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <Input
                formik={formik}
                type='text'
                name='memberID'
                label='Member ID'
                marginBottom={15}
                disabled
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
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Input
                formik={formik}
                type='text'
                name='organizationCode'
                label='Organization Code'
                marginBottom={15}
                disabled
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Input
                formik={formik}
                type='text'
                name='organizationName'
                label='Organization Name'
                marginBottom={15}
                disabled
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <SelectBox
                list={EMPTY_ARRAY}
                formik={formik}
                name='organizationType'
                label='Organization Type'
                optionKey='company_type'
                marginBottom={15}
                disabled
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Input
                formik={formik}
                type='text'
                name='departmentName'
                label='Department Name'
                marginBottom={15}
                disabled
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Input
                formik={formik}
                type='text'
                name='username'
                label='Username'
                marginBottom={15}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <DatePicker
                formik={formik}
                name='DOB'
                label='DOB'
                maxDate={moment().subtract(18, 'years')}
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
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <Input
                formik={formik}
                type='number'
                name='cellPhone'
                label='Cell Phone'
                maxLength={10}
                marginBottom={15}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <Input
                formik={formik}
                type='number'
                name='officePhone'
                label='Office Phone'
                maxLength={10}
                marginBottom={15}
                required
              />
            </Grid>
          </Grid>
          <Input
            formik={formik}
            type='text'
            name='officeAddress1'
            label='Office Address 1'
            marginBottom={15}
            required
          />
          <Input
            formik={formik}
            type='text'
            name='officeAddress2'
            label='Office Address 2'
            marginBottom={15}
          />
          <ZipPostalCodeVerification
            formik={formik}
            countryLabel='Country'
            stateLabel='State'
            cityLabel='City'
            label='Zip/Postal Code'
            countryFieldName='country'
            stateFieldName='state'
            stateCodeFieldName='stateCode'
            cityFieldName='city'
            zipPostalCodeFieldName='zipPostalCode'
            countryId={formik?.values?.country?.id}
            zipPostalCodeVerify={zipPostalCodeVerify}
            setZipPostalCodeVerify={setZipPostalCodeVerify}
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
            marginBottom={15}
            disableClearable
          />
          <SingleButton
            title='Receive Information About Wellness programs'
            checked={receiveInformation}
            onClick={() => setReceiveInformation(!receiveInformation)}
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  EditProfile,
  modulesAccess?.physician?.manageProfile?.editProfile
);
