'use client';

// Libraries
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import _isEmpty from 'lodash/isEmpty';
import _size from 'lodash/size';
import _map from 'lodash/map';
import _find from 'lodash/find';
import _filter from 'lodash/filter';
import _every from 'lodash/every';
import _values from 'lodash/values';
import _join from 'lodash/join';
import _isUndefined from 'lodash/isUndefined';

// Common Components
import Switch from '@/components/Switch';
import SelectBox from '@/components/SelectBox';
import TextFormatter from '@/components/TextFormatter';
import Input from '@/components/Input';
import PhoneNumber from '@/components/Input/phoneNumber';
import File from '@/components/Input/file';
import UploadedFileView from '@/components/UploadedFileView';
import SingleButton from '@/components/CheckBox/singleButton';
import ZipPostalCodeVerification from '@/components/ZipPostalCodeVerification';
import DatePicker from '@/components/DatePicker';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import { Form, StatusSectionStyled } from '@/styles/common';

// Utils
import ROLE from '@common/constants/roles';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
  EMPTY_ARRAY,
  NO_CHANGES_FOUND,
  SUPPORTED_IMAGE_EXTENSIONS,
  DEFAULT_COUNTY_CODE,
} from '@common/constants/defaults';
import { addHttpURL, getUpdatedFields } from '@common/helpers/defaults';
import { setDatePickerFormat, checkKeyExitOrNot } from '@common/helpers/date';
import { setDateFormat } from '@common/helpers/date';
import Meta from '@/utils/meta';
import { organizationAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { countryList } from '@common/mocks/defaults';
import {
  billingFrequencyList,
  packageList,
  organizationCheckList,
} from '@common/mocks/organizations';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationTypesList } from '@/redux/slices/commonSlice';
import { setOrganizationsListRefetch } from '@/redux/slices/organizationsSlice';
import { setDashboardDetailsRefetch } from '@/redux/slices/dashboardSlice';

// API
import { useApiQueries } from '@/api';

const AddOrganization = () => {
  const params = useParams<{ id: string[] }>();
  const organizationId: any = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { getListQuery, getOneQuery, addUpdateQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { isLoading, organizationTypesList, tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  useBreadcrumb(
    'Organization',
    organizationAdd(organizationId ? 'Edit Organization' : 'Add Organization')
  );
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [buttonLoading, setButtonLoading] = useState(false);
  const [zipPostalCodeVerify, setZipPostalCodeVerify] = useState(false);
  const [brokerPortalsListLoading, setBrokerPortalsListLoading] =
    useState<any>(false);
  const [brokersList, setBrokersList] = useState(EMPTY_ARRAY);
  const [brokerPortalsList, setBrokerPortalsList] = useState(EMPTY_ARRAY);
  const [status, setStatus] = useState(true);
  const [companyLightLogoLoading, setCompanyLightLogoLoading] = useState(true);
  const [companyDarkLogoLoading, setCompanyDarkLogoLoading] = useState(true);
  const [usersListLoading, setUsersListLoading] = useState(false);
  const [
    clientEngagementManagerUsersList,
    setClientEngagementManagerUsersList,
  ] = useState<any>(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    testingOrg: false,
    organizationType: NULL,
    organizationName: EMPTY_STRING,
    companyLightLogo: NULL,
    companyDarkLogo: NULL,
    countryCode: DEFAULT_COUNTY_CODE,
    phoneNumber: EMPTY_STRING,
    streetAddress: EMPTY_STRING,
    country: countryList[0],
    state: EMPTY_STRING,
    stateCode: EMPTY_STRING,
    city: EMPTY_STRING,
    zipPostalCode: EMPTY_STRING,
    website: EMPTY_STRING,
    wellnessProgramName: EMPTY_STRING,
    customizeEmployeeInstructions: EMPTY_STRING,
    additionalBillingDetails: EMPTY_STRING,
    broker: NULL,
    brokerPortals: EMPTY_ARRAY,
    brokerageFirmName: EMPTY_STRING,
    contractStartDate: NULL,
    contractEndDate: NULL,
    billingEmailAddress: EMPTY_STRING,
    billingFrequency: NULL,
    clientEngagementManager: EMPTY_ARRAY,
    package: NULL,
    billingStartDate: NULL,
    billingEndDate: NULL,
    dateOfExpenseSubmission: NULL,
    expenseDescriptionAmount: EMPTY_STRING,
    employeeIDShow: organizationCheckList?.employeeIDShow[0],
    employeeIdRequired: organizationCheckList?.employeeIdRequired[1],
    lastCreatedDate: EMPTY_STRING,
    lastUpdatedDate: EMPTY_STRING,
    contactId: NULL,
    metaId: NULL,
    settingId: NULL,
    assignBrokerId: NULL,
  });

  const getBrokers = async () => {
    setBrokerPortalsListLoading('brokers');
    try {
      const response: any = await getListQuery('/organization/broker-list');
      if (response?.data?.success) {
        setBrokersList(response?.data?.data);
        return setBrokerPortalsListLoading(false);
      }
      setBrokerPortalsListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setBrokerPortalsListLoading(false);
      return serverErrorToast(error);
    }
  };

  const getBrokersPortals = async () => {
    setBrokerPortalsListLoading('broker-portals');
    try {
      const response: any = await getListQuery('/user/list', {
        role_id: [ROLE.BROKER],
      });
      if (response?.data?.success) {
        setBrokerPortalsList(response?.data?.data);
        return setBrokerPortalsListLoading(false);
      }
      setBrokerPortalsListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setBrokerPortalsListLoading(false);
      return serverErrorToast(error);
    }
  };

  const getClientEngagementManagerUsersList = async () => {
    setUsersListLoading(true);
    try {
      const response: any = await getListQuery('/user/list', {
        role_id: [ROLE.CLIENT_ENGAGEMENT_MANAGER],
      });
      if (response?.data?.success) {
        const usersList = _map(
          response?.data?.data,
          ({ email, full_name, id }) => ({
            full_name: `${full_name} (${email})`,
            id,
          })
        );
        setClientEngagementManagerUsersList(usersList);
        return setUsersListLoading(false);
      }
      setUsersListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setUsersListLoading(false);
      return serverErrorToast(error);
    }
  };

  const validationSchema = Yup.object().shape({
    organizationType: Yup.object().required('Organization type is required.'),
    organizationName: Yup.string().required('Organization name is required.'),
    companyLightLogo: Yup.object().required('Company logo is required.'),
    phoneNumber: Yup.string().required('Phone number is required.'),
    streetAddress: Yup.string().required('Street address is required.'),
    zipPostalCode: Yup.string().test(
      'zip-postal-code',
      'Please verify zip/postal code.',
      () => {
        return zipPostalCodeVerify;
      }
    ),
    customizeEmployeeInstructions: Yup.string().required(
      'Customize employee instructions is required.'
    ),
  });

  const redirectToOrganization = () => {
    successToast(
      organizationId
        ? 'Organization has been updated successfully.'
        : 'Organization has been created successfully.'
    );
    dispatch(setOrganizationsListRefetch(true));
    if (!organizationId) dispatch(setDashboardDetailsRefetch(true));
    router.push(`/organizations${tableFilter?.organizations || EMPTY_STRING}`);
  };

  const createAssignClientEngagementManager = async (
    values: any,
    createdId: any
  ) => {
    let getUserIds = _map(values?.clientEngagementManager, 'id');
    if (
      !values?.clientEngagementManager ||
      (!organizationId && _size(getUserIds) === 0)
    )
      return redirectToOrganization();
    try {
      const response: any = await addUpdateQuery(
        '/company/client-manager-assign/update',
        {
          company_id: createdId,
          user_id:
            _size(getUserIds) > 0 ? _join(getUserIds, ',') : EMPTY_STRING,
        },
        'put'
      );
      if (response?.data?.success) {
        return redirectToOrganization();
      }
      setButtonLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  const createAssignBroker = async (values: any, createdId: any) => {
    let getUserIds = _map(values?.brokerPortals, 'id');
    if (!values?.brokerPortals || (!organizationId && _size(getUserIds) === 0))
      return createAssignClientEngagementManager(values, createdId);
    try {
      const response: any = await addUpdateQuery(
        organizationId ? '/assign-broker/update' : '/assign-broker/create',
        {
          id: values?.assignBrokerId ? values?.assignBrokerId : UNDEFINED,
          company_id: createdId,
          user_id: _size(getUserIds) > 0 ? getUserIds : EMPTY_ARRAY,
        },
        organizationId ? 'put' : UNDEFINED
      );
      if (response?.data?.success) {
        return createAssignClientEngagementManager(values, createdId);
      }
      createAssignClientEngagementManager(values, createdId);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  const createSetting = async (values: any, createdId: any) => {
    const requestData = {
      wellnessprog_name: values?.wellnessProgramName,
      employee_id: values?.employeeIDShow?.value,
      is_reqd_empid: values?.employeeIdRequired?.value,
    };
    const allUndefined = _every(_values(requestData), _isUndefined);
    if (allUndefined) return createAssignBroker(values, createdId);
    try {
      const response: any = await addUpdateQuery(
        organizationId
          ? '/company/settings/update'
          : '/company/settings/create',
        {
          id: values?.settingId ? values?.settingId : UNDEFINED,
          org_id: createdId,
          ...requestData,
        },
        organizationId ? 'put' : UNDEFINED
      );
      if (response?.data?.success) {
        return createAssignBroker(values, createdId);
      }
      createAssignBroker(values, createdId);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  const createMeta = async (values: any, createdId: any) => {
    const requestData = {
      website: values?.website,
      information: values?.additionalBillingDetails,
      custom_text: values?.customizeEmployeeInstructions,
    };
    const allUndefined = _every(_values(requestData), _isUndefined);
    if (allUndefined) return createSetting(values, createdId);
    try {
      const response: any = await addUpdateQuery(
        organizationId ? '/company/meta/update' : '/company/meta/create',
        {
          id: values?.metaId ? values?.metaId : UNDEFINED,
          org_id: createdId,
          ...requestData,
        },
        organizationId ? 'put' : UNDEFINED
      );
      if (response?.data?.success) {
        return createSetting(values, createdId);
      }
      createSetting(values, createdId);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  const createContract = async (values: any, createdId: any) => {
    const requestData = {
      billing_email: values?.billingEmailAddress,
      billing_frequency: checkKeyExitOrNot(
        'billingFrequency',
        values,
        'select'
      ),
      broker: checkKeyExitOrNot('broker', values, 'select', 'name'),
      billing_name: values?.brokerageFirmName,
      contract_start_date: checkKeyExitOrNot(
        'contractStartDate',
        values,
        'date'
      ),
      contract_end_date: checkKeyExitOrNot('contractEndDate', values, 'date'),
      package: checkKeyExitOrNot('package', values, 'select'),
      billing_start_date: checkKeyExitOrNot('billingStartDate', values, 'date'),
      billing_end_date: checkKeyExitOrNot('billingEndDate', values, 'date'),
      date_of_expense_submission: checkKeyExitOrNot(
        'dateOfExpenseSubmission',
        values,
        'date'
      ),
      expense_description_amount: values?.expenseDescriptionAmount,
    };
    const allUndefined = _every(_values(requestData), _isUndefined);
    if (allUndefined) return createMeta(values, createdId);
    try {
      const response: any = await addUpdateQuery(
        organizationId
          ? '/company/contract/update'
          : '/company/contract/create',
        {
          id: values?.contactId ? values?.contactId : UNDEFINED,
          org_id: createdId,
          ...requestData,
        },
        organizationId ? 'put' : UNDEFINED
      );
      if (response?.data?.success) {
        return createMeta(values, createdId);
      }
      createMeta(values, createdId);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: organizationId ? true : false,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
      setButtonLoading(true);
      let data: any = new FormData();
      if (updatedFields?.organizationType)
        data.append('companytype_id', updatedFields?.organizationType?.id);
      if (updatedFields?.organizationName)
        data.append('company_name', updatedFields?.organizationName);
      if (updatedFields?.companyLightLogo?.file)
        data.append('company_logo', updatedFields?.companyLightLogo?.file);
      if (updatedFields?.companyDarkLogo?.file) {
        data.append('company_logo_dark', updatedFields?.companyDarkLogo?.file);
      } else {
        if (updatedFields?.hasOwnProperty('companyDarkLogo'))
          data.append('company_logo_dark', EMPTY_STRING);
      }
      if (updatedFields?.phoneNumber)
        data.append('phone', updatedFields?.phoneNumber);
      if (updatedFields?.streetAddress)
        data.append('street_address', updatedFields?.streetAddress);
      if (updatedFields?.country)
        data.append('country', updatedFields?.country?.id);
      if (updatedFields?.stateCode)
        data.append('state', updatedFields?.stateCode);
      if (updatedFields?.city) data.append('city', updatedFields?.city);
      if (updatedFields?.zipPostalCode)
        data.append('zip', updatedFields?.zipPostalCode);
      if (updatedFields?.hasOwnProperty('testingOrg'))
        data.append('is_testing', values?.testingOrg ? 1 : 0);
      const formDataObject = Object.fromEntries(data.entries());
      if (_isEmpty(formDataObject))
        return createContract(updatedFields, organizationId);
      if (organizationId) data.append('id', organizationId);
      data.append('status', status ? 1 : 0);
      try {
        const response: any = await addUpdateQuery(
          organizationId ? '/organization/update' : '/organization/create',
          data,
          organizationId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          return createContract(
            updatedFields,
            response?.data?.data?.org_id || organizationId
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

  return (
    <Box>
      <Meta
        title={organizationId ? 'Edit Organization' : 'Add Organization'}
        description=''
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {organizationId ? 'Edit' : 'Add'} Organization
            </Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            {organizationId && (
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
              <SingleButton
                title='Testing Organization'
                checked={formik?.values?.testingOrg}
                onClick={() =>
                  formik.setFieldValue(
                    'testingOrg',
                    !formik?.values?.testingOrg
                  )
                }
              />
            </Box>
            <Box>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text={organizationId ? 'Update' : 'Create'}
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
                    `/organizations${
                      tableFilter?.organizations || EMPTY_STRING
                    }`
                  )
                }
                width={85}
              />
            </Box>
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <SelectBox
            list={organizationTypesList}
            formik={formik}
            name='organizationType'
            label='Organization Type'
            placeHolder='-Select Organization Type-'
            onDropdownOpen={() =>
              dispatch(setOrganizationTypesList(getListQuery))
            }
            optionKey='company_type'
            loading={isLoading === 'organizationsTypes'}
            disabled={organizationId}
            marginBottom={15}
            required
          />
          <Input
            formik={formik}
            type='text'
            name='organizationName'
            label='Organization Name'
            marginBottom={15}
            required
          />
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <File
                formik={formik}
                name='companyLightLogo'
                label='Company Logo (For Light Theme)'
                acceptFile={SUPPORTED_IMAGE_EXTENSIONS}
                message='(Type : JPG, PNG, or JPEG only)'
                marginBottom={15}
                required
              />
              <UploadedFileView
                show={
                  formik?.values?.companyLightLogo?.fileView ||
                  formik?.values?.companyLightLogo?.uploadedFileView
                }
                src={
                  formik?.values?.companyLightLogo?.fileView ||
                  formik?.values?.companyLightLogo?.uploadedFileView
                }
                alt='Company Logo (For Light Theme)'
                loading={companyLightLogoLoading}
                setLoading={setCompanyLightLogoLoading}
                onClick={() => formik.setFieldValue('companyLightLogo', NULL)}
                marginBottom={15}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <File
                formik={formik}
                name='companyDarkLogo'
                label='Company Logo (For Dark Theme)'
                acceptFile={SUPPORTED_IMAGE_EXTENSIONS}
                message='(Type : JPG, PNG, or JPEG only)'
                marginBottom={15}
              />
              <UploadedFileView
                show={
                  formik?.values?.companyDarkLogo?.fileView ||
                  formik?.values?.companyDarkLogo?.uploadedFileView
                }
                src={
                  formik?.values?.companyDarkLogo?.fileView ||
                  formik?.values?.companyDarkLogo?.uploadedFileView
                }
                alt='Company Logo (For Dark Theme)'
                loading={companyDarkLogoLoading}
                setLoading={setCompanyDarkLogoLoading}
                onClick={() => formik.setFieldValue('companyDarkLogo', NULL)}
                marginBottom={15}
              />
            </Grid>
          </Grid>
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <PhoneNumber
                formik={formik}
                phoneNumberLabel='Phone Number'
                countryCodeFieldName='countryCode'
                phoneNumberFieldName='phoneNumber'
                marginBottom={2}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <Input
                formik={formik}
                type='text'
                name='website'
                label='Website'
                onBlur={() =>
                  formik.setFieldValue(
                    'website',
                    addHttpURL(formik?.values?.website)
                  )
                }
                marginBottom={15}
              />
            </Grid>
          </Grid>
          <Input
            formik={formik}
            type='textarea'
            name='streetAddress'
            label='Street Address'
            maxRows={5}
            height={150}
            marginBottom={15}
            multiline
            required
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
          <Input
            formik={formik}
            type='text'
            name='wellnessProgramName'
            label='Wellness Program Name'
            marginBottom={15}
          />
          <RadioGroupButtons
            label='Employee ID'
            list={organizationCheckList?.employeeIDShow}
            checked={formik?.values?.employeeIDShow}
            onClick={(value: any) =>
              formik.setFieldValue('employeeIDShow', value)
            }
            marginBottom={2}
          />
          <RadioGroupButtons
            label='Employee ID'
            list={organizationCheckList?.employeeIdRequired}
            checked={formik?.values?.employeeIdRequired}
            onClick={(value: any) =>
              formik.setFieldValue('employeeIdRequired', value)
            }
            marginBottom={2}
          />
          <TextFormatter
            formik={formik}
            name='customizeEmployeeInstructions'
            label='Customize Employee Instructions'
            marginBottom={2}
            required
          />
          <SelectBox
            list={brokersList}
            formik={formik}
            name='broker'
            label='Broker'
            placeHolder='-Select Broker-'
            onDropdownOpen={getBrokers}
            optionKey='name'
            marginBottom={15}
            loading={brokerPortalsListLoading === 'brokers'}
          />
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <SelectBox
                list={brokerPortalsList}
                formik={formik}
                name='brokerPortals'
                label='Broker Portals'
                placeHolder='-Select Broker Portals-'
                onDropdownOpen={getBrokersPortals}
                optionKey='full_name'
                marginBottom={15}
                loading={brokerPortalsListLoading === 'broker-portals'}
                multiple
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <Input
                formik={formik}
                type='text'
                name='brokerageFirmName'
                label='Brokerage Firm Name'
                marginBottom={15}
              />
            </Grid>
          </Grid>
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <DatePicker
                formik={formik}
                name='contractStartDate'
                maxDate={setDatePickerFormat(formik?.values?.contractEndDate)}
                label='Contract Start Date'
                marginBottom={15}
                disablePast
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <DatePicker
                formik={formik}
                name='contractEndDate'
                label='Contract End Date'
                minDate={setDatePickerFormat(formik?.values?.contractStartDate)}
                marginBottom={15}
                disablePast
              />
            </Grid>
          </Grid>
          <Input
            formik={formik}
            type='textarea'
            name='additionalBillingDetails'
            label='Additional Billing Details'
            maxRows={5}
            height={150}
            marginBottom={15}
            multiline
          />
          <Input
            formik={formik}
            type='textarea'
            name='billingEmailAddress'
            label='Billing Email Addresses'
            maxRows={5}
            height={150}
            marginBottom={15}
            multiline
          />
          <SelectBox
            list={billingFrequencyList}
            formik={formik}
            name='billingFrequency'
            label='Billing Frequency'
            placeHolder='-Select Billing Frequency-'
            marginBottom={15}
          />
          <SelectBox
            list={clientEngagementManagerUsersList}
            formik={formik}
            name='clientEngagementManager'
            label='Engagement Manager Name & Email (Note: This will be used to send contract reminders.)'
            placeHolder='-Select Client Engagement Manager-'
            onDropdownOpen={() => getClientEngagementManagerUsersList()}
            optionKey='full_name'
            loading={usersListLoading}
            marginBottom={15}
            multiple
          />
          <SelectBox
            list={packageList}
            formik={formik}
            name='package'
            label='Package'
            marginBottom={15}
          />
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <DatePicker
                formik={formik}
                name='billingStartDate'
                maxDate={setDatePickerFormat(formik?.values?.billingEndDate)}
                label='Billing Start Date'
                marginBottom={15}
                disablePast
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <DatePicker
                formik={formik}
                name='billingEndDate'
                label='Billing End Date'
                minDate={setDatePickerFormat(formik?.values?.billingStartDate)}
                marginBottom={15}
                disablePast
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <DatePicker
                formik={formik}
                name='dateOfExpenseSubmission'
                label='Date Of Expense Submission'
                marginBottom={15}
                disablePast
              />
            </Grid>
          </Grid>
          <Input
            formik={formik}
            type='textarea'
            name='expenseDescriptionAmount'
            label='Expense Description and Amount'
            maxRows={5}
            height={150}
            multiline
          />
        </Box>
        {organizationId && (
          <Box>
            <Typography color='var(--color-common-text)' marginTop={2}>
              Creation Date : {formik?.values?.lastCreatedDate}
            </Typography>
            <Typography color='var(--color-common-text)' marginTop={1.25}>
              Last Updated Date : {formik?.values?.lastUpdatedDate}
            </Typography>
          </Box>
        )}
      </Form>
    </Box>
  );
};

export default withRole(AddOrganization, modulesAccess?.organizations?.add);
