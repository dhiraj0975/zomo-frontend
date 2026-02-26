'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect, Fragment } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import moment from 'moment';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _join from 'lodash/join';
import _find from 'lodash/find';
import _size from 'lodash/size';
import _split from 'lodash/split';
import _includes from 'lodash/includes';

// Common Components
import Switch from '@/components/Switch';
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import DatePicker from '@/components/DatePicker';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';
import ZipPostalCodeVerification from '@/components/ZipPostalCodeVerification';
import OrganizationOrDepartmentCodeVerification from '@/components/OrganizationOrDepartmentCodeVerification';
import EmailResetPasswordModal from '@/components/Modal/resetPasswordModal';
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
  EMPTY_ARRAY,
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  DATE_FORMATE,
  EMPTY_STRING,
  UNDEFINED,
  POSSIBLE_TYPE,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { userAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { countryList } from '@common/mocks/defaults';
import { userCheckList } from '@common/mocks/users';
import { getMultipleSelectBoxIds } from '@common/helpers/defaults';
import {
  setDatePickerFormat,
  setDateFormat,
  passDateFormatInRequest,
} from '@common/helpers/date';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { addUserFields } from './mockData';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import {
  setRolesList,
  setOrganizationsList,
  setTimezonesList,
} from '@/redux/slices/commonSlice';
import { setUsersListRefetch } from '@/redux/slices/usersSlice';
import { setDashboardDetailsRefetch } from '@/redux/slices/dashboardSlice';

// API
import { useApiQueries } from '@/api';

const physicianTypeList = [
  { id: 1, name: 'Physician' },
  { id: 4, name: 'Dentist' },
  { id: 24, name: 'Optometrist' },
];

const AddUser = () => {
  const params = useParams<{
    id: string[];
  }>();
  const userId = params?.id?.[0] ? parseInt(params?.id[0]) : NULL;

  const { getOneQuery, addUpdateQuery, getListQuery } = useApiQueries();

  useBreadcrumb('Users', userAdd(userId ? 'Edit User' : 'Add User'));
  const dispatch = useDispatch();
  const {
    isLoading,
    rolesList,
    organizationsList,
    timezonesList,
    tableFilter,
  } = useSelector((state: RootState) => state.commonReducer);

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [generatePassKeyLoading, setGeneratePassKeyLoading] = useState(false);
  const [departmentsList, setDepartmentList] = useState(EMPTY_ARRAY);
  const [locationsList, setLocationsList] = useState(EMPTY_ARRAY);
  const [emailResetPasswordModal, setEmailResetPasswordModal] = useState(false);
  const [emailResetPasswordLoading, setEmailResetPasswordLoading] =
    useState(false);
  const [
    organizationOrDepartmentCodeVerify,
    setOrganizationOrDepartmentCodeVerify,
  ] = useState(false);
  const [zipPostalCodeVerify, setZipPostalCodeVerify] = useState(false);
  const [status, setStatus] = useState(true);
  const [defaultUserName, setDefaultUserName] = useState(EMPTY_STRING);
  const [initialValues] = useState<any>({
    generatePassKey: EMPTY_STRING,
    userCode: EMPTY_STRING,
    username: EMPTY_STRING,
    role: NULL,
    physicianType: NULL,
    firstName: EMPTY_STRING,
    middleName: EMPTY_STRING,
    lastName: EMPTY_STRING,
    socialSecurityNumber: EMPTY_STRING,
    selectOrganizations: EMPTY_ARRAY,
    companyType: NULL,
    organizationIdOrCode: EMPTY_STRING,
    organizationId: EMPTY_STRING,
    department: NULL,
    location: NULL,
    DOB: NULL,
    dateOfHire: NULL,
    onHealthPlan: userCheckList?.onHealthPlan[1],
    healthPlanName: EMPTY_STRING,
    gender: userCheckList?.gender[0],
    password: EMPTY_STRING,
    confirmPassword: EMPTY_STRING,
    email: EMPTY_STRING,
    personalEmail: EMPTY_STRING,
    cellPhone: EMPTY_STRING,
    workPhoneNumber: EMPTY_STRING,
    workPhoneExtension: EMPTY_STRING,
    homePhone: EMPTY_STRING,
    homeAddress1: EMPTY_STRING,
    homeAddress2: EMPTY_STRING,
    jobTitle: EMPTY_STRING,
    employeeId: EMPTY_STRING,
    country: countryList[0],
    state: EMPTY_STRING,
    stateCode: EMPTY_STRING,
    city: EMPTY_STRING,
    zipPostalCode: EMPTY_STRING,
    coachType: userCheckList?.coachType[0],
    communicationType: userCheckList?.communicationType,
    timezone: timezonesList[0],
    lastCreatedDate: moment().format(DATE_FORMATE.MM_DD_YYYY),
    lastUpdatedDate: EMPTY_STRING,
    settingId: NULL,
  });

  const getOrganizationDetails = async (code: string) => {
    try {
      const response: any = await getOneQuery('/organization/get-one', {
        code: code,
        list: true,
      });
      if (response?.data?.success) {
        setDepartmentList(response?.data?.data?.departments || EMPTY_ARRAY);
        setLocationsList(response?.data?.data?.locations || EMPTY_ARRAY);
        return;
      }
      serverErrorToast(response);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  const setDefaultUserSettingValue = async (userId: any) => {
    try {
      const response: any = await getOneQuery('/user/settings/get-one', {
        user_id: userId,
      });
      if (response?.data?.success) {
        const keysToCommunicationType =
          response?.data?.data?.communication_type &&
          _split(response?.data?.data?.communication_type, ',');
        if (keysToCommunicationType) {
          const matchedCommunicationTypeObjects = _map(
            userCheckList?.communicationType,
            (item) => {
              return {
                ...item,
                isCheck: _includes(keysToCommunicationType, item.key) ? 1 : 0,
              };
            }
          );
          formik.setFieldValue(
            'communicationType',
            matchedCommunicationTypeObjects || userCheckList?.communicationType
          );
        }
        formik.setFieldValue(
          'generatePassKey',
          response?.data?.data?.otp_key || EMPTY_STRING
        );
        formik.setFieldValue('settingId', response?.data?.data?.id || NULL);
        formik.setFieldValue(
          'country',
          _find(countryList, { name: response?.data?.data?.country }) ||
            countryList[0]
        );
        formik.setFieldValue(
          'state',
          response?.data?.data?.state || EMPTY_STRING
        );
        formik.setFieldValue(
          'stateCode',
          response?.data?.data?.statecode || EMPTY_STRING
        );
        formik.setFieldValue(
          'city',
          response?.data?.data?.city || EMPTY_STRING
        );
        formik.setFieldValue(
          'zipPostalCode',
          response?.data?.data?.zip || EMPTY_STRING
        );
        formik.setFieldValue(
          'cellPhone',
          response?.data?.data?.cphone || EMPTY_STRING
        );
        formik.setFieldValue(
          'workPhoneNumber',
          response?.data?.data?.wphone || EMPTY_STRING
        );
        formik.setFieldValue(
          'homePhone',
          response?.data?.data?.hphone || EMPTY_STRING
        );
        formik.setFieldValue(
          'jobTitle',
          response?.data?.data?.jobtitle || EMPTY_STRING
        );
        formik.setFieldValue(
          'workPhoneExtension',
          response?.data?.data?.wphone_ext || EMPTY_STRING
        );
        formik.setFieldValue(
          'homeAddress1',
          response?.data?.data?.address || EMPTY_STRING
        );
        formik.setFieldValue(
          'homeAddress2',
          response?.data?.data?.address2 || EMPTY_STRING
        );
        formik.setFieldValue(
          'coachType',
          _find(userCheckList?.coachType, {
            value: response?.data?.data?.coach_type,
          }) || userCheckList?.coachType[0]
        );
        setLoading(false);
        setZipPostalCodeVerify(response?.data?.data?.zip ? true : false);
        return;
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultUserValue = async (userId: any) => {
    setLoading(true);
    try {
      const response: any = await getOneQuery('/user/get-one', {
        id: userId,
      });
      if (response?.data?.success) {
        const findOnHealthPlan = _find(userCheckList?.onHealthPlan, {
          value: response?.data?.data?.on_insurance_plan,
        });
        if (response?.data?.data?.membership_code) {
          getOrganizationDetails(response?.data?.data?.membership_code);
        }
        formik.setFieldValue('role', response?.data?.data?.role || NULL);
        formik.setFieldValue(
          'physicianType',
          _find(physicianTypeList, {
            id: response?.data?.data?.physiciantype_id,
          }) || NULL
        );
        formik.setFieldValue(
          'selectOrganizations',
          response?.data?.data?.orgList || EMPTY_ARRAY
        );
        formik.setFieldValue(
          'companyType',
          response?.data?.data?.company_type || NULL
        );
        formik.setFieldValue(
          'organizationIdOrCode',
          response?.data?.data?.membership_code || EMPTY_STRING
        );
        formik.setFieldValue(
          'organizationId',
          response?.data?.data?.company?.id || EMPTY_STRING
        );
        formik.setFieldValue(
          'department',
          response?.data?.data?.department || NULL
        );
        formik.setFieldValue(
          'location',
          response?.data?.data?.Location || NULL
        );
        formik.setFieldValue(
          'firstName',
          response?.data?.data?.first_name || EMPTY_STRING
        );
        formik.setFieldValue(
          'middleName',
          response?.data?.data?.middle_name || EMPTY_STRING
        );
        formik.setFieldValue(
          'lastName',
          response?.data?.data?.last_name || EMPTY_STRING
        );
        formik.setFieldValue(
          'gender',
          _find(userCheckList?.gender, {
            value: response?.data?.data?.gender,
          }) || userCheckList?.gender[0]
        );
        formik.setFieldValue(
          'onHealthPlan',
          findOnHealthPlan || userCheckList?.onHealthPlan[1]
        );
        formik.setFieldValue(
          'healthPlanName',
          response?.data?.data?.insurance_plan_name || EMPTY_STRING
        );
        if (!_includes(addUserFields?.DOB, response?.data?.data?.role))
          formik.setFieldValue(
            'DOB',
            setDatePickerFormat(response?.data?.data?.dob)
          );
        if (!_includes(addUserFields?.dateOfHire, response?.data?.data?.role))
          formik.setFieldValue(
            'dateOfHire',
            setDatePickerFormat(response?.data?.data?.date_of_hire)
          );
        formik.setFieldValue(
          'userCode',
          response?.data?.data?.code || EMPTY_STRING
        );
        formik.setFieldValue(
          'username',
          response?.data?.data?.username || EMPTY_STRING
        );
        setDefaultUserName(response?.data?.data?.username || EMPTY_STRING);
        formik.setFieldValue(
          'email',
          response?.data?.data?.email || EMPTY_STRING
        );
        formik.setFieldValue(
          'personalEmail',
          response?.data?.data?.p_email || EMPTY_STRING
        );
        formik.setFieldValue(
          'password',
          response?.data?.data?.password || EMPTY_STRING
        );
        formik.setFieldValue(
          'confirmPassword',
          response?.data?.data?.password || EMPTY_STRING
        );
        formik.setFieldValue(
          'employeeId',
          response?.data?.data?.employeeid || EMPTY_STRING
        );
        formik.setFieldValue(
          'socialSecurityNumber',
          response?.data?.data?.securitycode || EMPTY_STRING
        );
        formik.setFieldValue(
          'timezone',
          response?.data?.data?.timezone || timezonesList[0]
        );
        formik.setFieldValue(
          'lastCreatedDate',
          setDateFormat(response?.data?.data?.created)
        );
        formik.setFieldValue(
          'lastUpdatedDate',
          setDateFormat(response?.data?.data?.updated)
        );
        setStatus(response?.data?.data?.status ? true : false);
        setOrganizationOrDepartmentCodeVerify(true);
        return setDefaultUserSettingValue(userId);
      }
      setDefaultUserSettingValue(userId);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (userId) {
      setDefaultUserValue(userId);
    }
  }, []);

  const generatePassKey = async () => {
    if (formik?.values?.generatePassKey)
      return errorToast('Key is already active for this user.');
    setGeneratePassKeyLoading(true);
    try {
      const response: any = await addUpdateQuery('/user/generate-passkey', {
        id: userId,
      });
      if (response?.data?.success) {
        formik.setFieldValue(
          'generatePassKey',
          response?.data?.data?.passkey || EMPTY_STRING
        );
        return setGeneratePassKeyLoading(false);
      }
      setGeneratePassKeyLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setGeneratePassKeyLoading(false);
      return serverErrorToast(error);
    }
  };

  const validationSchema = Yup.object().shape({
    role: Yup.object().required('Role is required.'),
    username: Yup.string()
      .min(8, 'Username must be at least 8 characters long')
      .max(50, 'Username must be less than 50 characters long.')
      .required('Username is required.'),
    firstName: Yup.string().required('First name is required.'),
    lastName: Yup.string().required('Last name is required.'),
    physicianType: Yup.object().when('role', (condition, schema) =>
      condition[0]?.id === ROLE.PHYSICIAN
        ? schema.required('Physician type is required.')
        : schema.notRequired()
    ),
    selectOrganizations: Yup.array().when('role', (condition, schema) =>
      _includes(addUserFields?.organizationList, condition[0]?.id)
        ? schema
            .required('Organization is required.')
            .min(1, 'Please select at least one organization.')
        : schema.notRequired()
    ),
    organizationIdOrCode: Yup.string().when('role', (condition, schema) =>
      !_includes(addUserFields?.organizationIdOrCode, condition[0]?.id)
        ? schema.test(
            'organization-id-code',
            'Please verify organization id or code.',
            () => {
              return organizationOrDepartmentCodeVerify;
            }
          )
        : schema.notRequired()
    ),
    department: Yup.object().when('role', (condition, schema) =>
      !_includes(addUserFields?.organizationIdOrCode, condition[0]?.id) &&
      organizationOrDepartmentCodeVerify
        ? schema.required('Department is required.')
        : schema.notRequired()
    ),
    location: Yup.object().when('role', (condition, schema) =>
      !_includes(addUserFields?.organizationIdOrCode, condition[0]?.id) &&
      organizationOrDepartmentCodeVerify
        ? schema.required('Location is required.')
        : schema.notRequired()
    ),
    healthPlanName: Yup.string().when('onHealthPlan', (condition, schema) =>
      condition[0]?.value === POSSIBLE_TYPE.YES
        ? schema.required('Health plan name is required.')
        : schema.notRequired()
    ),
    DOB: Yup.date().when('role', (condition, schema) =>
      !_includes(addUserFields?.DOB, condition[0]?.id)
        ? schema
            .required('DOB is required.')
            .test(
              'DOB',
              'You must be over 18 years old.',
              (date) => moment().diff(moment(date), 'years') >= 18
            )
        : schema.notRequired()
    ),
    dateOfHire: Yup.date().when('role', (condition, schema) =>
      !_includes(addUserFields?.dateOfHire, condition[0]?.id)
        ? schema
            .notRequired()
            .test(
              'dateOfHire',
              'Date of hire must be at least 18 years after DOB.',
              (value, context) => {
                const { DOB } = context.parent;
                if (DOB && value) {
                  return moment(value).isSameOrAfter(
                    moment(DOB).add(18, 'years'),
                    'day'
                  );
                }
                return true;
              }
            )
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
          if (!value || !email) return true;
          return value !== email;
        }
      ),
    zipPostalCode: Yup.string().when('role', (condition, schema) =>
      !_includes(addUserFields?.zipPostalCode, condition[0]?.id)
        ? schema.test(
            'zip-postal-code',
            'Please verify zip/postal code.',
            () => {
              return zipPostalCodeVerify;
            }
          )
        : schema.notRequired()
    ),
  });

  const createUserSetting = async (values: any, createdId: any) => {
    try {
      const communicationType = _join(
        _map(_filter(formik?.values?.communicationType, { isCheck: 1 }), 'key'),
        ','
      );
      const response: any = await addUpdateQuery(
        userId ? '/user/settings/update' : '/user/settings/create',
        {
          id: values?.settingId ? values?.settingId : UNDEFINED,
          role_id: values?.role?.id,
          user_id: createdId,
          country: !_includes(addUserFields?.zipPostalCode, values?.role?.id)
            ? values?.country?.name
            : UNDEFINED,
          state: !_includes(addUserFields?.zipPostalCode, values?.role?.id)
            ? values?.stateCode
            : UNDEFINED,
          city: !_includes(addUserFields?.zipPostalCode, values?.role?.id)
            ? values?.city
            : UNDEFINED,
          zip: !_includes(addUserFields?.zipPostalCode, values?.role?.id)
            ? values?.zipPostalCode
            : UNDEFINED,
          cphone: !_includes(addUserFields?.cellPhone, values?.role?.id)
            ? values?.cellPhone
            : UNDEFINED,
          wphone: !_includes(addUserFields?.workPhoneNumber, values?.role?.id)
            ? values?.workPhoneNumber
            : UNDEFINED,
          hphone: !_includes(addUserFields?.homePhone, values?.role?.id)
            ? values?.homePhone
            : UNDEFINED,
          wphone_ext: !_includes(
            addUserFields?.workPhoneExtension,
            values?.role?.id
          )
            ? values?.workPhoneExtension
            : UNDEFINED,
          address: !_includes(addUserFields?.homeAddress, values?.role?.id)
            ? values?.homeAddress1
            : UNDEFINED,
          address2: !_includes(addUserFields?.homeAddress, values?.role?.id)
            ? values?.homeAddress2
            : UNDEFINED,
          jobtitle: !_includes(addUserFields?.jobTitle, values?.role?.id)
            ? values?.jobTitle
            : UNDEFINED,
          coach_type: _includes(
            [ROLE.GLOBAL_COACH, ROLE.COACH],
            values?.role?.id
          )
            ? values?.coachType?.value
            : UNDEFINED,
          communication_type: _includes(
            [ROLE.GLOBAL_COACH, ROLE.COACH],
            values?.role?.id
          )
            ? communicationType
            : UNDEFINED,
        },
        userId ? 'put' : UNDEFINED
      );
      if (response?.data?.success) {
        successToast(
          userId
            ? 'User has been updated successfully.'
            : 'User has been created successfully.'
        );
        dispatch(setUsersListRefetch(true));
        if (!userId) dispatch(setDashboardDetailsRefetch(true));
        return router.push(
          `/users/users-list${tableFilter?.users || EMPTY_STRING}`
        );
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
    onSubmit: async (values) => {
      setButtonLoading(true);
      let data: any = new FormData();
      if (userId) data.append('id', userId);
      data.append('role_id', values?.role?.id);
      data.append('first_name', values?.firstName);
      data.append('middle_name', values?.middleName);
      data.append('last_name', values?.lastName);
      if (!_includes(addUserFields?.gender, values?.role?.id))
        data.append('gender', values?.gender?.value);
      if (!_includes(addUserFields?.DOB, values?.role?.id))
        data.append('dob', passDateFormatInRequest(values?.DOB));
      if (
        !_includes(addUserFields?.dateOfHire, values?.role?.id) &&
        values?.dateOfHire
      )
        data.append(
          'date_of_hire',
          passDateFormatInRequest(values?.dateOfHire)
        );
      if (!_includes(addUserFields?.onHealthPlan, values?.role?.id)) {
        data.append('on_insurance_plan', values?.onHealthPlan?.value);
        if (values?.onHealthPlan?.value === POSSIBLE_TYPE.YES)
          data.append('insurance_plan_name', values?.healthPlanName);
      }
      if (!_includes(addUserFields?.socialSecurityNumber, values?.role?.id))
        data.append('securitycode', values?.socialSecurityNumber);
      if (_includes(addUserFields?.organizationList, values?.role?.id)) {
        data.append(
          'assign_org',
          getMultipleSelectBoxIds(values?.selectOrganizations)
        );
      }
      if (
        !_includes(addUserFields?.organizationIdOrCode, values?.role?.id) &&
        organizationOrDepartmentCodeVerify
      ) {
        data.append('companytype_id', values?.companyType?.id);
        data.append('membership_code', values?.organizationIdOrCode);
        data.append('org_id', values?.organizationId);
        data.append('department_id', values?.department?.id);
        data.append('location', values?.location?.id);
      }
      if (!_includes(addUserFields?.employeeId, values?.role?.id))
        data.append('employeeid', values?.employeeId);
      if (formik?.values?.role?.id === ROLE.PHYSICIAN)
        data.append('physiciantype_id', values?.physicianType?.id);
      if (values?.personalEmail) data.append('p_email', values?.personalEmail);
      if (!userId || defaultUserName !== values?.username) {
        data.append('username', values?.username);
      }
      data.append('email', values?.email);
      if (values?.password) data.append('password', values?.password);
      if (values?.timezone)
        data.append('timezone', values?.timezone?.timezone_name);
      data.append('status', status ? 1 : 0);
      try {
        const response: any = await addUpdateQuery(
          userId ? '/user/update' : '/user/create',
          data,
          userId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          return createUserSetting(
            values,
            response?.data?.data?.user_id || userId
          );
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  const emailResetPassword = async () => {
    setEmailResetPasswordModal(!emailResetPasswordModal);
    setEmailResetPasswordLoading(true);
    try {
      const response: any = await addUpdateQuery('/user/reset-password', {
        user_id: userId,
        email: 1,
      });
      if (response?.data?.success) {
        setEmailResetPasswordLoading(false);
        successToast('Password has been reset & emailed to User.');
        return router.push(
          `/users/users-list${tableFilter?.users || EMPTY_STRING}`
        );
      }
      setEmailResetPasswordLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setEmailResetPasswordLoading(false);
      return serverErrorToast(error);
    }
  };

  const allowRoles = userId
    ? _filter(rolesList, (role: any) =>
        _includes(
          [
            ROLE.REGISTERED,
            ROLE.ORGANIZATION_ADMIN,
            ROLE.CHAMPION,
            ROLE.SPOUSE,
          ],
          role.id
        )
      )
    : _filter(
        rolesList,
        (role: any) => !_includes([ROLE.SUPER_ADMIN], role.id)
      );

  const cellPhoneGridSize = _includes(
    [
      ROLE.NEWSLETTER_DESIGNER,
      ROLE.ENGAGEMENT_DATA_MANAGER,
      ROLE.MARKETING_MANAGER,
      ROLE.GLOBAL_MARKETING_MANAGER,
      ROLE.GLOBAL_DATA_MANAGER,
      ROLE.DATA_MANAGER,
      ROLE.CENSUS_ADMIN,
      ROLE.CENSUS_GLOBAL_ADMIN,
      ROLE.REGIONAL_ADMIN,
      ROLE.BROKER_ADMIN,
      ROLE.BROKER,
      ROLE.GLOBAL_COACH,
      ROLE.COACH,
    ],
    formik?.values?.role?.id
  )
    ? 12
    : 6;

  const workPhoneExtensionGridSize = _includes(
    [ROLE.SUPPORT_LEVEL_1],
    formik?.values?.role?.id
  )
    ? 12
    : 6;

  const timezoneGridSize = _includes(
    [ROLE.GLOBAL_COACH, ROLE.COACH],
    formik?.values?.role?.id
  )
    ? 4
    : 12;

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title={userId ? 'Edit User' : 'Add User'} description='' />
      <EmailResetPasswordModal
        title='Email Reset Password'
        openModal={emailResetPasswordModal}
        toggle={() => setEmailResetPasswordModal(!emailResetPasswordModal)}
        resetPassword={emailResetPassword}
        messages='Are you sure you want to email reset password?'
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>{userId ? 'Edit' : 'Add'} User</Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            {userId && (
              <Box>
                <Stack
                  direction='row'
                  alignItems='center'
                  spacing={1.3}
                  className='cursor-pointer'
                >
                  <Switch
                    defaultChecked={status}
                    onChange={() => setStatus(!status)}
                  />
                  <Typography color='var(--color-title)'>Status</Typography>
                </Stack>
              </Box>
            )}
            <Box>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text={userId ? 'Update' : 'Create'}
                backgroundColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                loading={buttonLoading}
                width={85}
              />
            </Box>
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Cancel'
                backgroundColor='var(--color-button-background-secondary)'
                textColor='var(--color-button-text-secondary)'
                borderColor='var(--color-button-background-secondary)'
                onClick={() =>
                  router.push(
                    `/users/users-list${tableFilter?.users || EMPTY_STRING}`
                  )
                }
                width={85}
              />
            </Box>
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          {userId && (
            <Stack
              direction='row'
              alignItems='center'
              flexWrap='wrap'
              gap={1.3}
              marginBottom={2}
            >
              <Box>
                <Button
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Reset Password'
                  backgroundColor='var(--color-background-login-button)'
                  borderColor='var(--color-background-login-button)'
                  width={155}
                  onClick={() =>
                    router.push(
                      `/users/users-list/${userId}/reset-password${
                        tableFilter?.users || EMPTY_STRING
                      }`
                    )
                  }
                />
              </Box>
              <Box>
                <Button
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Email Reset Password'
                  backgroundColor='var(--color-background-login-button)'
                  borderColor='var(--color-background-login-button)'
                  onClick={() =>
                    setEmailResetPasswordModal(!emailResetPasswordModal)
                  }
                  loading={emailResetPasswordLoading}
                  width={192}
                />
              </Box>
            </Stack>
          )}
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: userId ? 4 : 6 }}>
              <Input
                formik={formik}
                type='text'
                name='username'
                label='Username'
                isCopy='Username'
                marginBottom={15}
                required
              />
            </Grid>
            {userId && (
              <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                <Input
                  formik={formik}
                  type='text'
                  name='userCode'
                  label='User ID'
                  marginBottom={15}
                  disabled
                />
              </Grid>
            )}
            <Grid size={{ xs: 12, sm: 6, md: userId ? 4 : 6 }}>
              <SelectBox
                list={allowRoles}
                formik={formik}
                name='role'
                label='Role'
                placeHolder='-Select Role-'
                onDropdownOpen={() => dispatch(setRolesList(getListQuery))}
                optionKey='title'
                marginBottom={15}
                loading={isLoading === 'roles'}
                required
              />
            </Grid>
          </Grid>
          {userId && (
            <Box>
              <Stack
                direction='row'
                alignItems='center'
                flexWrap='wrap'
                gap={1.3}
                marginBottom={2}
              >
                <Box>
                  <Button
                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                    text='Generate Pass Key'
                    backgroundColor='var(--color-background-login-button)'
                    borderColor='var(--color-background-login-button)'
                    onClick={generatePassKey}
                    loading={generatePassKeyLoading}
                    width={168}
                    height={45}
                  />
                </Box>
                <Box>
                  <Input
                    formik={formik}
                    type='text'
                    name='generatePassKey'
                    width={262}
                    isCopy='Generate pass key'
                    disabled
                  />
                </Box>
              </Stack>
              <Typography marginBottom={2}>
                <Typography
                  variant='caption'
                  fontWeight={600}
                  marginRight={0.625}
                >
                  Note:
                </Typography>
                Generated Pass Key would remain active and visible for 1 Hour
                only.
              </Typography>
            </Box>
          )}
          {formik?.values?.role?.id === ROLE.PHYSICIAN && (
            <SelectBox
              list={physicianTypeList}
              formik={formik}
              name='physicianType'
              placeHolder='-Select Physician Type-'
              label='Physician Type'
              optionKey='name'
              marginBottom={15}
              required
            />
          )}
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 4, md: 4 }}>
              <Input
                formik={formik}
                type='text'
                name='firstName'
                label='First Name'
                marginBottom={15}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4, md: 4 }}>
              <Input
                formik={formik}
                type='text'
                name='middleName'
                label='Middle Name'
                marginBottom={15}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4, md: 4 }}>
              <Input
                formik={formik}
                type='text'
                name='lastName'
                label='Last Name'
                marginBottom={15}
                required
              />
            </Grid>
            {!_includes(addUserFields?.jobTitle, formik?.values?.role?.id) && (
              <Grid size={{ xs: 12, sm: 12, md: 12 }}>
                <Input
                  formik={formik}
                  type='textarea'
                  name='jobTitle'
                  label='Job Title'
                  maxRows={5}
                  height={150}
                  marginBottom={15}
                  multiline
                />
              </Grid>
            )}
            {!_includes(
              addUserFields?.socialSecurityNumber,
              formik?.values?.role?.id
            ) && (
              <Grid size={{ xs: 12, sm: 12, md: 12 }}>
                <Input
                  formik={formik}
                  type='number'
                  name='socialSecurityNumber'
                  label='Social Security Number'
                  marginBottom={15}
                />
              </Grid>
            )}
            {_includes(
              addUserFields?.organizationList,
              formik?.values?.role?.id
            ) && (
              <Grid size={{ xs: 12, sm: 12, md: 12 }}>
                <SelectBox
                  list={organizationsList}
                  formik={formik}
                  name='selectOrganizations'
                  label='Organizations'
                  placeHolder='-Select Organizations-'
                  onDropdownOpen={() =>
                    dispatch(setOrganizationsList(getListQuery))
                  }
                  optionKey='company_name'
                  loading={isLoading === 'organizations'}
                  marginBottom={15}
                  multiple
                  required
                />
              </Grid>
            )}
            {!_includes(
              addUserFields?.organizationIdOrCode,
              formik?.values?.role?.id
            ) && (
              <Grid size={{ xs: 12, sm: 12, md: 12 }}>
                <OrganizationOrDepartmentCodeVerification
                  formik={formik}
                  organizationIdOrCodeLabel='Organization ID'
                  departmentLabel='Department'
                  locationLabel='Location'
                  companyTypeFieldName='companyType'
                  organizationIdOrCodeFieldName='organizationIdOrCode'
                  organizationId='organizationId'
                  departmentFieldName='department'
                  locationFieldName='location'
                  departmentsList={departmentsList}
                  locationsList={locationsList}
                  setDepartmentList={setDepartmentList}
                  setLocationsList={setLocationsList}
                  organizationOrDepartmentCodeVerify={
                    organizationOrDepartmentCodeVerify
                  }
                  setOrganizationOrDepartmentCodeVerify={
                    setOrganizationOrDepartmentCodeVerify
                  }
                  marginBottom={15}
                  disabled={userId}
                />
              </Grid>
            )}
            {(!_includes(addUserFields?.DOB, formik?.values?.role?.id) ||
              !_includes(
                addUserFields?.dateOfHire,
                formik?.values?.role?.id
              )) && (
              <Fragment>
                {!_includes(addUserFields?.DOB, formik?.values?.role?.id) && (
                  <Grid
                    size={{
                      xs: 12,
                      sm: 6,
                      md: _includes(
                        addUserFields?.dateOfHire,
                        formik?.values?.role?.id
                      )
                        ? 12
                        : 6,
                    }}
                  >
                    <DatePicker
                      formik={formik}
                      name='DOB'
                      label='DOB'
                      maxDate={moment().subtract(18, 'years')}
                      marginBottom={15}
                      required
                    />
                  </Grid>
                )}
                {!_includes(
                  addUserFields?.dateOfHire,
                  formik?.values?.role?.id
                ) && (
                  <Grid
                    size={{
                      xs: 12,
                      sm: 6,
                      md: _includes(
                        addUserFields?.DOB,
                        formik?.values?.role?.id
                      )
                        ? 12
                        : 6,
                    }}
                  >
                    <DatePicker
                      formik={formik}
                      name='dateOfHire'
                      label='Date of Hire'
                      marginBottom={15}
                      minDate={moment(formik?.values?.DOB).add(18, 'years')}
                    />
                  </Grid>
                )}
              </Fragment>
            )}
            {ROLE.SUPPORT_LEVEL_1 !== formik?.values?.role?.id && (
              <Grid size={{ xs: 12, sm: 12, md: 12 }}>
                <Stack
                  direction='row'
                  alignItems='center'
                  flexWrap='wrap'
                  gap={{ xs: 2, sm: 5, md: 5 }}
                  marginBottom={2}
                >
                  {!_includes(
                    addUserFields?.onHealthPlan,
                    formik?.values?.role?.id
                  ) && (
                    <Box>
                      <RadioGroupButtons
                        label='On Health Plan'
                        list={userCheckList?.onHealthPlan}
                        checked={formik?.values?.onHealthPlan}
                        onClick={(value: any) =>
                          formik.setFieldValue('onHealthPlan', value)
                        }
                      />
                    </Box>
                  )}
                  {!_includes(
                    addUserFields?.gender,
                    formik?.values?.role?.id
                  ) && (
                    <Box>
                      <RadioGroupButtons
                        label='Gender'
                        list={userCheckList?.gender}
                        checked={formik?.values?.gender}
                        onClick={(value: any) =>
                          formik.setFieldValue('gender', value)
                        }
                      />
                    </Box>
                  )}
                </Stack>
              </Grid>
            )}
            <Grid size={{ xs: 12, sm: 12, md: 12 }}>
              {!_includes(
                addUserFields?.onHealthPlan,
                formik?.values?.role?.id
              ) &&
                formik?.values?.onHealthPlan?.value === POSSIBLE_TYPE.YES && (
                  <Input
                    formik={formik}
                    type='text'
                    name='healthPlanName'
                    label='Health Plan Name'
                    marginBottom={15}
                    required
                  />
                )}
            </Grid>
            {!userId && (
              <Fragment>
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                  <Input
                    formik={formik}
                    type='password'
                    name='password'
                    label='Password'
                    marginBottom={15}
                    required
                    isPassword
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                  <Input
                    formik={formik}
                    type='password'
                    name='confirmPassword'
                    label='Confirm Password'
                    marginBottom={15}
                    required
                    isPassword
                  />
                </Grid>
              </Fragment>
            )}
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
            {!_includes(addUserFields?.cellPhone, formik?.values?.role?.id) && (
              <Grid
                size={{
                  xs: 12,
                  sm: cellPhoneGridSize,
                  md: cellPhoneGridSize,
                }}
              >
                <Input
                  formik={formik}
                  type='number'
                  name='cellPhone'
                  label='Cell Phone'
                  maxLength={10}
                  marginBottom={15}
                />
              </Grid>
            )}
            {!_includes(
              addUserFields?.workPhoneNumber,
              formik?.values?.role?.id
            ) && (
              <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                <Input
                  formik={formik}
                  type='number'
                  name='workPhoneNumber'
                  label='Work Phone Number'
                  maxLength={10}
                  marginBottom={15}
                />
              </Grid>
            )}
            {!_includes(
              addUserFields?.workPhoneExtension,
              formik?.values?.role?.id
            ) && (
              <Grid
                size={{
                  xs: 12,
                  sm: workPhoneExtensionGridSize,
                  md: workPhoneExtensionGridSize,
                }}
              >
                <Input
                  formik={formik}
                  type='number'
                  name='workPhoneExtension'
                  label='Work Phone Extension'
                  maxLength={10}
                  marginBottom={15}
                />
              </Grid>
            )}
            {!_includes(addUserFields?.homePhone, formik?.values?.role?.id) && (
              <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                <Input
                  formik={formik}
                  type='number'
                  name='homePhone'
                  label='Home Phone'
                  maxLength={10}
                  marginBottom={15}
                />
              </Grid>
            )}
            {!_includes(addUserFields?.homePhone, formik?.values?.role?.id) && (
              <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                <Input
                  formik={formik}
                  type='text'
                  name='homeAddress1'
                  label='Home Address 1'
                  marginBottom={15}
                />
              </Grid>
            )}
            {!_includes(
              addUserFields?.homeAddress,
              formik?.values?.role?.id
            ) && (
              <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                <Input
                  formik={formik}
                  type='text'
                  name='homeAddress2'
                  label='Home Address 2'
                  marginBottom={15}
                />
              </Grid>
            )}
            {!_includes(
              addUserFields?.employeeId,
              formik?.values?.role?.id
            ) && (
              <Grid size={{ xs: 12, sm: 12, md: 12 }}>
                <Input
                  formik={formik}
                  type='text'
                  name='employeeId'
                  label='Employee ID'
                  marginBottom={15}
                />
              </Grid>
            )}
            {!_includes(
              addUserFields?.zipPostalCode,
              formik?.values?.role?.id
            ) && (
              <Grid size={{ xs: 12, sm: 12, md: 12 }}>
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
              </Grid>
            )}
            {_includes(
              [ROLE.GLOBAL_COACH, ROLE.COACH],
              formik?.values?.role?.id
            ) && (
              <Fragment>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <RadioGroupButtons
                    label='Coach Type'
                    list={userCheckList?.coachType}
                    checked={formik?.values?.coachType}
                    onClick={(value: any) =>
                      formik.setFieldValue('coachType', value)
                    }
                    marginBottom={2}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <CheckBoxGroupButtons
                    label='Communication Type'
                    list={formik?.values?.communicationType}
                    onClick={(newList: any) =>
                      formik.setFieldValue('communicationType', newList)
                    }
                    marginBottom={2}
                  />
                </Grid>
              </Fragment>
            )}
            <Grid
              size={{
                xs: 12,
                sm: timezoneGridSize,
                md: timezoneGridSize,
              }}
            >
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
            </Grid>
          </Grid>
        </Box>
        <Box>
          <Typography color='var(--color-common-text)' marginTop={2}>
            Creation Date : {formik?.values?.lastCreatedDate}
          </Typography>
          {userId && (
            <Typography color='var(--color-common-text)' marginTop={1.25}>
              Last Updated Date : {formik?.values?.lastUpdatedDate}
            </Typography>
          )}
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(AddUser, modulesAccess?.users?.usersList?.add);
