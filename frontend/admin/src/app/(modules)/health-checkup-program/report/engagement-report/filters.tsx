// Libraries
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _uniqBy from 'lodash/uniqBy';
import _filter from 'lodash/filter';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import SelectBox from '@/components/SelectBox';
import DatePicker from '@/components/DatePicker';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import SingleButton from '@/components/CheckBox/singleButton';
import Button from '@/components/Button';
import { Form, StatusSectionStyled } from '@/styles/common';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  DATE_FORMATE,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { getMultipleSelectBoxIds } from '@common/helpers/defaults';
import { useServerToast } from '@/utils/serverError';
import { countryList } from '@common/mocks/defaults';
import { healthCheckupProgramCheckList } from '@common/mocks/healthCheckupProgram';
import {
  setDatePickerFormat,
  passDateFormatInRequest,
} from '@common/helpers/date';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setActiveOrganizationsList } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const healthPlanOptions = [
  { id: 'both', title: 'All' },
  { id: 'Yes', title: 'Yes' },
  { id: 'No', title: 'No' },
];

const reportTypeOptions = [
  { id: 'DR', title: 'Engagement Master' },
  { id: 'QR', title: 'Incentive Qualification' },
  { id: 'OR', title: 'Achievable Opportunity List' },
  { id: 'NR', title: 'Non-Participant' },
];

const Filters = ({ loading, apply, reset }: any) => {
  const { getListQuery } = useApiQueries();
  const serverErrorToast = useServerToast();

  const dispatch = useDispatch();
  const { isLoading, activeOrganizationsList } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [listingLoading, setListingLoading] = useState<string | boolean>(false);
  const [locationsList, setLocationsList] = useState(EMPTY_ARRAY);
  const [departmentsList, setDepartmentsList] = useState(EMPTY_ARRAY);
  const [statesList, setStatesList] = useState<any>(EMPTY_ARRAY);
  const [citiesList, setCitiesList] = useState<any>(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    allOrganizations: false,
    organizations: EMPTY_ARRAY,
    onHealthPlan: healthPlanOptions[0],
    allDepartments: false,
    departments: EMPTY_ARRAY,
    allLocations: false,
    locations: EMPTY_ARRAY,
    allCountries: false,
    counties: EMPTY_ARRAY,
    allStates: false,
    states: EMPTY_ARRAY,
    allCities: false,
    cities: EMPTY_ARRAY,
    fromDate: NULL,
    toDate: NULL,
    terminatedUsers: healthCheckupProgramCheckList?.report?.terminatedUsers[1],
    reportType: NULL,
  });

  const resetMultipleSelectBoxValues = async () => {
    const stateSetters = [
      setDepartmentsList,
      setLocationsList,
      setStatesList,
      setCitiesList,
    ];
    const formikFields = [
      'departments',
      'locations',
      'counties',
      'states',
      'cities',
    ];

    // Reset state values
    await Promise.all(_map(stateSetters, (setter) => setter(EMPTY_ARRAY)));

    // Reset Formik field values with different logic for specific fields
    await Promise.all(
      _map(formikFields, (field) => formik.setFieldValue(field, EMPTY_ARRAY))
    );
  };

  const getDepartmentsList = async (organizations: any) => {
    setListingLoading('departments');
    try {
      const response: any = await getListQuery(
        endpoints?.organizations?.departments?.list,
        {
          company_id: getMultipleSelectBoxIds(organizations),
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

  const getLocationsList = async (organizations: any) => {
    setListingLoading('locations');
    try {
      const response: any = await getListQuery(
        endpoints?.organizations?.locations?.list,
        {
          company_id: getMultipleSelectBoxIds(organizations),
          order: 'ASC',
          order_by: 'id',
          type: 'report',
          status: 1,
        }
      );
      if (response?.data?.success) {
        setLocationsList(response?.data?.data);
        setStatesList(
          _uniqBy(
            _map(
              _filter(
                response?.data?.data,
                (item) => item?.StateFullName?.trim() !== EMPTY_STRING
              ),
              (item) => ({
                id: item?.StateFullName,
                title: item?.StateFullName,
              })
            ),
            'title'
          )
        );
        setCitiesList(
          _uniqBy(
            _map(
              _filter(
                response?.data?.data,
                (item) => item?.city?.trim() !== EMPTY_STRING
              ),
              (item) => ({
                id: item?.city,
                title: item?.city,
              })
            ),
            'title'
          )
        );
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
    fromDate: Yup.date()
      .notRequired()
      .test(
        'is-required-if-toDate',
        'From date is required.',
        function (value) {
          const { toDate } = this.parent;
          if (toDate) {
            return !!value;
          }
          return true;
        }
      ),
    toDate: Yup.date()
      .notRequired()
      .test(
        'is-required-if-fromDate',
        'To date is required.',
        function (value) {
          const { fromDate } = this.parent;
          if (fromDate) {
            return !!value;
          }
          return true;
        }
      ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      const setFilters: object = {
        org_id: !values?.allOrganizations
          ? _map(values?.organizations, 'id') || UNDEFINED
          : UNDEFINED,
        on_insurance_plan: values?.onHealthPlan?.id,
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
        county: !values?.allCountries
          ? !_isEmpty(values?.counties)
            ? _map(values?.counties, 'id')
            : UNDEFINED
          : UNDEFINED,
        state: !values?.allStates
          ? !_isEmpty(values?.states)
            ? _map(values?.states, 'id')
            : UNDEFINED
          : UNDEFINED,
        city: !values?.allCities
          ? !_isEmpty(values?.cities)
            ? _map(values?.cities, 'id')
            : UNDEFINED
          : UNDEFINED,
        start_date: passDateFormatInRequest(
          values?.fromDate,
          DATE_FORMATE.DD_MM_YYYY
        ),
        end_date: passDateFormatInRequest(
          values?.toDate,
          DATE_FORMATE.DD_MM_YYYY
        ),
        report_type: values?.reportType?.id || UNDEFINED,
        show_terminated_users: values?.terminatedUsers?.value,
        result_type: 1,
        type: 'engagement',
      };
      apply(setFilters);
    },
  });

  return (
    <Form onSubmit={formik.handleSubmit} noValidate>
      <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
        <Grid size={{ xs: 12, sm: 12, md: 8, lg: 8 }}>
          <Typography variant='h2'>Engagement Report</Typography>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 12, md: 4, lg: 4 }}
          gap={1.3}
          sx={StatusSectionStyled}
        >
          <Button
            type={BUTTON_TYPE.SUBMIT}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Filter'
            backgroundColor='var(--color-button-background-alt)'
            borderColor='var(--color-button-background-alt)'
            loading={loading}
            width={75}
          />
          <Button
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Clear'
            backgroundColor='var(--color-button-background-secondary)'
            textColor='var(--color-button-text-secondary)'
            borderColor='var(--color-button-background-secondary)'
            onClick={() => {
              formik.resetForm();
              reset();
            }}
            width={75}
          />
        </Grid>
      </Grid>
      <Box maxWidth={{ lg: '90%', xl: '80%' }}>
        <Box>
          <SingleButton
            title='All Organizations'
            checked={formik?.values?.allOrganizations}
            textColor='var(--color-common-text)'
            infoButtonContent='By default all is considered if none is selected'
            onClick={() =>
              formik.setFieldValue(
                'allOrganizations',
                !formik?.values?.allOrganizations
              )
            }
            marginBottom={1.5}
          />
          {!formik?.values?.allOrganizations && (
            <SelectBox
              list={activeOrganizationsList}
              formik={formik}
              name='organizations'
              label='Organizations'
              placeHolder='-Select Organizations-'
              onDropdownOpen={() =>
                dispatch(setActiveOrganizationsList(getListQuery))
              }
              onChange={resetMultipleSelectBoxValues}
              optionKey='company_name'
              loading={isLoading === 'organizations'}
              marginBottom={15}
              multiple
            />
          )}
        </Box>
        <SelectBox
          list={healthPlanOptions}
          formik={formik}
          name='onHealthPlan'
          label='On Health Plan'
          placeHolder='-All-'
          optionKey='title'
          marginBottom={15}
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
                  formik?.values?.organizations &&
                  getDepartmentsList(formik?.values?.organizations)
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
                    formik?.values?.organizations &&
                    getLocationsList(formik?.values?.organizations)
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
        <Grid container columnSpacing={2.5}>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Box>
              <SingleButton
                title='All Counties'
                checked={formik?.values?.allCountries}
                textColor='var(--color-common-text)'
                infoButtonContent='By default all is considered if none is selected'
                onClick={() =>
                  formik.setFieldValue(
                    'allCountries',
                    !formik?.values?.allCountries
                  )
                }
                marginBottom={1.5}
              />
              {!formik?.values?.allCountries && (
                <SelectBox
                  list={countryList}
                  formik={formik}
                  name='counties'
                  placeHolder='-Select Counties-'
                  optionKey='name'
                  marginBottom={15}
                  disabled={formik?.values?.allCountries}
                  multiple
                />
              )}
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Box>
              <SingleButton
                title='All States'
                checked={formik?.values?.allStates}
                textColor='var(--color-common-text)'
                infoButtonContent='By default all is considered if none is selected'
                onClick={() =>
                  formik.setFieldValue('allStates', !formik?.values?.allStates)
                }
                marginBottom={1.5}
              />
              {!formik?.values?.allStates && (
                <SelectBox
                  list={statesList}
                  formik={formik}
                  name='states'
                  placeHolder='-Select States-'
                  onDropdownOpen={() =>
                    formik?.values?.organizations &&
                    getLocationsList(formik?.values?.organizations)
                  }
                  optionKey='title'
                  loading={listingLoading === 'locations'}
                  marginBottom={15}
                  disabled={formik?.values?.allStates}
                  multiple
                />
              )}
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Box>
              <SingleButton
                title='All Cities'
                checked={formik?.values?.allCities}
                textColor='var(--color-common-text)'
                infoButtonContent='By default all is considered if none is selected'
                onClick={() =>
                  formik.setFieldValue('allCities', !formik?.values?.allCities)
                }
                marginBottom={1.5}
              />
              {!formik?.values?.allCities && (
                <SelectBox
                  list={citiesList}
                  formik={formik}
                  name='cities'
                  placeHolder='-Select Cities-'
                  onDropdownOpen={() =>
                    formik?.values?.organizations &&
                    getLocationsList(formik?.values?.organizations)
                  }
                  optionKey='title'
                  loading={listingLoading === 'locations'}
                  marginBottom={15}
                  disabled={formik?.values?.allCities}
                  multiple
                />
              )}
            </Box>
          </Grid>
        </Grid>
        <Grid container columnSpacing={2.5}>
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <DatePicker
              formik={formik}
              name='fromDate'
              label='From Date'
              maxDate={setDatePickerFormat(formik?.values?.toDate)}
              marginBottom={15}
              disableFuture
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <DatePicker
              formik={formik}
              name='toDate'
              label='To Date'
              minDate={setDatePickerFormat(formik?.values?.fromDate)}
              marginBottom={15}
              disableFuture
            />
          </Grid>
        </Grid>
        <RadioGroupButtons
          label='Terminated Users'
          list={healthCheckupProgramCheckList?.report?.terminatedUsers}
          checked={formik?.values?.terminatedUsers}
          onClick={(value: any) =>
            formik.setFieldValue('terminatedUsers', value)
          }
          marginBottom={2.5}
        />
        <SelectBox
          list={reportTypeOptions}
          formik={formik}
          name='reportType'
          label='Report Type'
          placeHolder='-Select Report Type-'
          optionKey='title'
          marginBottom={15}
        />
        <Box>
          <Typography marginBottom={1.25}>Note:</Typography>
          <Typography marginBottom={1}>
            Single/ Engagement Report: To generate report for single
            Organization, Department, Location, Country, State and City ; Select
            only single value from above fields.
          </Typography>
          <Typography>
            Multiple/ Engagement Report: To generate report for Multiple
            Organization, Department, Location, Country, State and Date; Select
            Multiple choice values from above fields.
          </Typography>
        </Box>
      </Box>
    </Form>
  );
};

export default Filters;
