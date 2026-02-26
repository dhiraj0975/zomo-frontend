'use client';

// Libraries
import { Fragment, useEffect, useState } from 'react';
import * as yup from 'yup';
import { useFormik } from 'formik';
import { useRouter, useSearchParams } from 'next/navigation';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import clsx from 'clsx';
import moment from 'moment';
import _isEmpty from 'lodash/isEmpty';
import _find from 'lodash/find';
import _map from 'lodash/map';

// Common Components
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import RadioButton from '@/components/RadioButton';
import Input from '@/components/Input';
import DatePicker from '@/components/DatePicker';
import ZipPostalCodeVerification from '@/components/ZipPostalCodeVerification';
import ControlledCheckbox from '@/components/CheckBox';
import BadgeAvatars from '@/components/Badge/BadgeAvatars';
import FocusError from '@/components/FocusError';

// Contexts
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';

// Utils
import {
  BUTTON_TYPE,
  DATE_FORMATE,
  EMPTY_STRING,
  NULL,
  POSSIBLE_TYPE,
  UNDEFINED,
  validPhoneNumber,
} from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { countryList } from '@common/mocks/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { getCheckListValues } from '@common/helpers/defaults';
import { getDateFormat, setDatePicker } from '@common/helpers/date';
import { validPasswordMin8 } from '@common/constants/defaults';

// Redux
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { emailResetPassword } from '@/redux/actions/authActions/auth';
import {
  createAndUpdateUser,
  createAndUpdateUserSettings,
  getSingleUser,
} from '@/redux/actions/oragnizationActions/users';
import {
  getDepartmentsList,
  getLocationsList,
} from '@/redux/actions/oragnizationActions/organization';
import { setUsersListRefetch } from '@/redux/slices/organizationSlices/usersSlice';
import { setTimeZonesList } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';
import Skeleton from '@mui/material/Skeleton';
import CardHeader from '@mui/material/CardHeader';

const AddUpdateUserForm = ({
  organizationId,
  editId,
  type,
  userId,
  isReadOnly = false,
}: any) => {
  const { addUpdateQuery, getListQuery, getOneQuery } = useApiQueries();
  const { t } = useTranslation();

  const { companySettings, isLoading, timeZonesList } = useSelector(
    (state: RootState) => state.commonSlice
  );
  const dispatch = useDispatch();
  const router = useRouter();
  const [zipPostalCodeVerify, setZipPostalCodeVerify] = useState(false);
  const { user } = useAuth();
  const [deptLoading, setDeptLoading] = useState(false);
  const [departmentList, setDepartmentList] = useState<any>([]);
  const [locLoading, setLocLoading] = useState(false);
  const [locationList, setLocationList] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const [addLoading, setAddLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [userData, setUserData] = useState<any>();

  const params = useSearchParams();

  const location_id = params.get('location_id');

  const employee_id = companySettings?.employee_id;
  const is_reqd_empid = companySettings?.is_reqd_empid;
  const lock_username = companySettings?.lock_username;

  const newUserValidationSchema = yup.object().shape({
    user_role: yup.object().required('user role is required'),
    department_id: yup.object().required('Department is required'),
    location: yup.object().required('Location is required'),
    first_name: yup
      .string()
      .required('First Name is required')
      .max(20, 'First name must be less than 20 characters long.'),
    middle_name: yup
      .string()
      .max(20, 'Middle name must be less than 20 characters long.'),
    last_name: yup
      .string()
      .required('Last Name is required')
      .max(20, 'Last name must be less than 20 characters long.'),
    email: yup
      .string()
      .email('Please provide a valid email address')
      .required('Email is required')
      .test(
        'is-email',
        'Email cannot be the same as personal email',
        (value, context) => {
          const { personalEmail } = context.parent;
          return value !== personalEmail;
        }
      ),
    p_email: yup
      .string()
      .email('Please provide a valid email address')
      .test(
        'is-personal-email',
        'Email address already in use.',
        (value, context) => {
          const { email } = context.parent;
          if (!value || !email) return true;
          return value !== email;
        }
      ),
    username:
      lock_username !== 1
        ? yup
            .string()
            .min(3, 'Username must be at least 3 characters long.')
            .max(61, 'Username must be less than 61 characters long.')
            .matches(
              /^[a-zA-Z0-9_-]+$/,
              'Only alphabets (a-z, A-Z), numbers (0-9), underscore (_) and hyphen (-) are allowed'
            )
            .required('Username is required')
        : yup.string(),
    password: yup
      .string()
      .matches(validPasswordMin8, 'Minimum of 8 characters is required.'),
    dob: yup
      .string()
      .required('Date of Birth is required')
      .test(
        'DOB',
        'User must be 18 years old or older',
        (date) => moment().diff(moment(date), 'years') >= 18
      ),
    date_of_hire: yup
      .date()
      .notRequired()
      .test(
        'dateOfHire',
        'Date of hire must be at least 18 years after DOB.',
        (value, context) => {
          const { dob } = context.parent;
          if (dob && value) {
            return moment(value).isSameOrAfter(
              moment(dob).add(18, 'years'),
              'day'
            );
          }
          return true;
        }
      ),
    hphone: yup
      .string()
      .matches(validPhoneNumber, 'Please enter valid phone number'),
    cphone: yup
      .string()
      .matches(validPhoneNumber, 'Please enter valid phone number'),
    wphone_ext: yup
      .string()
      .matches(validPhoneNumber, 'Please enter valid phone number'),
    wphone: yup
      .string()
      .matches(validPhoneNumber, 'Please enter valid phone number'),
    gender: yup.string().required('Gender is required'),
    insurance_plan_name: yup
      .string()
      .when('on_insurance_plan', (condition, schema) =>
        condition[0] === POSSIBLE_TYPE.YES
          ? schema.required('Health Plan Name is required')
          : schema.notRequired()
      ),
    employeeid:
      editId && employee_id === 1 && is_reqd_empid === 1
        ? yup.string().required('Employee ID is required')
        : yup.string(),
    zip: yup
      .string()
      .trim()
      .test('zip-postal-code', 'Please verify zip postal code.', () => {
        return zipPostalCodeVerify;
      }),
  });

  const userRoles = editId
    ? [
        { id: 2, name: 'User', alias: 'registered' },
        // { id: 11, name: 'Organization Admin', alias: 'orgadmin' }, https://linear.app/zomo-health/issue/ZOMO-1844/remove-the-functionality-to-create-an-orgadmin-role-in-orgadmin-role
        { id: 16, name: 'Spouse', alias: 'spouse' },
        { id: 12, name: 'Champion', alias: 'WCH' },
        { id: 13, name: 'Manager', alias: 'Mgr' },
      ]
    : type && type === 'spouse'
    ? [{ id: 16, name: 'Spouse', alias: 'spouse' }]
    : [
        { id: 2, name: 'User', alias: 'registered' },
        // { id: 11, name: 'Organization Admin', alias: 'orgadmin' }, https://linear.app/zomo-health/issue/ZOMO-1844/remove-the-functionality-to-create-an-orgadmin-role-in-orgadmin-role
        { id: 12, name: 'Champion', alias: 'WCH' },
        { id: 13, name: 'Manager', alias: 'Mgr' },
      ];

  const healthPlanRadio = [
    { value: 'Yes', name: 'Yes' },
    { value: 'No', name: 'No' },
  ];

  const genderRadio = [
    { value: 'male', name: 'Male' },
    { value: 'female', name: 'Female' },
    { value: 'other', name: 'Others' },
  ];

  const formik = useFormik({
    initialValues: {
      user_role: userRoles[0],
      department_id: NULL,
      first_name: EMPTY_STRING,
      middle_name: EMPTY_STRING,
      last_name: EMPTY_STRING,
      email: EMPTY_STRING,
      email_update: 0,
      email_receiving: 0,
      stopmailsend: 0,
      p_email: EMPTY_STRING,
      cphone: EMPTY_STRING,
      wphone: EMPTY_STRING,
      wphone_ext: EMPTY_STRING,
      location: NULL,
      hphone: EMPTY_STRING,
      address: EMPTY_STRING,
      address2: EMPTY_STRING,
      country: countryList[0],
      state: NULL,
      stateCode: EMPTY_STRING,
      city: NULL,
      zip: EMPTY_STRING,
      jobtitle: EMPTY_STRING,
      dob: NULL,
      date_of_hire: NULL,
      on_insurance_plan: 'No',
      insurance_plan_name: EMPTY_STRING,
      gender: genderRadio[0]?.value,
      timezone: timeZonesList[0],
      autouser: 0,
      username: EMPTY_STRING,
      password: EMPTY_STRING,
      settingId: NULL,
      link_user: EMPTY_STRING,
      relationship_id: NULL,
      status: 1,
      employeeid: EMPTY_STRING,
    },
    validationSchema: newUserValidationSchema,
    onSubmit: (values) => {
      handleCreateAndUpdateUsers(values);
    },
  });

  const emailOptions = [
    {
      key: 'email_update',
      name: 'Click here to lock your email address. This means that the updated email address will not be overridden by the email address provided by your company.',
      isCheck: formik.values?.email_update,
      disabled: isReadOnly,
    },

    {
      key: 'email_receiving',
      name: 'Click here if you would like to opt out of receiving wellness emails. This means that you will not be communicated via email through your wellness vendor.',
      isCheck: formik.values?.email_receiving,
      disabled: isReadOnly,
    },

    {
      key: 'stopmailsend',
      name: "Enable/Disable user's account changes mail - If you enable this setting user will not get any mail for their account changes.",
      isCheck: formik.values?.stopmailsend,
      disabled: isReadOnly,
    },
  ];

  const handleCreateAndUpdateUsers = async (values: any) => {
    setAddLoading(true);
    const payload = {
      id: editId || UNDEFINED,
      role_id: values.user_role?.id,
      first_name: values.first_name,
      middle_name: values.middle_name,
      last_name: values.last_name,
      gender: values.gender,
      dob: getDateFormat(values?.dob, DATE_FORMATE.YYYY_MM_DD) || UNDEFINED,
      date_of_hire: getDateFormat(
        values?.date_of_hire,
        DATE_FORMATE.YYYY_MM_DD
      ),
      email: values.email,
      p_email: values.p_email,
      timezone: values?.timezone?.timezone_name,
      username: editId
        ? lock_username === 1
          ? UNDEFINED
          : userData?.username === values?.username
          ? UNDEFINED
          : values.username
        : values.username,
      password: editId ? UNDEFINED : values.password,
      on_insurance_plan: values.on_insurance_plan,
      insurance_plan_name: values.insurance_plan_name || EMPTY_STRING,
      department_id: values.department_id
        ? values.department_id?.id
        : UNDEFINED,
      location: values.location ? values.location?.id : EMPTY_STRING,
      employeeid: values.employeeid || UNDEFINED,
      status: values.status,
      org_id: organizationId || user.org_id,
      membership_code: user?.membership_code
        ? user?.membership_code
        : UNDEFINED,
      relationship_id: values?.relationship_id || UNDEFINED,
      autouser: Number(values?.autouser) || 0,
    };

    const response = await createAndUpdateUser(addUpdateQuery, payload, editId);
    if (response?.success === 1) {
      const payload = {
        id: values?.settingId || UNDEFINED,
        user_id: response.data?.user_id || editId,
        address: values?.address,
        address2: values?.address2,
        city: values?.city || EMPTY_STRING,
        state: values?.stateCode || EMPTY_STRING,
        country: values?.country?.name || EMPTY_STRING,
        zip: values?.zip,
        wphone: values?.wphone || EMPTY_STRING,
        cphone: values.cphone || EMPTY_STRING,
        hphone: values.hphone || EMPTY_STRING,
        jobtitle: values.jobtitle,
        wphone_ext: values.wphone_ext,
        ...getCheckListValues(values.emailOptions),
      };
      const res = await createAndUpdateUserSettings(
        addUpdateQuery,
        payload,
        editId
      );
      if (res?.success === 1) {
        successToast(res?.message);
        dispatch(setUsersListRefetch(true));
        location_id
          ? router.push(`${ORG_ROUTE.USER_LOCATION}/${location_id}`)
          : router.push(ORG_ROUTE.ALL_USERS);
      } else {
        serverErrorToast(res);
      }
    } else {
      serverErrorToast(response);
    }
    setAddLoading(false);
  };

  useEffect(() => {
    getDepartments();
    getLocations();
  }, []);

  useEffect(() => {
    if (userId) {
      setDefaultUserValueForSpouse(userId);
    }
  }, [userId]);

  const getDepartments = async () => {
    setDeptLoading(true);
    const res = await getDepartmentsList(getListQuery, {
      company_id: organizationId || user.org_id,
      status: 1,
    });
    if (res?.success === 1) {
      const finalList = _map(res?.data, (item) => ({
        ...item,
        name: item.dept_name,
      }));
      setDepartmentList(finalList);
      formik.setFieldValue(
        'department_id',
        _find(finalList, { default_dept: 'Yes' }) || NULL
      );
    } else {
      serverErrorToast(res);
    }
    setDeptLoading(false);
  };

  const getLocations = async () => {
    setLocLoading(true);
    const res = await getLocationsList(getListQuery, {
      company_id: organizationId || user.org_id,
      status: 1,
    });
    if (res?.success === 1) {
      setLocationList(res?.data);
      formik.setFieldValue(
        'location',
        _find(res?.data, { is_default: 1 }) || NULL
      );
    } else {
      serverErrorToast(res);
    }
    setLocLoading(false);
  };

  const setDefaultUserValueForSpouse = async (userId: number) => {
    setLoading(true);
    const res = await getSingleUser(getOneQuery, {
      id: userId,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      formik.setFieldValue(
        'link_user',
        `${res?.data?.code} - ${res?.data?.full_name}`
      );
      formik.setFieldValue('relationship_id', res?.data?.code || NULL);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const setDefaultUserValue = async (editId: number) => {
    setLoading(true);

    const response = await getSingleUser(getOneQuery, {
      id: editId,
      org_id: user?.org_id,
    });

    if (response?.success === 1) {
      setUserData(response?.data);

      const findOnHealthPlan = _find(
        healthPlanRadio,

        (list) => list?.value === response?.data?.on_insurance_plan
      );

      if (response?.data.role_id === ROLE.SPOUSE) {
        formik.setFieldValue('user_role', {
          id: 16,
          name: 'Spouse',
          alias: 'spouse',
        });
      } else {
        formik.setFieldValue(
          'user_role',
          _find(userRoles, (o) => o.id === response?.data?.role_id) || NULL
        );
      }
      formik.setFieldValue('department_id', response?.data?.department);
      formik.setFieldValue('location', response?.data?.Location);
      formik.setFieldValue('first_name', response?.data?.first_name);
      formik.setFieldValue('middle_name', response?.data?.middle_name);
      formik.setFieldValue('last_name', response?.data?.last_name);
      formik.setFieldValue('email', response?.data?.email);
      formik.setFieldValue('p_email', response?.data?.p_email || EMPTY_STRING);
      formik.setFieldValue('dob', setDatePicker(response?.data?.dob));
      formik.setFieldValue(
        'date_of_hire',
        setDatePicker(response?.data?.date_of_hire)
      );
      formik.setFieldValue(
        'on_insurance_plan',
        response?.data?.on_insurance_plan
      );
      formik.setFieldValue(
        'insurance_plan_name',
        response?.data?.insurance_plan_name
      );
      formik.setFieldValue(
        'gender',
        _find(genderRadio, (list) => list?.value === response?.data?.gender)
          ?.value || genderRadio[0]
      );
      formik.setFieldValue(
        'onHealthPlan',
        findOnHealthPlan || healthPlanRadio[1]
      );
      formik.setFieldValue(
        'timezone',
        response?.data?.timezone || timeZonesList[0]
      );
      formik.setFieldValue('username', response?.data?.username);
      formik.setFieldValue('status', response?.data?.status);
      formik.setFieldValue(
        'employeeid',
        response?.data?.employeeid || EMPTY_STRING
      );
      const settings = response?.data?.settings;
      formik.setFieldValue('address', settings?.address || EMPTY_STRING);
      formik.setFieldValue('address2', settings?.address2 || EMPTY_STRING);
      formik.setFieldValue('city', settings?.city || EMPTY_STRING);
      formik.setFieldValue('state', settings?.state || EMPTY_STRING);
      formik.setFieldValue('stateCode', settings?.stateCode || EMPTY_STRING);
      formik.setFieldValue(
        'country',
        _find(
          countryList,
          (list: any) =>
            list.name === settings?.country || list.id === settings?.country
        ) || countryList[0]
      );
      formik.setFieldValue('zip', settings?.zip || EMPTY_STRING);
      formik.setFieldValue('wphone', settings?.wphone || EMPTY_STRING);
      formik.setFieldValue('cphone', settings?.cphone || EMPTY_STRING);
      formik.setFieldValue('hphone', settings?.hphone || EMPTY_STRING);
      formik.setFieldValue('jobtitle', settings?.jobtitle || EMPTY_STRING);
      formik.setFieldValue('wphone_ext', settings?.wphone_ext || EMPTY_STRING);
      formik.setFieldValue('autouser', settings?.autouser);
      formik.setFieldValue('email_update', settings?.email_update || 0);
      formik.setFieldValue('email_receiving', settings?.email_receiving || 0);
      formik.setFieldValue('stopmailsend', settings?.stopmailsend || 0);
      formik.setFieldValue('settingId', settings?.id);
      setZipPostalCodeVerify(settings?.zip ? true : false);
    } else {
      serverErrorToast(response);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (editId) {
      setDefaultUserValue(editId);
    }
  }, [editId]);

  const handleResetPassword = async (user_id: any) => {
    const res = await emailResetPassword(addUpdateQuery, {
      user_id: user_id,
      email: 1,
    });

    if (res?.success === 1) {
      successToast(res?.message);
    } else {
      serverErrorToast(res);
    }
  };

  return (
    <Stack
      component={'form'}
      onSubmit={formik.handleSubmit}
      direction={'column'}
      gap={'16px'}
    >
      {loading ? (
        <Fragment>
          <CardHeader
            avatar={
              <Skeleton
                animation='wave'
                variant='circular'
                width={60}
                height={60}
              />
            }
            title={
              <Skeleton
                animation='wave'
                height={30}
                width='30%'
                style={{ marginBottom: 6 }}
              />
            }
            subheader={<Skeleton animation='wave' height={30} width='50%' />}
          />
          <Grid container rowSpacing={'24px'} columnSpacing={'24px'}>
            {_map(Array(20), (_, index) => (
              <Grid
                size={{
                  xs: 12,
                  md:
                    index === 4 ||
                    index === 5 ||
                    index === 6 ||
                    index === 9 ||
                    index === 10 ||
                    index === 11
                      ? 4
                      : index === 18 || index === 19
                      ? 2
                      : index === 12 || index === 13
                      ? 8
                      : 6,
                }}
                key={index}
              >
                <Skeleton
                  variant='rectangular'
                  animation='wave'
                  height={index === 12 || index === 13 ? 40 : 56}
                  width='100%'
                />
              </Grid>
            ))}
          </Grid>
        </Fragment>
      ) : (
        <Fragment>
          <FocusError formik={formik} />
          {editId && (
            <Fragment>
              <List className={clsx(isReadOnly && 'pointer-events-none')}>
                <ListItem disableGutters sx={{ gap: '10px', zIndex: 11 }}>
                  <ListItemAvatar className='badge'>
                    <BadgeAvatars user={userData} />
                  </ListItemAvatar>

                  <ListItemText
                    className='profile_name'
                    primary={userData?.username}
                    secondary={userData?.email}
                  />
                </ListItem>
              </List>
              <Grid container rowSpacing={'16px'} columnSpacing={'24px'}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Input
                    formik={formik}
                    name='username'
                    label='Username'
                    disabled={lock_username === 1 ? true : false}
                    maxLength={61}
                  />
                </Grid>
                <Grid
                  size={{ xs: 12, md: 6 }}
                  sx={{ display: 'flex', alignItems: 'center' }}
                  className={clsx(isReadOnly && 'pointer-events-none')}
                >
                  <Stack direction={'row'} alignItems={'center'}>
                    <Typography
                      variant='caption'
                      fontWeight={400}
                      color={'var(--placeholder-text-color)'}
                    >
                      {t('Change Password')} :
                    </Typography>{' '}
                    <Box
                      sx={{
                        cursor: 'pointer',
                      }}
                      onClick={() => handleResetPassword(editId)}
                    >
                      <Typography
                        variant='body2'
                        fontWeight={400}
                        color={'var(--link-color)'}
                      >
                        {t('Email Reset Password')}
                      </Typography>
                    </Box>
                  </Stack>
                </Grid>
              </Grid>
            </Fragment>
          )}
          <Grid container rowSpacing={'16px'} columnSpacing={'24px'}>
            <Grid size={{ xs: 12, md: type === 'spouse' ? 4 : 6 }}>
              <SelectBox
                list={userRoles}
                formik={formik}
                name='user_role'
                label='Organization Role'
                optionKey='name'
                mb={'0'}
                required
                disabled={
                  isReadOnly ||
                  (!editId && formik.values?.user_role?.id === ROLE.SPOUSE)
                }
              />
            </Grid>
            {type && type === 'spouse' && (
              <Grid size={{ xs: 12, md: type === 'spouse' ? 4 : 6 }}>
                <Input
                  formik={formik}
                  name='link_user'
                  label='Link User'
                  required
                  disabled={type && type === 'spouse'}
                />
              </Grid>
            )}
            <Grid size={{ xs: 12, md: type === 'spouse' ? 4 : 6 }}>
              <SelectBox
                list={departmentList}
                deptLoading={deptLoading}
                onDropdownOpen={getDepartments}
                formik={formik}
                optionKey='name'
                name='department_id'
                label='Department'
                mb={'0'}
                disableClearable
                required
                disabled={isReadOnly}
              />
            </Grid>
          </Grid>
          <Grid container rowSpacing={'16px'} columnSpacing={'24px'}>
            <Grid size={{ xs: 12, md: 4 }}>
              <Input
                formik={formik}
                name='first_name'
                label='First Name'
                required
                maxLength={60}
                disabled={isReadOnly}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Input
                formik={formik}
                name='middle_name'
                label='Middle Name'
                maxLength={60}
                disabled={isReadOnly}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Input
                formik={formik}
                name='last_name'
                label='Last Name'
                required
                maxLength={60}
                disabled={isReadOnly}
              />
            </Grid>
          </Grid>
          <Grid container rowSpacing={'16px'} columnSpacing={'24px'}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Input
                formik={formik}
                name='email'
                label='Email'
                required
                maxLength={320}
                disabled={isReadOnly}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Input
                formik={formik}
                name='p_email'
                label='Personal Email'
                disabled={isReadOnly}
              />
            </Grid>
          </Grid>
          <CheckBoxGroup
            list={emailOptions}
            onClick={(newList: any) => {
              _map(newList, (item) => {
                formik.setFieldValue(item.key, item.isCheck);
              });
            }}
            gap={'0'}
          />
          <Grid container rowSpacing={'16px'} columnSpacing={'24px'}>
            <Grid size={{ xs: 12, md: 4 }}>
              <Input
                formik={formik}
                name='cphone'
                label='Cell Phone'
                type='number'
                maxLength={10}
                disabled={isReadOnly}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Input
                formik={formik}
                name='wphone'
                label='Work Phone Number'
                type='number'
                maxLength={10}
                disabled={isReadOnly}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Input
                formik={formik}
                name='wphone_ext'
                label='Work Phone Extension'
                type='number'
                maxLength={10}
                disabled={isReadOnly}
              />
            </Grid>
          </Grid>
          <Grid container rowSpacing={'16px'} columnSpacing={'24px'}>
            <Grid size={{ xs: 12, md: 6 }}>
              <SelectBox
                list={locationList}
                loading={locLoading}
                formik={formik}
                name='location'
                label='Location'
                optionKey='location_name'
                mb={'0'}
                disableClearable
                required
                disabled={isReadOnly}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Input
                formik={formik}
                name='hphone'
                label='Home Phone'
                type='number'
                maxLength={10}
                disabled={isReadOnly}
              />
            </Grid>
          </Grid>
          <Grid container rowSpacing={'16px'} columnSpacing={'24px'}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Input
                formik={formik}
                name='address'
                label='Home Address 1'
                disabled={isReadOnly}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Input
                formik={formik}
                name='address2'
                label='Home Address 2'
                disabled={isReadOnly}
              />
            </Grid>
          </Grid>
          <Grid container spacing={2}>
            <ZipPostalCodeVerification
              formik={formik}
              countryLabel='Home Country'
              stateLabel='Home State/Province'
              cityLabel='Home City'
              label='Home Zip/Postal Code'
              countryFieldName='country'
              stateFieldName='state'
              stateCodeFieldName='stateCode'
              cityFieldName='city'
              zipPostalCodeFieldName='zip'
              countryId={formik?.values?.country?.id}
              zipPostalCodeVerify={zipPostalCodeVerify}
              setZipPostalCodeVerify={setZipPostalCodeVerify}
              disabled={isReadOnly}
            />
          </Grid>
          <Grid container rowSpacing={'16px'} columnSpacing={'24px'}>
            <Grid size={{ xs: 12, md: employee_id === 1 ? 6 : 12 }}>
              <Input
                formik={formik}
                name='jobtitle'
                label='Job Title'
                disabled={isReadOnly}
              />
            </Grid>
            {editId && employee_id === 1 && (
              <Grid size={{ xs: 12, md: 6 }}>
                <Input
                  formik={formik}
                  name='employeeid'
                  label='Employee ID'
                  maxLength={60}
                  required={is_reqd_empid === 1 ? true : false}
                  disabled={isReadOnly}
                />
              </Grid>
            )}
          </Grid>
          <Grid container rowSpacing={'16px'} columnSpacing={'24px'}>
            <Grid size={{ xs: 12, md: 4 }}>
              <DatePicker
                formik={formik}
                name={`dob`}
                value={formik?.values?.dob}
                label='Date Of Birth'
                maxDate={moment().subtract(18, 'years')}
                fieldTouched={
                  !_isEmpty(formik?.touched) && formik?.touched?.dob
                }
                fieldError={!_isEmpty(formik?.errors) && formik?.errors?.dob}
                required
                disabled={isReadOnly}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <DatePicker
                formik={formik}
                value={formik?.values?.date_of_hire}
                name='date_of_hire'
                label='Date Of Hire'
                minDate={moment(formik?.values?.dob).add(18, 'years')}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <SelectBox
                list={timeZonesList}
                loading={isLoading}
                onDropdownOpen={() => {
                  dispatch(setTimeZonesList(getListQuery));
                }}
                formik={formik}
                name='timezone'
                label='Timezone'
                optionKey='timezone_value'
                mb={'0'}
                disabled={isReadOnly}
              />
            </Grid>
          </Grid>
          <RadioButton
            formik={formik}
            name='on_insurance_plan'
            label='On Health Plan'
            list={healthPlanRadio}
            size={'small'}
            disabled={isReadOnly}
          />
          {formik?.values?.on_insurance_plan === 'Yes' && (
            <Input
              formik={formik}
              name='insurance_plan_name'
              label='Health Plan Name'
              maxLength={255}
              disabled={isReadOnly}
            />
          )}
          <RadioButton
            formik={formik}
            name='gender'
            label='Gender'
            list={genderRadio}
            size={'small'}
            required
            disabled={isReadOnly}
          />
          {editId && (
            <Fragment>
              <ControlledCheckbox
                formik={formik}
                name='status'
                label='Active'
                tooltip={false}
                disabled={isReadOnly}
              />
              <Grid size={{ xs: 12 }}>
                <Stack direction={'row'}>
                  <Typography
                    variant='body1'
                    color={'var(--placeholder-text-color)'}
                  >
                    {t('Creation Date')} :{' '}
                    <Typography
                      component={'span'}
                      variant='body1'
                      color={'var(--body-text-color)'}
                    >
                      {userData?.created}
                    </Typography>
                  </Typography>
                </Stack>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Stack direction={'row'}>
                  <Typography
                    variant='body1'
                    color={'var(--placeholder-text-color)'}
                  >
                    {t('Last Updated Date')} :{' '}
                    <Typography
                      component={'span'}
                      variant='body1'
                      color={'var(--body-text-color)'}
                    >
                      {userData?.updated}
                    </Typography>
                  </Typography>
                </Stack>
              </Grid>
            </Fragment>
          )}
          {!editId && (
            <Fragment>
              <ControlledCheckbox
                formik={formik}
                name='autouser'
                label='Automatic Username'
                tooltip={false}
              />
              <Typography fontWeight={500}>{t('OR')}</Typography>
              <Grid container spacing={2.5} gap={2} marginBottom={3}>
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                  <Input
                    formik={formik}
                    name='username'
                    label='Username'
                    maxLength={61}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                  <Input
                    formik={formik}
                    type='password'
                    name='password'
                    label='Password'
                    isPassword
                    helperText='(minimum of 8 characters is required)'
                  />
                </Grid>
              </Grid>
            </Fragment>
          )}
          {!isReadOnly && (
            <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                loading={addLoading || loading || deptLoading || locLoading}
                formik={formik}
                effect='progress'
                text='Save'
                width={119}
              />
              <Button
                className='outline-primary'
                text='Cancel'
                onClick={() => {
                  location_id
                    ? router.push(`${ORG_ROUTE.USER_LOCATION}/${location_id}`)
                    : router.push(ORG_ROUTE.ALL_USERS);
                }}
              />
            </Stack>
          )}
        </Fragment>
      )}
    </Stack>
  );
};

export default AddUpdateUserForm;
