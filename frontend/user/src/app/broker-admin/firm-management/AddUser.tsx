import React, { useState, useEffect, Fragment } from 'react';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import Skeleton from '@mui/material/Skeleton';
import moment from 'moment';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';
import _values from 'lodash/values';
import _every from 'lodash/every';
import _isUndefined from 'lodash/isUndefined';

// Common Components
import PageContainer from '@/components/Container/pageContainer';
import TextFieldStyled from '@/components/DatePicker';
import Button from '@/components/Button';
import Input from '@/components/Input';
import GroupButtons from '@/components/RadioButton';
import ControlledCheckbox from '@/components/CheckBox';
import BadgeAvatars from '@/components/Badge/BadgeAvatars';

// Contexts
import useLangTranslation from '@/contexts/useLangTranslation';
import useAuth from '@/contexts/useAuth';

// Utils
import {
  BUTTON_TYPE,
  EMPTY_STRING,
  NO_CHANGES_FOUND,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { getDateFormat, setDatePicker } from '@common/helpers/date';
import { getUpdatedFields } from '@common/helpers/defaults';

// Redux
import {
  getUserDetails,
  getUserSettingsDetails,
} from '@/redux/actions/brokerActions/firmManagement';
import { emailResetPassword } from '@/redux/actions/authActions/auth';

// API
import { useApiQueries } from '@/api';

const genderList = [
  { value: 'male', name: 'Male' },
  { value: 'female', name: 'Female' },
  { value: 'other', name: 'Other' },
];

const AddUser = ({
  userId,
  moduleTitle,
  pageTitle,
  roleId,
  createRole,
  userAdded,
  redirection,
  goBackAfterAvatarSelectionPath,
}: any) => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Communication'],
    },
  });

  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [initialValues, setInitialValues] = useState<any>({
    settingId: NULL,
    organizationRole: createRole || EMPTY_STRING,
    memberId: EMPTY_STRING,
    profile_image: EMPTY_STRING,
    firstName: EMPTY_STRING,
    middleName: EMPTY_STRING,
    lastName: EMPTY_STRING,
    emailUpdate: 0,
    emailReceiving: 0,
    email: EMPTY_STRING,
    personalEmail: EMPTY_STRING,
    cellPhone: EMPTY_STRING,
    employeeId: EMPTY_STRING,
    dob: NULL,
    gender: 'male',
    automaticUsername: 0,
    username: EMPTY_STRING,
    password: EMPTY_STRING,
    confirmPassword: EMPTY_STRING,
    creationDate: EMPTY_STRING,
    lastUpdatedDate: EMPTY_STRING,
    status: 0,
  });

  const setDefaultUserSettingValue = async (
    userId: number,
    initialValues: any
  ) => {
    setLoading(true);
    const response: any = await getUserSettingsDetails(getOneQuery, {
      user_id: userId,
      assign_org: user.assign_org,
    });
    if (response?.success === 1) {
      const newInitialValues = {
        ...initialValues,
        settingId: response?.data?.id || NULL,
        emailUpdate: response?.data?.email_update || 0,
        emailReceiving: response?.data?.email_receiving || 0,
        cellPhone: response?.data?.cphone || EMPTY_STRING,
      };
      setInitialValues(newInitialValues);
    } else {
      serverErrorToast(response);
    }
    setLoading(false);
  };

  const setDefaultUserValue = async (userId: any) => {
    setLoading(true);
    const response: any = await getUserDetails(getOneQuery, {
      id: userId,
      assign_org: user.assign_org,
    });
    if (response?.success === 1) {
      const newInitialValues = {
        organizationRole: createRole || EMPTY_STRING,
        memberId: response?.data?.code || EMPTY_STRING,
        profileImage: response?.data?.profile_image || EMPTY_STRING,
        firstName: response?.data?.first_name || EMPTY_STRING,
        middleName: response?.data?.middle_name || EMPTY_STRING,
        lastName: response?.data?.last_name || EMPTY_STRING,
        email: response?.data?.email || EMPTY_STRING,
        personalEmail: response?.data?.p_email || EMPTY_STRING,
        username: response?.data?.username || EMPTY_STRING,
        employeeId: response?.data?.employeeid || EMPTY_STRING,
        dob: response?.data?.dob ? setDatePicker(response?.data?.dob) : NULL,
        gender:
          _find(genderList, {
            id: response?.data?.data?.gender,
          }) || 'male',
        creationDate: response?.data?.created,
        lastUpdatedDate: response?.data?.updated,
        status: response?.data?.status,
      };
      setInitialValues(newInitialValues);
      setDefaultUserSettingValue(userId, newInitialValues);
    } else {
      setLoading(false);
      serverErrorToast(response);
    }
  };

  useEffect(() => {
    if (userId) setDefaultUserValue(userId);
  }, []);

  const validationSchema = Yup.object().shape({
    firstName: Yup.string().required('First name is required'),
    lastName: Yup.string().required('Last name is required'),
    email: Yup.string()
      .email('Please enter a valid email address.')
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
      .email('Please enter a valid email address.')
      .test(
        'is-personal-email',
        'Personal email cannot be the same as email',
        (value, context) => {
          const { email } = context.parent;
          if (!email) return true;
          return value !== email;
        }
      ),
    dob: Yup.date().when('$condition', (condition, schema) =>
      userId
        ? schema
            .required('DOB is required.')
            .test(
              'DOB',
              'You must be over 18 years old.',
              (date) => moment().diff(moment(date), 'years') >= 18
            )
        : schema.notRequired()
    ),
    username: Yup.string().when('$condition', (condition, schema) =>
      !userId && !condition[0]
        ? schema
            .min(8, 'Username must be at least 8 characters long')
            .max(50, 'Username must be less than 50 characters long.')
            .required('Username is required.')
        : schema.notRequired()
    ),
    password: Yup.string().when('$condition', (condition, schema) =>
      !userId
        ? schema
            .min(8, 'Password must be at least 8 characters long.')
            .max(255, 'Password must be less than 255 characters long.')
            .required('Password is required.')
        : schema.notRequired()
    ),
    confirmPassword: Yup.string().when('$condition', (condition, schema) =>
      !userId
        ? schema
            .oneOf(
              [Yup.ref('password'), EMPTY_STRING],
              'Password do not match.'
            )
            .required('Confirm Password is required.')
        : schema.notRequired()
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: userId ? true : false,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
      try {
        setLoading(true);
        const userRequestData = {
          first_name: updatedFields?.firstName,
          middle_name: updatedFields?.middleName,
          last_name: updatedFields?.lastName,
          email: updatedFields?.email,
          personal_email: updatedFields?.personalEmail,
          gender: updatedFields?.gender,
          autouser: updatedFields?.automaticUsername,
          username: !updatedFields?.automaticUsername
            ? updatedFields?.username
            : UNDEFINED,
          employeeid: updatedFields?.employeeId,
          dob: updatedFields?.dob
            ? getDateFormat(updatedFields?.dob, 'YYYY-MM-DD')
            : UNDEFINED,
          password: updatedFields?.password,
          status: updatedFields?.status,
          assign_org: user.assign_org,
        };

        let userResponse: any;
        const allUndefinedUser = _every(_values(userRequestData), _isUndefined);
        if (!allUndefinedUser) {
          userResponse = await addUpdateQuery(
            userId ? '/user/update' : '/user/create',
            {
              id: userId ? userId : UNDEFINED,
              role_id: roleId,
              membership_code: user?.membership_code,
              department_id: user?.department_id,
              org_id: user?.org_id,
              ...userRequestData,
            },
            userId ? 'put' : UNDEFINED
          );
        }

        let userSettingRequestData = {
          email_update: updatedFields?.emailUpdate,
          email_receiving: updatedFields?.emailReceiving,
          cphone: updatedFields?.cellPhone,
          assign_org: user.assign_org,
        };
        let userSettingResponse: any;
        const allUndefinedSetting = _every(
          _values(userSettingRequestData),
          _isUndefined
        );
        if (!allUndefinedSetting) {
          userSettingRequestData = await addUpdateQuery(
            userId ? '/user/settings/update' : '/user/settings/create',
            {
              id: userId ? values?.settingId : UNDEFINED,
              role_id: roleId,
              user_id: userResponse?.data?.data?.user_id,
              org_id: user?.org_id,
              ...userSettingRequestData,
            },
            userId ? 'put' : UNDEFINED
          );
        }
        if (
          userResponse?.data?.success === 1 ||
          userSettingResponse?.data?.success === 1
        ) {
          successToast(
            userSettingResponse?.data?.message || userResponse?.data?.message
          );
          userAdded();
          redirection();
        } else {
          serverErrorToast(userResponse?.data || userSettingResponse?.data);
        }
      } catch (error) {
        serverErrorToast(error);
      }
      setLoading(false);
    },
  });

  const handleEmailResetPassword = async () => {
    const response = await emailResetPassword(addUpdateQuery, {
      user_id: userId,
      email: 1,
    });
    if (response?.success === 1) {
      successToast(response.message);
    } else {
      serverErrorToast(response);
    }
  };

  return (
    <PageContainer moduleTitle={moduleTitle} pageTitle={pageTitle}>
      <Stack
        component='form'
        onSubmit={formik.handleSubmit}
        direction='column'
        gap='20px'
      >
        <Grid container spacing={2.5}>
          {userId && (
            <Grid size={{ sm: 12, md: 4 }}>
              <Input
                formik={formik}
                name='username'
                label='Username'
                disabled
              />
            </Grid>
          )}
          {userId && (
            <Grid size={{ sm: 12, md: 4 }}>
              <Input
                formik={formik}
                name='memberId'
                label='Member ID'
                disabled
              />
            </Grid>
          )}
          <Grid size={{ sm: 12, md: userId ? 4 : 12 }}>
            <Input
              formik={formik}
              name='organizationRole'
              label='Organization Role'
              disabled
            />
          </Grid>
        </Grid>
        {userId && (
          <Fragment>
            <List>
              <List>
                <ListItem disableGutters sx={{ gap: '10px', zIndex: 11 }}>
                  <ListItemAvatar className='badge'>
                    <BadgeAvatars
                      user={{
                        id: userId,
                        org_id: user?.org_id,
                        username: formik?.values?.username,
                        email: formik?.values?.email,
                        profile_image: formik?.values?.profileImage,
                        status: formik?.values?.status,
                      }}
                      setNewProfile={(newProfile: string) =>
                        formik.setFieldValue('profileImage', newProfile)
                      }
                      // customPath={goBackAfterAvatarSelectionPath}
                    />
                  </ListItemAvatar>

                  <ListItemText
                    className='profile_name'
                    primary={formik?.values?.username}
                    secondary={formik?.values?.email}
                  />
                </ListItem>
              </List>
            </List>
            <Typography variant='body1' color={'var(--placeholder-text-color)'}>
              Change Password :&nbsp;
              <Typography
                variant='body1'
                component={'span'}
                color={'var(--link-color)'}
                sx={{
                  cursor: 'pointer',
                  ml: '5px',
                }}
                onClick={handleEmailResetPassword}
              >
                Email Reset Password
              </Typography>
            </Typography>
          </Fragment>
        )}
        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4 }}>
            <Input
              formik={formik}
              name='firstName'
              label='First Name'
              required
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 4 }}>
            <Input formik={formik} name='middleName' label='Middle Name' />
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 4 }}>
            <Input formik={formik} name='lastName' label='Last Name' required />
          </Grid>
        </Grid>
        {!userId && (
          <Grid container spacing={1}>
            <Grid size={{ xs: 12 }}>
              <ControlledCheckbox
                formik={formik}
                label='Click here to lock your email address. This means that the updated email address will not be overridden by the email address provided by your company.'
                name='emailUpdate'
                tooltip={false}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <ControlledCheckbox
                formik={formik}
                label='Click here if you would like to opt out of receiving wellness emails. This means that you will not be communicated via email through your wellness vendor.'
                name='emailReceiving'
                tooltip={false}
              />
            </Grid>
          </Grid>
        )}
        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4 }}>
            <Input formik={formik} name='email' label='Email' required />
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 4 }}>
            <Input
              formik={formik}
              name='personalEmail'
              label='Personal Email'
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 4 }}>
            <Input
              formik={formik}
              type='number'
              name='cellPhone'
              label='Cell Phone'
              maxLength={10}
            />
          </Grid>
        </Grid>
        {userId && (
          <Grid container spacing={2.5}>
            <Grid size={{ sm: 12, md: 6 }}>
              <Input formik={formik} name='employeeId' label='Employee Id' />
            </Grid>
            <Grid size={{ sm: 12, md: 6 }}>
              <TextFieldStyled
                formik={formik}
                type='date'
                name='dob'
                label='Date of Birth'
                placeHolder='Date of birth'
                maxDate={moment().subtract(18, 'years')}
                disableFuture
                required
              />
            </Grid>
          </Grid>
        )}
        <GroupButtons
          name='gender'
          formik={formik}
          label='Gender'
          list={genderList}
        />
        {userId && (
          <ControlledCheckbox
            formik={formik}
            label='Active'
            name='status'
            tooltip={false}
          />
        )}
        {!userId && (
          <Fragment>
            <Grid container spacing={2.5} alignItems='center'>
              <Grid size={{ xs: 12, sm: 4 }}>
                <ControlledCheckbox
                  formik={formik}
                  label='Automatic Username'
                  name='automaticUsername'
                  tooltip={false}
                />
              </Grid>
              {!formik?.values?.automaticUsername && (
                <Grid size={{ xs: 12, sm: 8 }}>
                  <Input
                    formik={formik}
                    name='username'
                    label='Username'
                    maxLength={60}
                    required
                  />
                </Grid>
              )}
            </Grid>
            <Grid container spacing={2.5}>
              <Grid size={{ sm: 12, md: 6 }}>
                <Input
                  formik={formik}
                  name='password'
                  label='Password'
                  type='password'
                  maxLength={255}
                  helperText='(minimum of 8 characters is required)'
                  isPassword
                  required
                />
              </Grid>
              <Grid size={{ sm: 12, md: 6 }}>
                <Input
                  formik={formik}
                  name='confirmPassword'
                  label='Confirm Password'
                  type='password'
                  minValue={8}
                  isPassword
                  required
                />
              </Grid>
            </Grid>
          </Fragment>
        )}
        {userId && (
          <Fragment>
            <Typography
              color={'var(--placeholder-text-color)'}
              minWidth={{ xs: '125px', sm: '190px' }}
            >
              Creation Date: {formik?.values?.creationDate}
            </Typography>
            <Typography
              color={'var(--placeholder-text-color)'}
              minWidth={{ xs: '125px', sm: '190px' }}
            >
              Last Updated Date: {formik?.values?.lastUpdatedDate}
            </Typography>
          </Fragment>
        )}
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            formik={formik}
            effect='progress'
            text='Add User'
          />
          <Button
            className='outline-primary'
            text='Cancel'
            onClick={redirection}
          />
        </Stack>
      </Stack>
    </PageContainer>
  );
};

export default AddUser;
