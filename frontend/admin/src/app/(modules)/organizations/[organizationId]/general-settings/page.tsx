'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useSearchParams, useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _find from 'lodash/find';
import _every from 'lodash/every';

// Common Components
import Button from '@/components/Button';
import Tabs from '@/components/Tabs';
import LoadingScreen from '@/components/Loader';
import RegistrationOption from './registrationOption';
import Spouse from './spouse';
import { Form, StatusSectionStyled } from '@/styles/common';
import HealthAssessment from './healthAssessment';
import { generalSettingsTable } from '@/utils/breadcrumbList';
import Covid19 from './covid19';
import SSO from './sso';
import Program from './program';
import HealthForm from './healthForm';
import Campaign from './campaign';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import Meta from '@/utils/meta';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import {
  ORGANIZATION_REGISTRATION_TYPE,
  ROLE_REGISTRATION_TYPE_MAP,
} from '@common/constants/organization';
import {
  setDefaultCheckList,
  getCheckListValues,
} from '@common/helpers/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { organizationCheckList } from '@common/mocks/organizations';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useSelector, RootState } from '@/redux/store';

// Hook
import useAuth from '@/contexts/useAuth';

// API
import { useApiQueries } from '@/api';

const GeneralSettings = () => {
  const params = useParams<{
    organizationId: string;
  }>();
  const organizationId = params?.organizationId
    ? parseInt(params?.organizationId)
    : NULL;

  const { userRole }: any = useAuth();
  const { getOneQuery, addUpdateQuery } = useApiQueries();

  useBreadcrumb('General Settings', generalSettingsTable);
  const router = useRouter();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');
  const successToast = useErrorToast('success');

  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const tab: any = searchParams.get('tab');
  const currentTab = tab === NULL ? 0 : parseInt(tab);

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(currentTab);
  const [initialValues] = useState({
    registration: organizationCheckList?.registrationOptionRadio[0],
    optionBelow: organizationCheckList?.registrationOptionBelowRadio[0],
    organization: organizationCheckList?.spouseRadio[0],
    baseOn: organizationCheckList?.organizationHealthAssessmentBasedOnRadio[0],
    agreementText: EMPTY_STRING,
    dynamicText: EMPTY_STRING,
    dynamicLink: EMPTY_STRING,
    registrationOption: organizationCheckList?.registrationOption,
    spouse: organizationCheckList?.spouse,
    healthAssessment: organizationCheckList?.healthAssessment,
    covid19: organizationCheckList?.covid19,
    sso: organizationCheckList?.sso,
    program: organizationCheckList?.program,
    healthForm: organizationCheckList?.healthForm,
    campaignSettings: organizationCheckList?.campaignSettings,
    campaignTabSlider: organizationCheckList?.campaignTabSlider,
    dataLimit: 1000,
  });

  const setDefaultMetaValue = async (organizationId: any) => {
    try {
      const response: any = await getOneQuery('/company/meta/get-one', {
        org_id: organizationId,
      });
      if (response?.data?.success) {
        formik.setFieldValue(
          'agreementText',
          response?.data?.data?.agreement_text || EMPTY_STRING
        );
        formik.setFieldValue(
          'dynamicText',
          response?.data?.data?.sso_dtext || EMPTY_STRING
        );
        formik.setFieldValue(
          'dynamicLink',
          response?.data?.data?.sso_dlink || EMPTY_STRING
        );
        setLoading(false);
        return;
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultSettingValue = async (organizationId: any) => {
    setLoading(true);
    try {
      const response: any = await getOneQuery('/company/settings/get-one', {
        org_id: organizationId,
      });
      if (response?.data?.success) {
        formik.setFieldValue(
          'registration',
          organizationCheckList?.registrationOptionRadio[0]
        );
        formik.setFieldValue('dataLimit', response?.data?.data?.data_limit);
        formik.setFieldValue(
          'optionBelow',
          _find(organizationCheckList?.registrationOptionBelowRadio, {
            value: response?.data?.data?.lock_username,
          })
        );
        formik.setFieldValue(
          'organization',
          _find(organizationCheckList?.spouseRadio, {
            value: response?.data?.data?.spouse_option,
          })
        );
        formik.setFieldValue(
          'baseOn',
          _find(
            organizationCheckList?.organizationHealthAssessmentBasedOnRadio,
            { value: response?.data?.data?.health_a_based_on }
          )
        );
        formik.setFieldValue(
          'registrationOption',
          setDefaultCheckList(
            formik?.values?.registrationOption,
            response?.data?.data
          )
        );
        formik.setFieldValue(
          'spouse',
          setDefaultCheckList(formik?.values?.spouse, response?.data?.data)
        );
        formik.setFieldValue(
          'healthAssessment',
          setDefaultCheckList(
            formik?.values?.healthAssessment,
            response?.data?.data
          )
        );
        formik.setFieldValue(
          'covid19',
          setDefaultCheckList(formik?.values?.covid19, response?.data?.data)
        );
        formik.setFieldValue(
          'sso',
          setDefaultCheckList(formik?.values?.sso, response?.data?.data)
        );
        formik.setFieldValue(
          'program',
          setDefaultCheckList(formik?.values?.program, response?.data?.data)
        );
        formik.setFieldValue(
          'healthForm',
          setDefaultCheckList(formik?.values?.healthForm, response?.data?.data)
        );
        return setDefaultMetaValue(organizationId);
      }
      setDefaultMetaValue(organizationId);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!organizationId) {
      setLoading(true);
      return errorToast('Organization id is required.');
    }
    setDefaultSettingValue(organizationId);
  }, []);

  useEffect(() => {
    if (currentTab !== activeTab) {
      setActiveTab(currentTab);
    }
  }, [currentTab]);

  const handleTabChange = (value: number) => {
    setActiveTab(value);
    router.push(
      `/organizations/${organizationId}/general-settings?tab=${value}`
    );
  };

  const checkSSO: any = (condition: any) => {
    let allChecked = _every(condition[0], (item: any) => item.isCheck === 1);
    return !allChecked;
  };

  const createSelectedMetaValues = (values: any, organizationId: any) => {
    let newObject: any = {
      org_id: organizationId,
      agreement_text: values?.agreementText,
    };
    if (checkSSO([values?.sso])) {
      newObject = {
        ...newObject,
        sso_dtext: values?.dynamicText,
        sso_dlink: values?.dynamicLink,
      };
    }
    return newObject;
  };

  const createMeta = async (values: any, organizationId: any) => {
    try {
      const response: any = await addUpdateQuery(
        '/company/meta/update',
        createSelectedMetaValues(values, organizationId),
        organizationId ? 'put' : UNDEFINED
      );
      if (response?.data?.success) {
        successToast(
          organizationId
            ? 'General settings has been updated successfully.'
            : 'General settings has been created successfully.'
        );
        return router.push(
          `/organizations${tableFilter?.organizations || EMPTY_STRING}`
        );
      }
      setButtonLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  const createSelectedSettingsValues = (values: any, organizationId: any) => {
    let collectAllCheckList = [
      ...values?.registrationOption,
      ...values?.spouse,
      ...values?.healthAssessment,
      ...values?.covid19,
      ...values?.sso,
      ...values?.program,
      ...values?.healthForm,
    ];
    const newObject = {
      org_id: organizationId,
      allow_username: 1,
      lock_username: values?.optionBelow?.value,
      spouse_option: values?.organization?.value,
      health_a_based_on: values?.baseOn?.value,
      data_limit: values?.dataLimit,
      ...getCheckListValues(collectAllCheckList),
    };
    return newObject;
  };

  const validationSchema = Yup.object().shape({
    dynamicText: Yup.string().when('sso', (condition, schema) =>
      checkSSO(condition)
        ? schema.required('Dynamic text is required.')
        : schema.notRequired()
    ),
    dynamicLink: Yup.string().when('sso', (condition, schema) =>
      checkSSO(condition)
        ? schema.required('Dynamic link is required.')
        : schema.notRequired()
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          '/company/settings/update',
          createSelectedSettingsValues(values, organizationId),
          organizationId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          return createMeta(values, organizationId);
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  const TabPanel: any = (() => {
    switch (activeTab) {
      case 1:
        return <Spouse formik={formik} />;
      case 2:
        return <HealthAssessment formik={formik} />;
      case 3:
        return <Covid19 formik={formik} />;
      case 4:
        return <SSO formik={formik} />;
      case 5:
        return <Program formik={formik} />;
      case 6:
        return <HealthForm formik={formik} />;
      default:
        return <RegistrationOption formik={formik} />;
    }
  })();

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta
        title={`Organization ${ORGANIZATION_REGISTRATION_TYPE[activeTab]}`}
        description=''
      />
      <Tabs
        list={ROLE_REGISTRATION_TYPE_MAP?.[userRole] ?? []}
        activeTab={activeTab}
        handleTabChange={handleTabChange}
        marginBottom={30}
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {ORGANIZATION_REGISTRATION_TYPE[activeTab]}
            </Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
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
        <Box maxWidth={{ xs: '100%', lg: '70%', xl: '70%' }}>{TabPanel}</Box>
      </Form>
    </Box>
  );
};

export default withRole(
  GeneralSettings,
  modulesAccess?.organizations?.generalSettings
);
