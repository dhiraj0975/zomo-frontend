import { Fragment, useEffect, useState } from 'react';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';
import Button from '@/components/Button';
import Input from '@/components/Input/index';
import { Form } from '@/styles/common';
import Typography from '@mui/material/Typography';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import Grid from '@mui/material/Grid';
import _find from 'lodash/find';
import TextFieldStyled from '@/components/DatePicker';
import Stack from '@mui/material/Stack';
import useMediaQuery from '@mui/material/useMediaQuery';
import _map from 'lodash/map';
import _isEmpty from 'lodash/map';
import _includes from 'lodash/includes';

import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  NULL,
  SCREEN_SOLUTION,
  validEmail,
} from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import { useApiQueries } from '@/api';
import { checkRole, getUpdatedFields } from '@common/helpers/defaults';
import { getDateFormat, setDatePicker } from '@common/helpers/date';
import moment from 'moment';
import ControlledCheckbox from '@/components/CheckBox';
import GroupButtons from '@/components/RadioButton';
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';
import SelectBox from '@/components/SelectBox';
import { emailResetPassword } from '@/redux/actions/authActions/auth';
import { NAVBAR_ROUTE, ORG_ROUTE } from '@/utils/routeConstant';
import { useRouter } from 'next/navigation';
import { dispatch, RootState, useSelector } from '@/redux/store';
import { setProfileData } from '@/redux/slices/userProfileSlice';
import { getDepartmentsList } from '@/redux/actions/oragnizationActions/organization';
import { getUserMeta } from '@/utils/localStorage';
import FocusError from '@/components/FocusError';
import { setLanguageList } from '@/redux/slices/commonSlice';
import _orderBy from 'lodash/orderBy';

const userRoles = [
  { id: 2, name: 'User', alias: 'registered' },
  { id: 11, name: 'Organization Admin', alias: 'orgadmin' },
  { id: 16, name: 'Spouse', alias: 'spouse' },
  { id: 12, name: 'Champion', alias: 'WCH' },
  { id: 13, name: 'Manager', alias: 'Mgr' },
];

const UpdateProfile = () => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const { t, setLang } = useTranslation();

  const { userRole, updateUserProfile, user } = useAuth();
  const { profileData, profileLoading } = useSelector(
    (state: RootState) => state.userProfile
  );
  const { companySettings, languageList } = useSelector(
    (state: RootState) => state.commonSlice
  );
  const [languageLoading, setLanguageLoading] = useState(false);

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);
  const [is_reqd_empid, setis_reqd_empid] = useState(
    companySettings?.is_reqd_empid
  );
  const [employee_id, setemployee_id] = useState(companySettings?.employee_id);

  const successToast = useErrorToast('success');
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const isTablet = useMediaQuery(SCREEN_SOLUTION.TABLET);

  const [initialValues, setInitialValues] = useState<any>({
    role_id: NULL,
    department_id: NULL,
    organizationName: EMPTY_STRING,
    email: EMPTY_STRING,
    gender: EMPTY_STRING,
    on_insurance_plan: EMPTY_STRING,
    stopmailsend: 0,
    email_update: 0,
    email_receiving: 0,
    departmentName: '',
    id: EMPTY_STRING,
    securitycode: EMPTY_STRING,
    insurance_plan_name: EMPTY_STRING,
    first_name: EMPTY_STRING,
    middle_name: '',
    last_name: EMPTY_STRING,
    employeeid: EMPTY_STRING,
    jobtitle: EMPTY_STRING,
    p_email: EMPTY_STRING,
    dob: null,
    date_of_hire: null,
    preferred_lang: NULL,
  });

  const is_reqd_ssn: any = companySettings?.is_reqd_ssn;
  const ssn: any = companySettings?.ssn;

  const [departmentList, setDepartmentList] = useState<any>([]);
  const [deptLoading, setDeptLoading] = useState(false);

  useEffect(() => {
    setis_reqd_empid(companySettings?.is_reqd_empid);
    setemployee_id(companySettings?.employee_id);
  }, [companySettings]);

  const handleResetPassword = async (user_id: any) => {
    const res = await emailResetPassword(addUpdateQuery, {
      user_id: user_id,
      email: 1,
    });
    if (res?.success === 1) {
      successToast(res.message);
    } else {
      serverErrorToast(res);
    }
  };

  const validationSchema = Yup.object().shape({
    email: Yup.string()
      .matches(validEmail, 'Please provide a valid email address')
      .required('Email is required'),
    p_email: Yup.string()
      // .required('Personal Email is required') https://linear.app/zomo-health/issue/ZOMO-1644/3-remove-required-validation
      .matches(validEmail, 'Please provide a valid email address')
      .notOneOf(
        [Yup.ref('email')],
        // 'Personal email should not be same as email'
        'Email address already in use.'
      ),
    gender: Yup.string(),
    first_name: Yup.string().required('First Name is required'),
    last_name: Yup.string().required('Last Name is required'),
    dob: Yup.date().required('Date of Birth is required'),
    securitycode:
      is_reqd_ssn === 1
        ? Yup.string().required('Social Security Number is required')
        : Yup.string(),
    employeeid:
      checkRole([ROLE.REGISTERED, ROLE.SPOUSE], userRole) &&
      employee_id === 1 &&
      is_reqd_empid === 1
        ? Yup.string().required('Employee ID is required')
        : Yup.string(),
    date_of_hire: Yup.date().when('role', (condition, schema) =>
      !_includes(profileData?.date_of_hire, condition[0]?.id)
        ? schema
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
            )
        : schema.notRequired()
    ),

    insurance_plan_name: Yup.string().when(
      'on_insurance_plan',
      (condition, schema) =>
        condition[0] === 'Yes'
          ? schema.required('Health Plan Name is required')
          : schema.notRequired()
    ),
  });

  let setssnfield: string = '';

  const formik = useFormik({
    initialValues: initialValues,
    enableReinitialize: true,
    validationSchema,
    onSubmit: async (values: any) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      try {
        setLoading(true);
        const response: any = await addUpdateQuery(
          '/user/update',
          {
            ...updatedFields,
            role_id: updatedFields?.role_id?.['id'],
            date_of_hire:
              updatedFields?.date_of_hire &&
              getDateFormat(updatedFields?.date_of_hire, 'YYYY-MM-DD'),
            department_id: updatedFields?.department_id?.['id'],
            dob:
              updatedFields?.dob &&
              getDateFormat(updatedFields?.dob, 'YYYY-MM-DD'),
            id: profileData?.id,
            user_id: user?.id,
            org_id: user?.org_id,
            preferred_lang: values?.preferred_lang?.id,
          },
          'put'
        );
        const resUserSetting = await addUpdateQuery(
          '/user/settings/update',
          {
            id: profileData?.settings?.id,
            user_id: profileData?.id,
            org_id: user?.org_id,
            email_update: updatedFields?.email_update,
            email_receiving: updatedFields?.email_receiving,
            stopmailsend: updatedFields?.stopmailsend,
            jobtitle: updatedFields?.jobtitle,
          },
          'put'
        );
        if (
          response?.data?.success === 1 &&
          resUserSetting?.data?.success === 1
        ) {
          successToast(response?.data?.message);
          if (updatedFields?.preferred_lang) {
            setLang(values?.preferred_lang);
          }
          const userData = getUserMeta();
          updateUserProfile({
            ...userData,
            ...response?.data?.data,
          });
          dispatch(
            setProfileData({
              ...profileData,
              ...response?.data?.data,
              settings: {
                ...profileData?.settings,
                ...resUserSetting?.data?.data,
              },
            })
          );
        } else {
          // Handle failure
          formik.resetForm();
          serverErrorToast(response?.data || resUserSetting?.data);
        }
        setLoading(false);
      } catch (error) {
        formik.resetForm();
        serverErrorToast(error);
        setLoading(false);
      }
    },
  });

  useEffect(() => {
    if (
      checkRole([ROLE.ORGANIZATION_ADMIN, ROLE.CHAMPION], userRole) &&
      profileData?.org_id
    )
      getDepartments();
  }, [profileData, userRole]);

  const getDepartments = async () => {
    if (!_isEmpty(departmentList)) return;
    setDeptLoading(true);
    const res = await getDepartmentsList(getListQuery, {
      company_id: profileData.org_id,
      status: 1,
    });
    if (res?.success === 1) {
      const finalList = _map(res.data, (item) => ({
        id: item?.id,
        name: item?.dept_name,
      }));
      setDepartmentList(finalList);
    } else {
      serverErrorToast(res);
    }
    setDeptLoading(false);
  };

  useEffect(() => {
    if (profileData) {
      const serverData = {
        organizationName: profileData?.company?.name || EMPTY_STRING,
        email: profileData?.email || EMPTY_STRING,
        gender: profileData?.gender || EMPTY_STRING,
        on_insurance_plan: profileData?.on_insurance_plan || EMPTY_STRING,
        email_update: profileData?.settings?.email_update || 0,
        email_receiving: profileData?.settings?.email_receiving || 0,
        stopmailsend: profileData?.settings?.stopmailsend || 0,
        departmentName: profileData?.department?.name || '',
        id: profileData?.code || EMPTY_STRING,
        securitycode: setssnfield || EMPTY_STRING,
        insurance_plan_name: profileData?.insurance_plan_name || EMPTY_STRING,
        first_name: profileData?.first_name || EMPTY_STRING,
        middle_name: profileData?.middle_name || '',
        last_name: profileData?.last_name || EMPTY_STRING,
        employeeid: profileData?.employeeid || EMPTY_STRING,
        jobtitle: profileData?.settings?.jobtitle || EMPTY_STRING,
        p_email: profileData?.p_email || EMPTY_STRING,
        dob: profileData?.dob ? setDatePicker(profileData?.dob) : null,
        date_of_hire: profileData?.date_of_hire
          ? setDatePicker(profileData?.date_of_hire)
          : null,
        role_id: _find(userRoles, { id: profileData?.role_id }) || NULL,
        department_id: profileData?.department || NULL,
        preferred_lang: {
          id: user?.preferred_language?.id,
          activity_name: user?.preferred_language?.title,
          alias: user?.preferred_language?.alias,
        },
      };
      setInitialValues(serverData);
    }
  }, [profileData]);

  const getLanguageList = () => {
    setLanguageLoading(true);
    getListQuery('/company/languages/list', { company_id: user?.org_id })
      .then((response) => {
        const { success, data } = response?.data;
        if (success === 1) {
          const languages = _orderBy(data?.[0]?.languages, ['id'], ['asc']);
          dispatch(setLanguageList(languages));
        } else {
          serverErrorToast(response?.data);
        }
      })
      .catch((error) => {
        serverErrorToast(error);
      })
      .finally(() => setLanguageLoading(false));
  };

  const handleCancel = () => {
    router.push(
      checkRole([ROLE.ORGANIZATION_ADMIN, ROLE.CHAMPION], userRole)
        ? ORG_ROUTE.DASHBOARD
        : NAVBAR_ROUTE.DASHBOARD
    );
  };

  return (
    <Form onSubmit={formik.handleSubmit} noValidate>
      <FocusError formik={formik} />
      <Grid container spacing={{ md: 3, sm: 2, xs: 2 }} mt={{ xs: 1, md: 2 }}>
        {checkRole([ROLE.ORGANIZATION_ADMIN], userRole) && (
          <Fragment>
            <Grid
              size={{ xs: 12 }}
              sx={{ display: 'flex', alignItems: 'center' }}
            >
              <Typography
                variant='body1'
                color={'var(--placeholder-text-color)'}
              >
                {t('Change Password :')}&nbsp;
                <Typography
                  variant='body1'
                  component={'span'}
                  color={'var(--link-color)'}
                  sx={{
                    cursor: 'pointer',
                    ml: '5px',
                  }}
                  onClick={() => handleResetPassword(profileData.id)}
                >
                  {t('Email Reset Password')}
                </Typography>
              </Typography>
            </Grid>
            <Grid size={{ md: 4, sm: 6, xs: 12 }}>
              <SelectBox
                height={56}
                list={userRoles}
                formik={formik}
                name='role_id'
                label='Organization Role'
                optionKey='name'
                mb={'0'}
                required
                disabled={
                  formik.values?.user_role?.id === ROLE.SPOUSE ||
                  userRole === ROLE.ORGANIZATION_ADMIN
                }
              />
            </Grid>
            <Grid size={{ md: 4, sm: 6, xs: 12 }}>
              <SelectBox
                height={56}
                list={departmentList}
                deptLoading={deptLoading}
                formik={formik}
                optionKey='name'
                name='department_id'
                label='Department'
                mb={'0'}
                disableClearable
              />
            </Grid>
          </Fragment>
        )}
        {checkRole(
          [
            ROLE.REGISTERED,
            ROLE.SPOUSE,
            ROLE.CHAMPION,
            ROLE.BROKER_ADMIN,
            ROLE.BROKER,
            ROLE.REGIONAL_ADMIN,
          ],
          userRole
        ) && (
          <Fragment>
            <Grid size={{ md: 4, sm: 6, xs: 12 }}>
              <Input
                formik={formik}
                name='organizationName'
                height={56}
                label='Organization Name'
                disabled
                loading={profileLoading}
              />
            </Grid>
            <Grid size={{ md: 4, sm: 6, xs: 12 }}>
              <Input
                formik={formik}
                name='departmentName'
                height={56}
                label='Department Name'
                disabled
                loading={profileLoading}
              />
            </Grid>
          </Fragment>
        )}

        <Grid size={{ md: 4, sm: 6, xs: 12 }}>
          <Input
            formik={formik}
            name='id'
            label={
              checkRole([ROLE.REGISTERED, ROLE.SPOUSE], userRole)
                ? 'User ID'
                : 'Member ID'
            }
            height={56}
            disabled
            loading={profileLoading}
          />
        </Grid>
        <Grid size={{ md: 6, sm: 6, xs: 12 }}>
          <Input
            formik={formik}
            name='email'
            height={56}
            label='Email'
            required={true}
            type='email'
            loading={profileLoading}
          />
        </Grid>
        <Grid size={{ md: 6, sm: 6, xs: 12 }}>
          <Input
            formik={formik}
            name='p_email'
            height={56}
            label={'Personal Email'}
            type='email'
            loading={profileLoading}
          />
        </Grid>
        {checkRole([ROLE.ORGANIZATION_ADMIN], userRole) && (
          <ControlledCheckbox
            formik={formik}
            label="Enable/Disable user's account changes mail - If you enable this setting user will not get any mail for their account changes."
            name='stopmailsend'
            tooltip={false}
          />
        )}
        {checkRole([ROLE.REGISTERED, ROLE.SPOUSE], userRole) && (
          <Fragment>
            <Grid
              size={{ xs: 12 }}
              sx={{
                color: 'var(--body-text-color)',
                fontSize: '16px',
              }}
            >
              <ControlledCheckbox
                formik={formik}
                label='Lock/Unlock email address'
                name='email_update'
                title={
                  'Click here to lock your email address. This means that the updated email address will not be overridden by the email address provided by your company.'
                }
                placement={isMobile ? 'bottom' : 'right'}
              />
            </Grid>
            <Grid
              size={{ xs: 12 }}
              sx={{
                color: 'var(--body-text-color)',
                fontSize: '16px',
              }}
            >
              <ControlledCheckbox
                formik={formik}
                label='Subscribe/Unsubscribe Wellness Email'
                title='Click here if you would like to opt out of receiving wellness emails. This means that you will not be communicated via email through your wellness vendor.'
                name='email_receiving'
                placement={isMobile ? 'bottom' : 'right'}
              />
            </Grid>
          </Fragment>
        )}
        <Grid size={{ md: ssn === 1 ? 3 : 3, sm: 4, xs: 12 }}>
          <Input
            formik={formik}
            name='first_name'
            height={56}
            required={true}
            label='First Name'
            loading={profileLoading}
          />
        </Grid>
        <Grid size={{ md: ssn === 1 ? 3 : 3, sm: 4, xs: 12 }}>
          <Input
            formik={formik}
            name='middle_name'
            height={56}
            label='Middle Name'
            loading={profileLoading}
          />
        </Grid>
        <Grid size={{ md: ssn === 1 ? 3 : 3, sm: 4, xs: 12 }}>
          <Input
            formik={formik}
            name='last_name'
            height={56}
            required={true}
            label='Last Name'
            loading={profileLoading}
          />
        </Grid>
        {checkRole(
          [
            ROLE.REGISTERED,
            ROLE.SPOUSE,
            ROLE.BROKER_ADMIN,
            ROLE.BROKER,
            ROLE.REGIONAL_ADMIN,
          ],
          userRole
        ) &&
          employee_id === 1 && (
            <Grid size={{ md: 3, sm: 6, xs: 12 }}>
              <Input
                formik={formik}
                name='employeeid'
                height={56}
                label='Employee ID'
                maxLength={60}
                loading={profileLoading}
                required={is_reqd_empid === 1 ? true : false}
              />
            </Grid>
          )}
        <Grid
          size={{
            md: checkRole(
              [
                ROLE.REGISTERED,
                ROLE.SPOUSE,
                ROLE.BROKER_ADMIN,
                ROLE.BROKER,
                ROLE.REGIONAL_ADMIN,
              ],
              userRole
            )
              ? employee_id === 1
                ? 3
                : 3
              : 6,
            sm: 6,
            xs: 12,
          }}
        >
          <TextFieldStyled
            formik={formik}
            name='dob'
            disableFuture={true}
            label='Date of Birth'
            required={true}
            type='date'
            height={56}
            placeHolder='Date of birth'
            maxDate={moment().subtract(18, 'years')}
            loading={profileLoading}
          />
        </Grid>
        <Grid
          size={{
            md: checkRole(
              [
                ROLE.REGISTERED,
                ROLE.SPOUSE,
                ROLE.BROKER_ADMIN,
                ROLE.BROKER,
                ROLE.REGIONAL_ADMIN,
              ],
              userRole
            )
              ? employee_id === 1
                ? 3
                : 4
              : 6,
            sm: 6,
            xs: 12,
          }}
        >
          <TextFieldStyled
            formik={formik}
            name='date_of_hire'
            height={56}
            label='Date of Hire'
            minDate={moment(formik?.values?.dob).add(18, 'years')}
            placeHolder='Date of Hire'
            loading={profileLoading}
          />
        </Grid>
        {checkRole([ROLE.REGISTERED, ROLE.SPOUSE], userRole) && (
          <Grid size={{ md: employee_id === 1 ? 3 : 4, sm: 6, xs: 12 }}>
            <Input
              formik={formik}
              name='jobtitle'
              height={56}
              label='Job Title'
              loading={profileLoading}
            />
          </Grid>
        )}
        {companySettings?.is_internationalization === 1 && (
          <Grid
            size={{
              lg: employee_id === 1 ? 3 : 4,
              md: employee_id === 1 ? 8 : 4,
              sm: employee_id === 1 ? 12 : 6,
              xs: 12,
            }}
          >
            <SelectBox
              // label='Please select preferred language'
              useFor={'user'}
              name='preferred_lang'
              formik={formik}
              list={languageList}
              optionKey='activity_name'
              label={'Preferred Language'}
              disableClearable={true}
              onDropdownOpen={() => {
                if (languageList.length === 0) {
                  getLanguageList();
                }
              }}
              loading={languageLoading}
            />
          </Grid>
        )}
        <Grid size={{ lg: 3, md: 4, sm: 4, xs: 12 }}>
          <GroupButtons
            name='on_insurance_plan'
            formik={formik}
            label='On Health Plan'
            list={[
              { value: 'Yes', name: 'Yes' },
              { value: 'No', name: 'No' },
            ]}
          />
        </Grid>
        <Grid size={{ lg: 9, md: 8, sm: 8, xs: 12 }}>
          <GroupButtons
            name='gender'
            formik={formik}
            label='Gender'
            list={[
              { value: 'male', name: 'Male' },
              { value: 'female', name: 'Female' },
              { value: 'other', name: 'Other' },
            ]}
          />
        </Grid>

        {formik.values.on_insurance_plan === 'Yes' ? (
          <Grid size={{ md: 4, sm: 6, xs: 12 }}>
            <Input
              formik={formik}
              name='insurance_plan_name'
              height={56}
              label='Health Plan Name'
              loading={profileLoading}
            />
          </Grid>
        ) : null}
        {checkRole([ROLE.ORGANIZATION_ADMIN], userRole) && (
          <Fragment>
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
                    {profileData?.created}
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
                    {profileData?.updated}
                  </Typography>
                </Typography>
              </Stack>
            </Grid>
          </Fragment>
        )}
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
          text='Cancel'
        />
      </Box>
    </Form>
  );
};

export default UpdateProfile;
