'use client';

// Libraries
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _size from 'lodash/size';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import _filter from 'lodash/filter';

// Common Components
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';
import SingleButton from '@/components/CheckBox/singleButton';
import DatePicker from '@/components/DatePicker';
import Button from '@/components/Button';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';
import { Form, StatusSectionStyled } from '@/styles/common';

import Meta from '@/utils/meta';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_ARRAY,
  DATE_FORMATE,
  EMPTY_STRING,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import {
  setDatePickerFormat,
  passDateFormatInRequest,
} from '@common/helpers/date';
import { hraCheckList } from '@common/mocks/hraAndEha';
import { downloadXLSXFile } from '@common/helpers/document';
import { useServerToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { cohortHraReport } from '@/utils/breadcrumbList';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setActiveOrganizationsList } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const CohortReport = () => {
  useBreadcrumb('Cohort HRA', cohortHraReport);

  const { getListQuery } = useApiQueries();
  const serverErrorToast = useServerToast();

  const dispatch = useDispatch();
  const { isLoading, activeOrganizationsList } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [buttonLoading, setButtonLoading] = useState(false);
  const [listingLoading, setListingLoading] = useState<string | boolean>(false);
  const [locationsList, setLocationsList] = useState(EMPTY_ARRAY);
  const [departmentsList, setDepartmentsList] = useState(EMPTY_ARRAY);
  const [campaignsList, setCampaignsList] = useState(EMPTY_ARRAY);
  const [activitiesList, setActivitiesList] = useState(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    organization: NULL,
    allDepartments: false,
    departments: EMPTY_ARRAY,
    allLocations: false,
    locations: EMPTY_ARRAY,
    campaign: NULL,
    activities: EMPTY_ARRAY,
    firstFromDate: NULL,
    firstToDate: NULL,
    secondFromDate: NULL,
    secondToDate: NULL,
    checkList: hraCheckList?.commonReport,
    medicalPlan: hraCheckList?.medicalPlan[0],
    gender: hraCheckList?.gender[0],
    age: hraCheckList?.age[0],
    range: EMPTY_STRING,
    terminatedUsers: hraCheckList?.terminatedUsers[1],
  });

  const resetMultipleSelectBoxValues = async () => {
    const stateSetters = [setDepartmentsList, setLocationsList];
    const formikFields = ['departments', 'locations'];

    // Reset state values
    await Promise.all(_map(stateSetters, (setter) => setter(EMPTY_ARRAY)));

    // Reset Formik field values with different logic for specific fields
    await Promise.all(
      _map(formikFields, (field) => formik.setFieldValue(field, EMPTY_ARRAY))
    );
  };

  const resetSingleSelectBoxValue = async (
    setter: React.Dispatch<any>,
    formikField: string
  ) => {
    await Promise.resolve(setter(EMPTY_ARRAY));
    await formik.setFieldValue(formikField, NULL);
  };

  const getDepartmentsList = async (organization: any) => {
    setListingLoading('departments');
    try {
      const response: any = await getListQuery(
        endpoints?.organizations?.departments?.list,
        {
          company_id: `${organization?.id}`,
          order: 'DESC',
          order_by: 'id',
          type: 'report',
          status: 1,
        }
      );
      if (response?.data?.success) {
        setDepartmentsList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getLocationsList = async (organization: any) => {
    setListingLoading('locations');
    try {
      const response: any = await getListQuery(
        endpoints?.organizations?.locations?.list,
        {
          company_id: `${organization?.id}`,
          membership_code: organization?.code,
          order: 'ASC',
          order_by: 'id',
          type: 'report',
          status: 1,
        }
      );
      if (response?.data?.success) {
        setLocationsList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getCampaignsList = async (organization: any) => {
    setListingLoading('campaigns');
    try {
      const response: any = await getListQuery(
        endpoints?.campaign?.campaignList?.list,
        {
          company_id: `${organization.id}`,
        }
      );
      if (response?.data?.success) {
        setCampaignsList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getActivitiesList = async (campaigns: any, searchValue?: string) => {
    if (!searchValue) return;
    setListingLoading('activities');
    try {
      const response: any = await getListQuery(
        endpoints?.campaign?.activity?.list,
        {
          campaign_id: `${campaigns.id}`,
          search_str: searchValue,
        }
      );
      if (response?.data?.success) {
        setActivitiesList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const validationSchema = Yup.object().shape({
    organization: Yup.object().required('Organization is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        const response: any = await getListQuery('/user/admin-login-report', {
          org_id: values?.organization?.id,
          department_id: !values?.allDepartments
            ? !_isEmpty(values?.departments)
              ? _map(values?.departments, 'id')
              : UNDEFINED
            : UNDEFINED,
          location_id: !values?.allLocations
            ? !_isEmpty(values?.locations)
              ? _map(values?.locations, 'id')
              : UNDEFINED
            : UNDEFINED,
          campaign_id: values?.campaign?.id || UNDEFINED,
          activity_id: !_isEmpty(values?.activities)
            ? _map(values?.activities, 'id')
            : UNDEFINED,
          from_date0: passDateFormatInRequest(
            values?.firstFromDate,
            DATE_FORMATE.DD_MM_YYYY
          ),
          to_date0: passDateFormatInRequest(
            values?.firstToDate,
            DATE_FORMATE.DD_MM_YYYY
          ),
          from_date1: passDateFormatInRequest(
            values?.secondFromDate,
            DATE_FORMATE.DD_MM_YYYY
          ),
          to_date1: passDateFormatInRequest(
            values?.secondToDate,
            DATE_FORMATE.DD_MM_YYYY
          ),
          on_insurance_plan: values?.medicalPlan?.value,
          gender: values?.gender?.value,
          age: values?.age?.value,
          range: values?.range,
          source: _map(_filter(values?.checkList, { isCheck: 1 }), 'key'),
          show_terminated_users: values?.terminatedUsers?.value,
          result_type: 1,
          type: 'hippa',
        });
        if (response?.data?.success === 1) {
          downloadXLSXFile(
            response?.data?.data?.excel_data,
            response?.data?.data?.sheet_name,
            response?.data?.data?.extension
          );
          return setButtonLoading(false);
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
      <Meta title='Cohort Report' description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 8, lg: 8 }}>
            <Typography variant='h2'>Cohort Report</Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 4, lg: 4 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Box>
              <Button
                type={buttonLoading ? BUTTON_TYPE.BUTTON : BUTTON_TYPE.SUBMIT}
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Download'
                backgroundColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                loading={buttonLoading}
                width={107}
              />
            </Box>
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Clear'
              backgroundColor='var(--color-button-background-secondary)'
              textColor='var(--color-button-text-secondary)'
              borderColor='var(--color-button-background-secondary)'
              onClick={() => {
                formik.resetForm();
              }}
              width={75}
            />
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <SelectBox
            list={activeOrganizationsList}
            formik={formik}
            name='organization'
            label='Organization'
            placeHolder='-Select Organization-'
            onDropdownOpen={() =>
              dispatch(setActiveOrganizationsList(getListQuery))
            }
            optionKey='company_name'
            onChange={resetMultipleSelectBoxValues}
            loading={isLoading === 'organizations'}
            marginBottom={15}
            required
          />
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <SingleButton
                title='All Departments'
                checked={formik?.values?.allDepartments}
                textColor='var(--color-common-text)'
                infoButtonContent='By default all is considered if none is selected'
                onClick={() =>
                  formik.setFieldValue(
                    'allDepartments',
                    !formik?.values?.allDepartments
                  )
                }
                marginBottom={1.5}
              />
              {!formik?.values?.allDepartments && (
                <SelectBox
                  list={departmentsList}
                  formik={formik}
                  name='departments'
                  placeHolder='-Select Departments-'
                  onDropdownOpen={() =>
                    formik?.values?.organization &&
                    getDepartmentsList(formik?.values?.organization)
                  }
                  optionKey='dept_name'
                  loading={listingLoading === 'departments'}
                  marginBottom={15}
                  disabled={formik?.values?.allDepartments}
                  multiple
                />
              )}
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <Box>
                <SingleButton
                  title='All Locations'
                  checked={formik?.values?.allLocations}
                  textColor='var(--color-common-text)'
                  infoButtonContent='By default all is considered if none is selected'
                  onClick={() =>
                    formik.setFieldValue(
                      'allLocations',
                      !formik?.values?.allLocations
                    )
                  }
                  marginBottom={1.5}
                />
                {!formik?.values?.allLocations && (
                  <SelectBox
                    list={locationsList}
                    formik={formik}
                    name='locations'
                    placeHolder='-Select Locations-'
                    onDropdownOpen={() =>
                      formik?.values?.organization &&
                      getLocationsList(formik?.values?.organization)
                    }
                    optionKey='location_name'
                    loading={listingLoading === 'locations'}
                    marginBottom={15}
                    disabled={formik?.values?.allLocations}
                    multiple
                  />
                )}
              </Box>
            </Grid>
          </Grid>
          <SelectBox
            list={campaignsList}
            formik={formik}
            name='campaign'
            placeHolder='-Select Campaign-'
            label='Campaign'
            optionKey='campaign_name'
            onDropdownOpen={() =>
              formik?.values?.organization &&
              getCampaignsList(formik?.values?.organization)
            }
            onChange={() =>
              resetSingleSelectBoxValue(setActivitiesList, 'activities')
            }
            loading={listingLoading === 'campaigns'}
            marginBottom={15}
          />
          <SelectBox
            list={activitiesList}
            formik={formik}
            name='activities'
            placeHolder='Search for a activities...'
            label='Activities'
            optionKey='activity_name'
            relatedFields={['campaign']}
            inputOnChange={(value: string, relatedFields: any) =>
              relatedFields?.campaign &&
              getActivitiesList(relatedFields?.campaign, value)
            }
            loading={listingLoading === 'activities'}
            marginBottom={15}
            reFetchSearchList
            multiple
          />
          <Typography marginBottom={1.25}>Date Range First</Typography>
          <Grid container spacing={{ xs: 0, sm: 2.5, md: 2.5 }}>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <DatePicker
                formik={formik}
                name='firstFromDate'
                label='From'
                maxDate={setDatePickerFormat(formik?.values?.firstToDate)}
                marginBottom={15}
                disableFuture
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <DatePicker
                formik={formik}
                name='firstToDate'
                label='To'
                minDate={setDatePickerFormat(formik?.values?.firstFromDate)}
                marginBottom={15}
                disableFuture
              />
            </Grid>
          </Grid>
          <Typography marginBottom={1.25}>Date Range Second</Typography>
          <Grid container spacing={{ xs: 0, sm: 2.5, md: 2.5 }}>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <DatePicker
                formik={formik}
                name='secondFromDate'
                label='From'
                maxDate={setDatePickerFormat(formik?.values?.secondToDate)}
                marginBottom={15}
                disableFuture
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <DatePicker
                formik={formik}
                name='secondToDate'
                label='To'
                minDate={setDatePickerFormat(formik?.values?.secondFromDate)}
                marginBottom={15}
                disableFuture
              />
            </Grid>
          </Grid>
          <RadioGroupButtons
            label='Medical Plan'
            list={hraCheckList?.medicalPlan}
            checked={formik?.values?.medicalPlan}
            onClick={(value: any) => formik.setFieldValue('medicalPlan', value)}
            marginBottom={3}
          />
          <RadioGroupButtons
            label='Gender'
            list={hraCheckList?.gender}
            checked={formik?.values?.gender}
            onClick={(value: any) => formik.setFieldValue('gender', value)}
            marginBottom={3}
          />
          <RadioGroupButtons
            label='Age'
            list={hraCheckList?.age}
            checked={formik?.values?.age}
            onClick={(value: any) => formik.setFieldValue('age', value)}
            marginBottom={3}
          />
          {formik?.values?.age?.value && (
            <Input
              formik={formik}
              type='number'
              name='range'
              label='Value'
              marginBottom={15}
              minValue={1}
              maxValue={200}
            />
          )}
          <CheckBoxGroupButtons
            label='Data Source'
            list={formik?.values?.checkList}
            onClick={(newList: any) =>
              formik.setFieldValue('checkList', newList)
            }
            marginBottom={2.5}
          />
          <RadioGroupButtons
            label='Terminated Users'
            list={hraCheckList?.terminatedUsers}
            checked={formik?.values?.terminatedUsers}
            onClick={(value: any) =>
              formik.setFieldValue('terminatedUsers', value)
            }
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(CohortReport, modulesAccess?.hra?.cohortHra?.reports);
