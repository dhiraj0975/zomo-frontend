'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useSearchParams, useParams } from 'next/navigation';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import moment from 'moment';
import _includes from 'lodash/includes';
import _isEmpty from 'lodash/isEmpty';
import _map from 'lodash/map';
import _find from 'lodash/find';
import _every from 'lodash/every';
import _isUndefined from 'lodash/isUndefined';
import _values from 'lodash/values';
import _size from 'lodash/size';
import _join from 'lodash/join';
import _forEach from 'lodash/forEach';

// Common Components
import Button from '@/components/Button';
import Tabs from '@/components/Tabs';
import LoadingScreen from '@/components/Loader';
import { organizationInfoTab } from '@/utils/breadcrumbList';
import FocusError from '@/components/FocusError';
import { Form, StatusSectionStyled } from '@/styles/common';
import Organization from './organization';
import Billing from './billing';
import Support from './support';
import CEMInfo from './cemInfo';
import Design from './design';
import FormsDataTeam from './formsDataTeam';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import Meta from '@/utils/meta';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  DEFAULT_COUNTY_CODE,
  NO_CHANGES_FOUND,
  EMPTY_STRING,
  EMPTY_ARRAY,
  EMPTY_FIELD,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { ORGANIZATION_INFO_TYPE } from '@common/constants/organization';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { getUpdatedFields } from '@common/helpers/defaults';
import { countryList } from '@common/mocks/defaults';
import {
  setDatePickerFormat,
  passDateFormatInRequest,
  checkKeyExitOrNot,
} from '@common/helpers/date';
import { packageList, billingFrequencyList } from '@common/mocks/organizations';

// Redux
import { useSelector, RootState } from '@/redux/store';

// API
import { useApiQueries } from '@/api';

const OrganizationInfo = () => {
  const params = useParams<{
    organizationId: string;
  }>();
  const organizationId = params?.organizationId
    ? parseInt(params?.organizationId)
    : NULL;

  const { getOneQuery, addUpdateQuery } = useApiQueries();

  useBreadcrumb('Organization Info', organizationInfoTab);

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const searchParams = useSearchParams();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const tab: any = searchParams.get('tab');
  const currentTab = tab === NULL ? 0 : parseInt(tab);

  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(currentTab);
  const [tabDetails, setTabDetails] = useState<any>(EMPTY_ARRAY);
  const [zipPostalCodeVerify, setZipPostalCodeVerify] = useState(false);
  const [initialValues, setInitialValues] = useState<any>({
    orgId: NULL,
    contactId: NULL,
    metaId: NULL,
    settingId: NULL,
    assignBrokerId: NULL,
    supportId: NULL,
    cemInfoId: NULL,

    // Organization
    status: false,
    testingOrg: false,
    organizationType: NULL,
    organizationName: EMPTY_STRING,
    organizationIndustry: NULL,
    countryCode: DEFAULT_COUNTY_CODE,
    phoneNumber: EMPTY_STRING,
    organizationStreetAddress: EMPTY_STRING,
    country: countryList[0],
    state: EMPTY_STRING,
    stateCode: EMPTY_STRING,
    city: EMPTY_STRING,
    zipPostalCode: EMPTY_STRING,
    organizationWebsite: EMPTY_STRING,
    wellnessProgramName: EMPTY_STRING,
    broker: NULL,
    brokerPortals: EMPTY_ARRAY,
    brokerageFirmName: EMPTY_STRING,
    clientEngagementManager: EMPTY_ARRAY,
    CSA: EMPTY_ARRAY,
    BAA: NULL,
    contractStartDate: NULL,
    contractEndDate: NULL,
    additionalAgreement: EMPTY_ARRAY,

    // Billing
    billingStartDate: NULL,
    billingEndDate: NULL,
    package: NULL,
    billingFrequency: NULL,
    billingNotes: EMPTY_STRING,
    billingEmailAddresses: EMPTY_STRING,
    billingCCEmailAddresses: EMPTY_STRING,
    additionalExpensesDescriptionDetails: EMPTY_STRING,
    additionalExpensesDescriptionDate: NULL,

    // Support
    programEligibility: EMPTY_STRING,
    supportTeamAuthorizedCreateUserAccounts: EMPTY_STRING,
    hrTeamDepartmentName: EMPTY_STRING,
    hrTeamDepartmentEmail: EMPTY_STRING,
    redirectToHrTeamConditions: EMPTY_STRING,
    spouseParticipationRequiredForIncentive: EMPTY_STRING,
    programDeadlineDate: EMPTY_STRING,
    silentDeadlineDate: EMPTY_STRING,
    acceptedPhysicianForms: EMPTY_STRING,
    supportTeamAuthorizedAwardPoints: EMPTY_STRING,
    other: EMPTY_STRING,

    // CEM Info
    clientNames: EMPTY_STRING,
    clientEmails: EMPTY_STRING,
    brokerNames: EMPTY_STRING,
    brokerEmails: EMPTY_STRING,
    briefProgramDescription: EMPTY_STRING,
    incentive: EMPTY_STRING,
    programDeadline: EMPTY_STRING,
    spouses: EMPTY_STRING,
    languages: EMPTY_ARRAY,
    communications: EMPTY_STRING,
    censusNotes: EMPTY_STRING,
    wellnessMeetingTimeFrequency: EMPTY_STRING,
    medicalCarrierTpa: EMPTY_STRING,
    fundingLevel: EMPTY_STRING,
    wellnessFunds: EMPTY_STRING,
    otherEmployeeBenefitDetails: EMPTY_STRING,
    fileFeedNotes: EMPTY_STRING,
    additionalWellnessVendorNotes: EMPTY_STRING,
    wellnessCommittee: EMPTY_STRING,
    otherNotes: EMPTY_STRING,
    oooFromDate: NULL,
    oooToDate: NULL,
    oooCoverage: EMPTY_STRING,
    autoEmailForOoo: EMPTY_STRING,

    // Design
    organizationLogo: NULL,
    organizationDarkThemeLogo: NULL,
    organizationBrandingGuidelinesFile: NULL,
    organizationBrandingGuidelines: EMPTY_STRING,
    notesForDesignTeam: EMPTY_STRING,

    // Forms Data Team
    notesForFormsDataTeam: EMPTY_STRING,
  });

  const setClientEngagementManagerDetails = (data: any) => {
    return _map(data, ({ email, full_name, id }) => ({
      full_name: `${full_name} (${email})`,
      name: full_name,
      id,
    }));
  };

  const getOrganizationDetails = async () => {
    if (_includes(tabDetails, 0)) return; // If already fetched, skip fetching again
    try {
      const response: any = await getOneQuery('/v1/organization/get-one', {
        id: organizationId,
        tab: 1,
      });
      if (response?.data?.success) {
        const newInitialValues = {
          ...initialValues,
          status: response?.data?.data?.status ? true : false,
          testingOrg: response?.data?.data?.is_testing ? true : false,
          organizationType: response?.data?.data?.company_type || NULL,
          organizationName: response?.data?.data?.company_name || EMPTY_STRING,
          organizationIndustry:
            response?.data?.data?.company_contract?.industry || NULL,
          countryCode: DEFAULT_COUNTY_CODE,
          phoneNumber: response?.data?.data?.phone || EMPTY_STRING,
          organizationStreetAddress:
            response?.data?.data?.street_address || EMPTY_STRING,
          country:
            _find(countryList, { name: response?.data?.data?.country }) ||
            countryList[0],
          state: response?.data?.data?.state || EMPTY_STRING,
          stateCode: response?.data?.data?.statecode || EMPTY_STRING,
          city: response?.data?.data?.city || EMPTY_STRING,
          zipPostalCode: response?.data?.data?.zip || EMPTY_STRING,
          organizationWebsite:
            response?.data?.data?.company_meta?.website || EMPTY_STRING,
          wellnessProgramName:
            response?.data?.data?.company_settings?.wellnessprog_name ||
            EMPTY_STRING,
          broker: response?.data?.data?.company_contract?.broker || NULL,
          brokerageFirmName:
            response?.data?.data?.company_contract?.billing_name ||
            EMPTY_STRING,
          clientEngagementManager: setClientEngagementManagerDetails(
            response?.data?.data?.client_engagement_manager
          ),
          brokerPortals: response?.data?.data?.broker,
          CSA: _map(
            response?.data?.data?.company_contract?.csa,
            (item: any) => {
              return {
                file: NULL,
                uploadedFileView: item,
              };
            }
          ),
          BAA: response?.data?.data?.company_contract?.baa
            ? {
                file: NULL,
                uploadedFileView: response?.data?.data?.company_contract?.baa,
              }
            : NULL,
          additionalAgreement: _map(
            response?.data?.data?.company_contract?.additional_agreement,
            (item: any) => {
              return {
                file: NULL,
                uploadedFileView: item,
              };
            }
          ),
          contractStartDate: setDatePickerFormat(
            response?.data?.data?.company_contract?.contract_start_date
          ),
          contractEndDate: setDatePickerFormat(
            response?.data?.data?.company_contract?.contract_end_date
          ),
          contactId: response?.data?.data?.company_contract?.id,
          settingId: response?.data?.data?.company_settings?.id,
          metaId: response?.data?.data?.company_meta?.id,
        };
        setZipPostalCodeVerify(response?.data?.data?.zip ? true : false);
        setInitialValues(newInitialValues);
        setTabDetails((prev: any) => [...prev, 0]);
        return setButtonLoading(false);
      }
      setButtonLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const getBillingDetails = async () => {
    if (_includes(tabDetails, 1)) return; // If already fetched, skip fetching again
    try {
      const response: any = await getOneQuery('/v1/organization/get-one', {
        id: organizationId,
        tab: 2,
      });
      if (response?.data?.success) {
        const newInitialValues = {
          ...initialValues,
          billingStartDate: setDatePickerFormat(
            response?.data?.data?.company_contract?.billing_start_date
          ),
          billingEndDate: setDatePickerFormat(
            response?.data?.data?.company_contract?.billing_end_date
          ),
          package:
            _find(packageList, {
              id: response?.data?.data?.company_contract?.billing_frequency,
            }) || NULL,
          billingFrequency:
            _find(billingFrequencyList, {
              id: response?.data?.data?.company_contract?.billing_frequency,
            }) || NULL,
          billingNotes:
            response?.data?.data?.company_meta.information || EMPTY_STRING,
          billingEmailAddresses:
            response?.data?.data?.company_contract?.billing_email ||
            EMPTY_STRING,
          billingCCEmailAddresses:
            response?.data?.data?.company_contract?.billing_email_cc ||
            EMPTY_STRING,
          additionalExpensesDescriptionDetails:
            response?.data?.data?.company_contract
              ?.expense_description_amount || EMPTY_STRING,
          additionalExpensesDescriptionDate: setDatePickerFormat(
            response?.data?.data?.company_contract?.date_of_expense_submission
          ),
          contactId: response?.data?.data?.company_contract?.id,
          settingId: response?.data?.data?.company_settings?.id,
          metaId: response?.data?.data?.company_meta?.id,
          organizationName: response?.data?.data?.company_name || EMPTY_STRING,
          clientEngagementManager: setClientEngagementManagerDetails(
            response?.data?.data?.client_engagement_manager
          ),
          brokerageFirmName:
            response?.data?.data?.company_contract?.billing_name ||
            EMPTY_STRING,
        };
        setInitialValues(newInitialValues);
        setTabDetails((prev: any) => [...prev, 1]);
        return setButtonLoading(false);
      }
      setButtonLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const getSupportDetails = async () => {
    if (_includes(tabDetails, 2)) return; // If already fetched, skip fetching again
    setButtonLoading(true);
    try {
      const response: any = await getOneQuery('/v1/organization/get-one', {
        id: organizationId,
        tab: 3,
      });
      if (response?.data?.success) {
        const newInitialValues = {
          ...initialValues,
          supportId: response?.data?.data?.company_support?.id || NULL,
          programEligibility:
            response?.data?.data?.company_support?.program_eligibility,
          supportTeamAuthorizedCreateUserAccounts:
            response?.data?.data?.company_support
              ?.support_team_authorized_create_user_accounts,
          hrTeamDepartmentName:
            response?.data?.data?.company_support?.hr_team_department_name,
          hrTeamDepartmentEmail:
            response?.data?.data?.company_support?.hr_team_department_email,
          redirectToHrTeamConditions:
            response?.data?.data?.company_support
              ?.redirect_to_hr_team_conditions,
          spouseParticipationRequiredForIncentive:
            response?.data?.data?.company_support
              ?.spouse_participation_required_for_incentive,
          programDeadlineDate:
            response?.data?.data?.company_support?.program_deadline_date,
          silentDeadlineDate:
            response?.data?.data?.company_support?.silent_deadline_date,
          acceptedPhysicianForms:
            response?.data?.data?.company_support?.accepted_physician_forms,
          supportTeamAuthorizedAwardPoints:
            response?.data?.data?.company_support
              ?.support_team_authorized_award_points,
          other: response?.data?.data?.company_support?.other,
          contactId: response?.data?.data?.company_contract?.id,
          settingId: response?.data?.data?.company_settings?.id,
          metaId: response?.data?.data?.company_meta?.id,
          organizationName: response?.data?.data?.company_name || EMPTY_STRING,
          clientEngagementManager: setClientEngagementManagerDetails(
            response?.data?.data?.client_engagement_manager
          ),
          brokerageFirmName:
            response?.data?.data?.company_contract?.billing_name ||
            EMPTY_STRING,
        };
        setInitialValues(newInitialValues);
        setTabDetails((prev: any) => [...prev, 2]);
        return setButtonLoading(false);
      }
      setButtonLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  const getCEMInfoDetails = async () => {
    if (_includes(tabDetails, 3)) return; // If already fetched, skip fetching again
    setButtonLoading(true);
    try {
      const response: any = await getOneQuery('/v1/organization/get-one', {
        id: organizationId,
        tab: 4,
      });
      if (response?.data?.success) {
        const newInitialValues = {
          ...initialValues,
          cemInfoId: response?.data?.data?.company_info?.id || NULL,
          clientNames:
            response?.data?.data?.company_info?.client_names || EMPTY_STRING,
          clientEmails:
            response?.data?.data?.company_info?.client_emails || EMPTY_STRING,
          brokerNames:
            response?.data?.data?.company_info?.broker_names || EMPTY_STRING,
          brokerEmails:
            response?.data?.data?.company_info?.broker_emails || EMPTY_STRING,
          briefProgramDescription:
            response?.data?.data?.company_info?.program_description ||
            EMPTY_STRING,
          incentive:
            response?.data?.data?.company_info?.incentive || EMPTY_STRING,
          programDeadline:
            response?.data?.data?.company_info?.program_deadline ||
            EMPTY_STRING,
          spouses: response?.data?.data?.company_info?.spouses || EMPTY_STRING,
          languages: response?.data?.data?.language?.languages || EMPTY_ARRAY,
          communications:
            response?.data?.data?.company_info?.communications || EMPTY_STRING,
          censusNotes:
            response?.data?.data?.company_info?.census_notes || EMPTY_STRING,
          wellnessMeetingTimeFrequency:
            response?.data?.data?.company_info?.wellness_meeting ||
            EMPTY_STRING,
          medicalCarrierTpa:
            response?.data?.data?.company_info?.medical_carrier_tpa ||
            EMPTY_STRING,
          fundingLevel:
            response?.data?.data?.company_info?.funding_level || EMPTY_STRING,
          wellnessFunds:
            response?.data?.data?.company_info?.wellness_funds || EMPTY_STRING,
          otherEmployeeBenefitDetails:
            response?.data?.data?.company_info?.employee_benefits ||
            EMPTY_STRING,
          fileFeedNotes:
            response?.data?.data?.company_info?.file_notes || EMPTY_STRING,
          additionalWellnessVendorNotes:
            response?.data?.data?.company_info?.wellness_vendor_notes ||
            EMPTY_STRING,
          wellnessCommittee:
            response?.data?.data?.company_info?.wellness_committee ||
            EMPTY_STRING,
          otherNotes:
            response?.data?.data?.company_info?.other_notes || EMPTY_STRING,
          oooFromDate: setDatePickerFormat(
            response?.data?.data?.company_info?.ooo_start_date
          ),
          oooToDate: setDatePickerFormat(
            response?.data?.data?.company_info?.ooo_end_date
          ),
          oooCoverage:
            response?.data?.data?.company_info?.ooo_coverage || EMPTY_STRING,
          autoEmailForOoo:
            response?.data?.data?.company_info?.ooo_auto_email || EMPTY_STRING,
          contactId: response?.data?.data?.company_info?.company_contract?.id,
          settingId: response?.data?.data?.company_info?.company_settings?.id,
          metaId: response?.data?.data?.company_info?.company_meta?.id,
          organizationName: response?.data?.data?.company_name || EMPTY_STRING,
          clientEngagementManager: setClientEngagementManagerDetails(
            response?.data?.data?.client_engagement_manager
          ),
          brokerageFirmName:
            response?.data?.data?.company_contract?.billing_name ||
            EMPTY_STRING,
        };
        setInitialValues(newInitialValues);
        setTabDetails((prev: any) => [...prev, 3]);
        return setButtonLoading(false);
      }
      setButtonLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  const getDesignDetails = async () => {
    if (_includes(tabDetails, 4)) return; // If already fetched, skip fetching again
    setButtonLoading(true);
    try {
      const response: any = await getOneQuery('/v1/organization/get-one', {
        id: organizationId,
        tab: 5,
      });
      if (response?.data?.success) {
        const newInitialValues = {
          ...initialValues,
          organizationLogo: response?.data?.data?.company_logo
            ? {
                file: NULL,
                uploadedFileView: `${
                  response?.data?.data?.company_logo
                }?${Date.now()}`,
              }
            : NULL,
          organizationDarkThemeLogo: response?.data?.data?.company_logo_dark
            ? {
                file: NULL,
                uploadedFileView: `${
                  response?.data?.data?.company_logo_dark
                }?${Date.now()}`,
              }
            : NULL,
          organizationBrandingGuidelinesFile: response?.data?.data
            ?.company_contract?.branding_guideline_image
            ? {
                file: NULL,
                uploadedFileView: `${
                  response?.data?.data?.company_contract
                    ?.branding_guideline_image
                }?${Date.now()}`,
              }
            : NULL,
          organizationBrandingGuidelines:
            response?.data?.data?.company_contract?.branding_guideline_text ||
            EMPTY_STRING,
          notesForDesignTeam:
            response?.data?.data?.company_contract?.notes_for_design_team ||
            EMPTY_STRING,
          contactId: response?.data?.data?.company_contract?.id,
          settingId: response?.data?.data?.company_settings?.id,
          metaId: response?.data?.data?.company_meta?.id,
          organizationName: response?.data?.data?.company_name || EMPTY_STRING,
          clientEngagementManager: setClientEngagementManagerDetails(
            response?.data?.data?.client_engagement_manager
          ),
          brokerageFirmName:
            response?.data?.data?.company_contract?.billing_name ||
            EMPTY_STRING,
        };
        setInitialValues(newInitialValues);
        setTabDetails((prev: any) => [...prev, 4]);
        return setButtonLoading(false);
      }
      setButtonLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  const getFormDataTeamDetails = async () => {
    if (_includes(tabDetails, 5)) return; // If already fetched, skip fetching again
    setButtonLoading(true);
    try {
      const response: any = await getOneQuery('/v1/organization/get-one', {
        id: organizationId,
        tab: 6,
      });
      if (response?.data?.success) {
        const newInitialValues = {
          ...initialValues,
          notesForFormsDataTeam:
            response?.data?.data?.company_contract?.notes_for_data_team ||
            EMPTY_STRING,
          contactId: response?.data?.data?.company_contract?.id,
          settingId: response?.data?.data?.company_settings?.id,
          metaId: response?.data?.data?.company_meta?.id,
          organizationName: response?.data?.data?.company_name || EMPTY_STRING,
          clientEngagementManager: setClientEngagementManagerDetails(
            response?.data?.data?.client_engagement_manager
          ),
          brokerageFirmName:
            response?.data?.data?.company_contract?.billing_name ||
            EMPTY_STRING,
        };
        setInitialValues(newInitialValues);
        setTabDetails((prev: any) => [...prev, 5]);
        return setButtonLoading(false);
      }
      setButtonLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  const tabActions: Record<number, () => void> = {
    0: getOrganizationDetails,
    1: getBillingDetails,
    2: getSupportDetails,
    3: getCEMInfoDetails,
    4: getDesignDetails,
    5: getFormDataTeamDetails,
  };

  const setDefaultValueForTab = async (activeTab: number) => {
    const action = tabActions[activeTab] || getBillingDetails;
    action();
  };

  useEffect(() => {
    if (!organizationId) {
      setLoading(true);
      return errorToast('Organization id is required.');
    }
    setDefaultValueForTab(activeTab);
  }, []);

  useEffect(() => {
    if (currentTab !== activeTab) {
      setActiveTab(currentTab);
    }
  }, [currentTab]);

  const handleTabChange = (value: number) => {
    setDefaultValueForTab(value);
    setActiveTab(value);
    router.push(
      `/organizations/${organizationId}/organization-info?tab=${value}`
    );
  };

  const validationSchema = Yup.object().shape({
    // Organization
    organizationType: Yup.object().when('$condition', (condition, schema) =>
      activeTab === 0
        ? schema.required('Organization type is required.')
        : schema.notRequired()
    ),
    organizationName: Yup.string().when('$condition', (condition, schema) =>
      activeTab === 0
        ? schema.required('Organization name is required.')
        : schema.notRequired()
    ),
    // organizationIndustry: Yup.object().when('$condition', (condition, schema) =>
    //   activeTab === 0
    //     ? schema.required('Organization industry is required.')
    //     : schema.notRequired()
    // ),
    phoneNumber: Yup.string().when('$condition', (condition, schema) =>
      activeTab === 0
        ? schema.required('Phone number is required.')
        : schema.notRequired()
    ),
    organizationWebsite: Yup.string().when('$condition', (condition, schema) =>
      activeTab === 0
        ? schema.required('Organization website is required.')
        : schema.notRequired()
    ),
    organizationStreetAddress: Yup.string().when(
      '$condition',
      (condition, schema) =>
        activeTab === 0
          ? schema.required('Organization street address is required.')
          : schema.notRequired()
    ),
    zipPostalCode: Yup.string().when('$condition', (condition, schema) =>
      activeTab === 0
        ? schema.test(
            'zip-postal-code',
            'Please verify zip/postal code.',
            () => {
              return zipPostalCodeVerify;
            }
          )
        : schema.notRequired()
    ),
    brokerageFirmName: Yup.string().when('$condition', (condition, schema) =>
      activeTab === 0
        ? schema.required('Brokerage firm name is required.')
        : schema.notRequired()
    ),
    clientEngagementManager: Yup.array().when(
      '$condition',
      (condition, schema) =>
        activeTab === 0
          ? schema
              .required('Engagement manager is required.')
              .min(1, 'Please select at least one engagement manager.')
          : schema.notRequired()
    ),
    CSA: Yup.array().when('$condition', (condition, schema) =>
      activeTab === 0
        ? schema
            .required('CSA is required.')
            .min(1, 'Please select at least one CSA.')
        : schema.notRequired()
    ),
    BAA: Yup.object().when('$condition', (condition, schema) =>
      activeTab === 0
        ? schema.required('BAA is required.')
        : schema.notRequired()
    ),
    contractStartDate: Yup.date().when('$condition', (condition, schema) =>
      activeTab === 0
        ? schema.required('Contract start date is required.')
        : schema.notRequired()
    ),
    contractEndDate: Yup.date().when('$condition', (condition, schema) =>
      activeTab === 0
        ? schema.required('Contract end date is required.')
        : schema.notRequired()
    ),

    // Billing
    billingStartDate: Yup.date().when('$condition', (condition, schema) =>
      activeTab === 1
        ? schema.required('Billing start date is required.')
        : schema.notRequired()
    ),
    billingEndDate: Yup.date().when('$condition', (condition, schema) =>
      activeTab === 1
        ? schema.required('Billing end date is required.')
        : schema.notRequired()
    ),
    package: Yup.object().when('$condition', (condition, schema) =>
      activeTab === 1
        ? schema.required('Package is required.')
        : schema.notRequired()
    ),
    billingFrequency: Yup.object().when('$condition', (condition, schema) =>
      activeTab === 1
        ? schema.required('Billing frequency is required.')
        : schema.notRequired()
    ),
    billingNotes: Yup.string().when('$condition', (condition, schema) =>
      activeTab === 1
        ? schema.required('Billing notes is required.')
        : schema.notRequired()
    ),
    billingEmailAddresses: Yup.string().when(
      '$condition',
      (condition, schema) =>
        activeTab === 1
          ? schema.required('Billing email addresses is required.')
          : schema.notRequired()
    ),
  });

  const saveAssignClientEngagementManager = async (
    values: any,
    updatedFields: any,
    organizationId: any
  ) => {
    let getUserIds = _map(updatedFields?.clientEngagementManager, 'id');
    if (
      !updatedFields?.clientEngagementManager ||
      (!organizationId && _size(getUserIds) === 0)
    ) {
      successToast('Organization details has been updated successfully.');
      return setButtonLoading(false);
    }
    try {
      const response: any = await addUpdateQuery(
        '/company/client-manager-assign/update',
        {
          company_id: organizationId,
          user_id:
            _size(getUserIds) > 0 ? _join(getUserIds, ',') : EMPTY_STRING,
        },
        'put'
      );
      if (response?.data?.success) {
        setInitialValues(values);
        successToast('Organization details has been updated successfully.');
        return setButtonLoading(false);
      }
      setButtonLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  const saveAssignBroker = async (
    values: any,
    updatedFields: any,
    organizationId: any
  ) => {
    let getUserIds = _map(updatedFields?.brokerPortals, 'id');
    if (
      !updatedFields?.brokerPortals ||
      (!organizationId && _size(getUserIds) === 0)
    )
      return saveAssignClientEngagementManager(
        values,
        updatedFields,
        organizationId
      );
    try {
      const response: any = await addUpdateQuery(
        organizationId ? '/assign-broker/update' : '/assign-broker/create',
        {
          id: values?.assignBrokerId ? values?.assignBrokerId : UNDEFINED,
          company_id: organizationId,
          user_id: _size(getUserIds) > 0 ? getUserIds : EMPTY_ARRAY,
        },
        organizationId ? 'put' : UNDEFINED
      );
      if (response?.data?.success) {
        setInitialValues(values);
        return saveAssignClientEngagementManager(
          values,
          updatedFields,
          organizationId
        );
      }
      saveAssignClientEngagementManager(values, updatedFields, organizationId);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  const saveSetting = async (
    values: any,
    updatedFields: any,
    organizationId: any
  ) => {
    const requestData = {
      wellnessprog_name: updatedFields?.wellnessProgramName,
    };
    const allUndefined = _every(_values(requestData), _isUndefined);
    if (allUndefined)
      return saveAssignBroker(values, updatedFields, organizationId);
    try {
      const response: any = await addUpdateQuery(
        organizationId
          ? '/company/settings/update'
          : '/company/settings/create',
        {
          id: values?.settingId ? values?.settingId : UNDEFINED,
          org_id: organizationId,
          ...requestData,
        },
        organizationId ? 'put' : UNDEFINED
      );
      if (response?.data?.success) {
        setInitialValues(values);
        return saveAssignBroker(values, updatedFields, organizationId);
      }
      saveAssignBroker(values, updatedFields, organizationId);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  const saveMeta = async (
    values: any,
    updatedFields: any,
    organizationId: any
  ) => {
    const requestData = {
      information: updatedFields?.billingNotes,
      website: updatedFields?.organizationWebsite,
    };
    const allUndefined = _every(_values(requestData), _isUndefined);
    if (allUndefined) return saveSetting(values, updatedFields, organizationId);
    try {
      const response: any = await addUpdateQuery(
        organizationId ? '/company/meta/update' : '/company/meta/create',
        {
          id: values?.metaId ? values?.metaId : UNDEFINED,
          org_id: organizationId,
          ...requestData,
        },
        organizationId ? 'put' : UNDEFINED
      );
      if (response?.data?.success) {
        setInitialValues(values);
        return saveSetting(values, updatedFields, organizationId);
      }
      saveSetting(values, updatedFields, organizationId);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  const saveContract = async (
    values: any,
    updatedFields: any,
    organizationId: any
  ) => {
    let data: any = new FormData();
    if (updatedFields?.broker)
      data.append('broker', updatedFields?.broker?.id || EMPTY_STRING);
    if (updatedFields?.brokerageFirmName)
      data.append('billing_name', updatedFields?.brokerageFirmName);
    if (updatedFields?.contractStartDate)
      data.append(
        'contract_start_date',
        passDateFormatInRequest(updatedFields?.contractStartDate)
      );
    if (updatedFields?.contractEndDate)
      data.append(
        'contract_end_date',
        passDateFormatInRequest(updatedFields?.contractEndDate)
      );

    // Billing
    if (updatedFields?.billingStartDate)
      data.append(
        'billing_start_date',
        passDateFormatInRequest(updatedFields?.billingStartDate)
      );
    if (updatedFields?.billingEndDate)
      data.append(
        'billing_end_date',
        passDateFormatInRequest(updatedFields?.billingEndDate)
      );
    if (updatedFields?.package)
      data.append('package', updatedFields?.package?.id);
    if (updatedFields?.billingFrequency)
      data.append('billing_frequency', updatedFields?.billingFrequency?.id);
    if (updatedFields?.billingEmailAddresses)
      data.append('billing_email', updatedFields?.billingEmailAddresses);
    if (updatedFields?.billingCCEmailAddresses)
      data.append('billing_email_cc', updatedFields?.billingCCEmailAddresses);
    if (updatedFields?.additionalExpensesDescriptionDetails)
      data.append(
        'expense_description_amount',
        updatedFields?.additionalExpensesDescriptionDetails
      );
    if (updatedFields?.additionalExpensesDescriptionDate)
      data.append(
        'date_of_expense_submission',
        passDateFormatInRequest(
          updatedFields?.additionalExpensesDescriptionDate
        )
      );

    // New Fields
    if (updatedFields?.organizationIndustry)
      data.append('industry', updatedFields?.organizationIndustry?.id);
    if (updatedFields?.CSA) {
      _forEach(updatedFields.CSA, (item: any) => {
        if (item?.file) {
          data.append('csa', item.file);
        } else {
          data.append('csa', item.uploadedFileView);
        }
      });
    }
    if (updatedFields?.BAA?.file) data.append('baa', updatedFields?.BAA?.file);
    if (updatedFields?.additionalAgreement) {
      _forEach(updatedFields.additionalAgreement, (item: any) => {
        if (item?.file) {
          data.append('additional_agreement', item.file);
        } else {
          data.append('additional_agreement', item.uploadedFileView);
        }
      });
    } else {
      if (updatedFields?.hasOwnProperty('additionalAgreement'))
        data.append('additional_agreement', EMPTY_STRING);
    }
    if (updatedFields?.organizationBrandingGuidelinesFile?.file) {
      data.append(
        'branding_guideline_image',
        updatedFields?.organizationBrandingGuidelinesFile?.file
      );
    } else {
      if (updatedFields?.hasOwnProperty('organizationBrandingGuidelinesFile'))
        data.append('branding_guideline_image', EMPTY_STRING);
    }
    if (updatedFields?.organizationBrandingGuidelines)
      data.append(
        'branding_guideline_text',
        updatedFields?.organizationBrandingGuidelines
      );
    if (updatedFields?.notesForDesignTeam)
      data.append('notes_for_design_team', updatedFields?.notesForDesignTeam);
    if (updatedFields?.notesForFormsDataTeam)
      data.append('notes_for_data_team', updatedFields?.notesForFormsDataTeam);
    const formDataObject = Object.fromEntries(data.entries());
    if (_isEmpty(formDataObject))
      return saveMeta(values, updatedFields, organizationId);
    if (values?.contactId) data.append('id', values?.contactId);
    data.append('org_id', organizationId);
    try {
      const response: any = await addUpdateQuery(
        organizationId
          ? '/company/contract/update'
          : '/company/contract/create',
        data,
        organizationId ? 'put' : UNDEFINED
      );
      if (response?.data?.success) {
        setInitialValues(values);
        return saveMeta(values, updatedFields, organizationId);
      }
      saveMeta(values, updatedFields, organizationId);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  const saveOrganization = async (
    values: any,
    updatedFields: any,
    organizationId: any
  ) => {
    let data: any = new FormData();
    if (updatedFields?.hasOwnProperty('status'))
      data.append('status', updatedFields?.status ? 1 : 0);
    if (updatedFields?.hasOwnProperty('testingOrg'))
      data.append('is_testing', updatedFields?.testingOrg ? 1 : 0);
    if (updatedFields?.organizationType)
      data.append('companytype_id', updatedFields?.organizationType?.id);
    if (updatedFields?.organizationName)
      data.append('company_name', updatedFields?.organizationName);
    if (updatedFields?.organizationLogo?.file) {
      data.append('company_logo', updatedFields?.organizationLogo?.file);
    } else {
      if (updatedFields?.hasOwnProperty('organizationLogo'))
        data.append('company_logo_dark', EMPTY_STRING);
    }
    if (updatedFields?.organizationDarkThemeLogo?.file) {
      data.append(
        'company_logo_dark',
        updatedFields?.organizationDarkThemeLogo?.file
      );
    } else {
      if (updatedFields?.hasOwnProperty('organizationDarkThemeLogo'))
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
    const formDataObject = Object.fromEntries(data.entries());
    if (_isEmpty(formDataObject))
      return saveContract(values, updatedFields, organizationId);
    if (organizationId) data.append('id', organizationId);
    try {
      const response: any = await addUpdateQuery(
        organizationId ? '/organization/update' : '/organization/create',
        data,
        organizationId ? 'put' : UNDEFINED
      );
      if (response?.data?.success) {
        setInitialValues(values);
        formik.setFieldValue(
          'orgId',
          response?.data?.data?.org_id || organizationId
        );
        return saveContract(
          values,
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
  };

  const saveOrganizationDetails = async (values: any) => {
    const trackedFields = [
      'status',
      'testingOrg',
      'organizationType',
      'organizationName',
      'organizationIndustry',
      'phoneNumber',
      'organizationWebsite',
      'organizationStreetAddress',
      'country',
      'state',
      'stateCode',
      'city',
      'zipPostalCode',
      'wellnessProgramName',
      'broker',
      'brokerPortals',
      'brokerageFirmName',
      'clientEngagementManager',
      'CSA',
      'BAA',
      'contractStartDate',
      'contractEndDate',
      'additionalAgreement',
    ];
    const filteredInitialValues = Object.fromEntries(
      trackedFields.map((key) => [key, initialValues?.[key]])
    );
    const filteredCurrentValues = Object.fromEntries(
      trackedFields.map((key) => [key, values?.[key]])
    );
    const updatedFields = getUpdatedFields(
      filteredInitialValues,
      filteredCurrentValues
    );
    if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
    setButtonLoading(true);
    saveOrganization(values, updatedFields, organizationId);
  };

  const saveBillingDetails = async (values: any) => {
    const trackedFields = [
      'billingStartDate',
      'billingEndDate',
      'package',
      'billingFrequency',
      'billingNotes',
      'billingEmailAddresses',
      'billingCCEmailAddresses',
      'additionalExpensesDescriptionDetails',
      'additionalExpensesDescriptionDate',
    ];
    const filteredInitialValues = Object.fromEntries(
      trackedFields.map((key) => [key, initialValues?.[key]])
    );
    const filteredCurrentValues = Object.fromEntries(
      trackedFields.map((key) => [key, values?.[key]])
    );
    const updatedFields = getUpdatedFields(
      filteredInitialValues,
      filteredCurrentValues
    );
    if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
    setButtonLoading(true);
    saveContract(values, updatedFields, organizationId);
  };

  const saveSupportDetails = async (values: any) => {
    const trackedFields = [
      'programEligibility',
      'supportTeamAuthorizedCreateUserAccounts',
      'hrTeamDepartmentName',
      'hrTeamDepartmentEmail',
      'redirectToHrTeamConditions',
      'spouseParticipationRequiredForIncentive',
      'programDeadlineDate',
      'silentDeadlineDate',
      'acceptedPhysicianForms',
      'supportTeamAuthorizedAwardPoints',
      'other',
    ];
    const filteredInitialValues = Object.fromEntries(
      trackedFields.map((key) => [key, initialValues?.[key]])
    );
    const filteredCurrentValues = Object.fromEntries(
      trackedFields.map((key) => [key, values?.[key]])
    );
    const updatedFields = getUpdatedFields(
      filteredInitialValues,
      filteredCurrentValues
    );
    if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
    setButtonLoading(true);
    try {
      const response: any = await addUpdateQuery(
        '/company/company-support/create',
        {
          id: values?.supportId ? values?.supportId : UNDEFINED,
          org_id: organizationId,
          program_eligibility: updatedFields?.programEligibility,
          support_team_authorized_create_user_accounts:
            updatedFields?.supportTeamAuthorizedCreateUserAccounts,
          hr_team_department_name: updatedFields?.hrTeamDepartmentName,
          hr_team_department_email: updatedFields?.hrTeamDepartmentEmail,
          redirect_to_hr_team_conditions:
            updatedFields?.redirectToHrTeamConditions,
          spouse_participation_required_for_incentive:
            updatedFields?.spouseParticipationRequiredForIncentive,
          program_deadline_date: updatedFields?.programDeadlineDate,
          silent_deadline_date: updatedFields?.silentDeadlineDate,
          accepted_physician_forms: updatedFields?.acceptedPhysicianForms,
          support_team_authorized_award_points:
            updatedFields?.supportTeamAuthorizedAwardPoints,
          other: updatedFields?.other,
        }
      );
      if (response?.data?.success) {
        setInitialValues(values);
        successToast('Organization details has been updated successfully.');
        return setButtonLoading(false);
      }
      setButtonLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  const saveCEMInfoDetails = async (values: any) => {
    const trackedFields = [
      'clientNames',
      'clientEmails',
      'brokerNames',
      'brokerEmails',
      'briefProgramDescription',
      'incentive',
      'programDeadline',
      'spouses',
      'communications',
      'censusNotes',
      'wellnessMeetingTimeFrequency',
      'medicalCarrierTpa',
      'fundingLevel',
      'wellnessFunds',
      'otherEmployeeBenefitDetails',
      'fileFeedNotes',
      'additionalWellnessVendorNotes',
      'wellnessCommittee',
      'otherNotes',
      'oooFromDate',
      'oooToDate',
      'oooCoverage',
      'autoEmailForOoo',
    ];
    const filteredInitialValues = Object.fromEntries(
      trackedFields.map((key) => [key, initialValues?.[key]])
    );
    const filteredCurrentValues = Object.fromEntries(
      trackedFields.map((key) => [key, values?.[key]])
    );
    const updatedFields = getUpdatedFields(
      filteredInitialValues,
      filteredCurrentValues
    );
    if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
    setButtonLoading(true);
    try {
      const response: any = await addUpdateQuery(
        '/company/ceminfo/update',
        {
          id: values?.cemInfoId ? values?.cemInfoId : UNDEFINED,
          org_id: organizationId,
          client_names: updatedFields?.clientNames,
          client_emails: updatedFields?.clientEmails,
          broker_names: updatedFields?.brokerNames,
          broker_emails: updatedFields?.brokerEmails,
          program_description: updatedFields?.briefProgramDescription,
          incentive: updatedFields?.incentive,
          program_deadline: updatedFields?.programDeadline,
          spouses: updatedFields?.spouses,
          communications: updatedFields?.communications,
          census_notes: updatedFields?.censusNotes,
          wellness_meeting: updatedFields?.wellnessMeetingTimeFrequency,
          medical_carrier_tpa: updatedFields?.medicalCarrierTpa,
          funding_level: updatedFields?.fundingLevel,
          wellness_funds: updatedFields?.wellnessFunds,
          employee_benefits: updatedFields?.otherEmployeeBenefitDetails,
          file_notes: updatedFields?.fileFeedNotes,
          wellness_vendor_notes: updatedFields?.additionalWellnessVendorNotes,
          wellness_committee: updatedFields?.wellnessCommittee,
          other_notes: updatedFields?.otherNotes,
          ooo_start_date: checkKeyExitOrNot(
            'oooFromDate',
            updatedFields,
            'date'
          ),
          ooo_end_date: checkKeyExitOrNot('oooToDate', updatedFields, 'date'),
          ooo_coverage: updatedFields?.oooCoverage,
          ooo_auto_email: updatedFields?.autoEmailForOoo,
        },
        'put'
      );
      if (response?.data?.success) {
        setInitialValues(values);
        successToast('Organization details has been updated successfully.');
        return setButtonLoading(false);
      }
      setButtonLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  const saveDesignDetails = async (values: any) => {
    const trackedFields = [
      'organizationLogo',
      'organizationDarkThemeLogo',
      'organizationBrandingGuidelinesFile',
      'organizationBrandingGuidelines',
      'notesForDesignTeam',
    ];
    const filteredInitialValues = Object.fromEntries(
      trackedFields.map((key) => [key, initialValues?.[key]])
    );
    const filteredCurrentValues = Object.fromEntries(
      trackedFields.map((key) => [key, values?.[key]])
    );
    const updatedFields = getUpdatedFields(
      filteredInitialValues,
      filteredCurrentValues
    );
    if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
    setButtonLoading(true);
    saveOrganization(values, updatedFields, organizationId);
  };

  const saveFormsDataTeamDetails = async (values: any) => {
    const trackedFields = ['notesForFormsDataTeam'];
    const filteredInitialValues = Object.fromEntries(
      trackedFields.map((key) => [key, initialValues?.[key]])
    );
    const filteredCurrentValues = Object.fromEntries(
      trackedFields.map((key) => [key, values?.[key]])
    );
    const updatedFields = getUpdatedFields(
      filteredInitialValues,
      filteredCurrentValues
    );
    if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
    setButtonLoading(true);
    saveContract(values, updatedFields, organizationId);
  };

  const tabSubmitActions: Record<
    number,
    (values: typeof initialValues) => Promise<void>
  > = {
    0: saveOrganizationDetails,
    1: saveBillingDetails,
    2: saveSupportDetails,
    3: saveCEMInfoDetails,
    4: saveDesignDetails,
    5: saveFormsDataTeamDetails,
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      const action = tabSubmitActions[activeTab];
      if (action) await action(values);
    },
  });

  const TabPanel: any = (() => {
    switch (activeTab) {
      case 1:
        return <Billing formik={formik} />;
      case 2:
        return <Support formik={formik} />;
      case 3:
        return <CEMInfo formik={formik} />;
      case 4:
        return <Design formik={formik} />;
      case 5:
        return <FormsDataTeam formik={formik} />;
      default:
        return (
          <Organization
            formik={formik}
            organizationId={organizationId}
            zipPostalCodeVerify={zipPostalCodeVerify}
            setZipPostalCodeVerify={setZipPostalCodeVerify}
          />
        );
    }
  })();

  const setTouchedInMultiValuesFields = () => {
    setTimeout(() => {
      formik.setFieldTouched('clientEngagementManager', true);
      formik.setFieldTouched('CSA', true);
    }, 0);
  };

  const headerOrgDetails = [
    {
      title: 'Client Name :',
      name: formik?.values?.organizationName || EMPTY_FIELD,
    },
    {
      title: 'Client Engagement Manager Name :',
      name:
        _map(formik?.values?.clientEngagementManager, 'name').join(', ') ||
        EMPTY_FIELD,
    },
    {
      title: 'Brokerage Firm Name :',
      name: formik?.values?.brokerageFirmName || EMPTY_FIELD,
    },
  ];

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta
        title={`Organization ${ORGANIZATION_INFO_TYPE[activeTab]}`}
        description=''
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={3.75}>
          <Grid size={{ xs: 12, sm: 12, md: 8, lg: 8 }}>
            <Tabs
              list={ORGANIZATION_INFO_TYPE}
              activeTab={activeTab}
              handleTabChange={handleTabChange}
            />
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 4, lg: 4 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Box>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Save'
                backgroundColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                loading={buttonLoading}
                onClick={setTouchedInMultiValuesFields}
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
          <Grid container spacing={2} marginBottom={3.75}>
            {_map(headerOrgDetails, (item, index) => (
              // sm: 6, md: 4
              <Grid size={{ xs: 12 }} key={index}>
                <Stack direction='row' spacing={2}>
                  <Box minWidth={265}>
                    <Typography
                      fontSize={16}
                      fontWeight={500}
                      color='var(--color-button-background-alt)'
                    >
                      {item?.title}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography fontSize={16} fontWeight={500}>
                      {item?.name}
                    </Typography>
                  </Box>
                </Stack>
              </Grid>
            ))}
          </Grid>
          {TabPanel}
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  OrganizationInfo,
  modulesAccess?.organizations?.organizationInfo
);
