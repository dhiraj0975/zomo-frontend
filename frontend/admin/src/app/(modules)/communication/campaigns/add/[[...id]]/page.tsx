'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect, useRef } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _debounce from 'lodash/debounce';

// Common Components
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import Button from '@/components/Button';
import DropZone from '@/components/DropZone';
import FocusError from '@/components/FocusError';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  EMPTY_ARRAY,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { communicationCheckList } from '@common/mocks/communication';
import { communicationCampaignsAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationsList } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';

const campaignEligibilityList = [
  { id: 7, name: 'User' },
  { id: 3, name: 'Eligible User' },
  { id: 4, name: 'Not Eligible User' },
];

const AddCampaign = () => {
  const params = useParams<{ id: string[] }>();
  const campaignId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { getListQuery, addUpdateQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { isLoading, organizationsList, tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  useBreadcrumb(
    'Communication',
    communicationCampaignsAdd(campaignId ? 'Edit Campaign' : 'Add Campaign')
  );
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [organizationsSelectLoading, setOrganizationsSelectLoading] = useState<
    string | boolean
  >(false);
  const [locationsList, setLocationsList] = useState(EMPTY_ARRAY);
  const [departmentsList, setDepartmentsList] = useState(EMPTY_ARRAY);
  const [healthPlansList, setHealthPlansList] = useState(EMPTY_ARRAY);
  const [status, setStatus] = useState(true);
  const [initialValues] = useState({
    campaignName: EMPTY_STRING,
    sourceWith: communicationCheckList?.sourceWith[0],
    campaignRecipientsFile: NULL,
    organization: NULL,
    departments: EMPTY_ARRAY,
    locations: EMPTY_ARRAY,
    onHealthPlan: communicationCheckList?.onHealthPlan[0],
    healthPlans: EMPTY_ARRAY,
    gender: communicationCheckList?.gender[0],
    terminatedUsers: communicationCheckList?.terminatedUsers[0],
    eligibility: campaignEligibilityList[0],
  });

  const resetMultipleSelectBoxValues = () => {
    setDepartmentsList(EMPTY_ARRAY);
    setLocationsList(EMPTY_ARRAY);
    formik.setFieldValue('departments', EMPTY_ARRAY);
    formik.setFieldValue('locations', EMPTY_ARRAY);
    formik.setFieldValue('healthPlans', EMPTY_ARRAY);
  };

  const delayedQuery = useRef(
    _debounce(async (org: any) => {
      if (!org) {
        return resetMultipleSelectBoxValues();
      }
      resetMultipleSelectBoxValues();
      await getDepartmentsList(org);
      await getLocationsList(org);
      await getHealthPlansList(org);
    }, 1000)
  ).current;

  const getDepartmentsList = async (org: any) => {
    setOrganizationsSelectLoading('departments');
    try {
      const response: any = await getListQuery('/department/list', {
        company_id: `${org?.id}`,
      });
      if (response?.data?.success) {
        setDepartmentsList(response?.data?.data);
        return setOrganizationsSelectLoading(false);
      }
      setOrganizationsSelectLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setOrganizationsSelectLoading(false);
      return serverErrorToast(error);
    }
  };

  const getLocationsList = async (org: any) => {
    setOrganizationsSelectLoading('locations');
    try {
      const response: any = await getListQuery('/location/list', {
        company_id: `${org?.id}`,
      });
      if (response?.data?.success) {
        setLocationsList(response?.data?.data);
        return setOrganizationsSelectLoading(false);
      }
      setOrganizationsSelectLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setOrganizationsSelectLoading(false);
      return serverErrorToast(error);
    }
  };

  const getHealthPlansList = async (org: any) => {
    setOrganizationsSelectLoading(true);
    try {
      const response: any = await getListQuery('/incentive/campaign/list', {
        company_id: `${org?.id}`,
      });
      if (response?.data?.success) {
        setHealthPlansList(response?.data?.data);
        return setOrganizationsSelectLoading(false);
      }
      setOrganizationsSelectLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setOrganizationsSelectLoading(false);
      return serverErrorToast(error);
    }
  };

  const validationSchema = Yup.object().shape({
    campaignName: Yup.string().trim().required('Campaign name is required.'),
    campaignRecipientsFile: Yup.object().when(
      'sourceWith',
      (condition, schema) =>
        condition[0]?.value === 0
          ? schema.required('Campaign recipients file is required.')
          : schema.notRequired()
    ),
    organization: Yup.object().when('sourceWith', (condition, schema) =>
      condition[0]?.value === 1
        ? schema.required('Organization is required.')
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
          campaignId
            ? '/communication/email-configs/update'
            : '/communication/email-configs/create',
          {},
          campaignId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            campaignId
              ? 'Campaign has been updated successfully.'
              : 'Campaign has been created successfully.'
          );
          return router.push(
            `/communication/campaigns${tableFilter?.campaigns || EMPTY_STRING}`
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

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta
        title={campaignId ? 'Edit Campaign' : 'Add Campaign'}
        description=''
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {campaignId ? 'Edit' : 'Add'} Campaign
            </Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Sample File'
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              width={110}
            />
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text={campaignId ? 'Update' : 'Create'}
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              loading={buttonLoading}
              width={85}
            />
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Cancel'
              backgroundColor='var(--color-button-background-secondary)'
              textColor='var(--color-button-text-secondary)'
              borderColor='var(--color-button-background-secondary)'
              onClick={() =>
                router.push(
                  `/communication/campaigns${
                    tableFilter?.campaigns || EMPTY_STRING
                  }`
                )
              }
              width={85}
            />
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <Input
            formik={formik}
            type='text'
            name='campaignName'
            label='Campaign Name'
            marginBottom={15}
            required
          />
          {!campaignId && (
            <Box>
              <RadioGroupButtons
                list={communicationCheckList?.sourceWith}
                checked={formik?.values?.sourceWith}
                onClick={(value: any) =>
                  formik.setFieldValue('sourceWith', value)
                }
                marginBottom={2}
              />
              {formik?.values?.sourceWith?.value === 0 ? (
                <DropZone
                  label='Campaign Recipients File'
                  uploadedFile={formik?.values?.campaignRecipientsFile}
                  uploadFile={(file: any) =>
                    formik.setFieldValue('campaignRecipientsFile', file)
                  }
                  acceptFile={{
                    'text/csv': ['.csv'],
                    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':
                      ['.xlsx'],
                    'application/vnd.ms-excel': ['.xls'],
                  }}
                  message='.CSV, .XLSX and .XLS file'
                  required
                />
              ) : (
                <Box>
                  <SelectBox
                    list={organizationsList}
                    formik={formik}
                    name='organization'
                    label='Organization'
                    placeHolder='-Select Organization-'
                    onDropdownOpen={() =>
                      dispatch(setOrganizationsList(getListQuery))
                    }
                    optionKey='company_name'
                    onChange={(value: any) => delayedQuery(value)}
                    loading={isLoading === 'organizations'}
                    marginBottom={15}
                    required
                  />
                  <SelectBox
                    list={departmentsList}
                    formik={formik}
                    name='departments'
                    label='Departments'
                    placeHolder='-Select Departments-'
                    optionKey='dept_name'
                    loading={organizationsSelectLoading === 'departments'}
                    marginBottom={15}
                    multiple
                  />
                  <SelectBox
                    list={locationsList}
                    formik={formik}
                    name='locations'
                    label='Locations'
                    placeHolder='-Select Locations-'
                    optionKey='location_name'
                    loading={organizationsSelectLoading === 'locations'}
                    marginBottom={15}
                    multiple
                  />
                  <RadioGroupButtons
                    label='On Health Plan'
                    list={communicationCheckList?.onHealthPlan}
                    checked={formik?.values?.onHealthPlan}
                    onClick={(value: any) =>
                      formik.setFieldValue('onHealthPlan', value)
                    }
                    marginBottom={2}
                  />
                  {formik?.values?.onHealthPlan?.value === 1 && (
                    <SelectBox
                      list={healthPlansList}
                      formik={formik}
                      name='healthPlans'
                      label='Health Plans'
                      placeHolder='-Select Health Plans-'
                      optionKey='location_name'
                      loading={organizationsSelectLoading === 'healthPlans'}
                      marginBottom={15}
                      multiple
                    />
                  )}
                  <RadioGroupButtons
                    label='Gender'
                    list={communicationCheckList?.gender}
                    checked={formik?.values?.gender}
                    onClick={(value: any) =>
                      formik.setFieldValue('gender', value)
                    }
                    marginBottom={2}
                  />
                  <RadioGroupButtons
                    label='Terminated Users'
                    list={communicationCheckList?.terminatedUsers}
                    checked={formik?.values?.terminatedUsers}
                    onClick={(value: any) =>
                      formik.setFieldValue('terminatedUsers', value)
                    }
                    marginBottom={2}
                  />
                  <SelectBox
                    list={campaignEligibilityList}
                    formik={formik}
                    name='eligibility'
                    label='Eligibility'
                    placeHolder='-Select Eligibility-'
                    optionKey='name'
                    disableClearable
                  />
                </Box>
              )}
            </Box>
          )}
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AddCampaign,
  modulesAccess?.communication?.campaigns?.add
);
