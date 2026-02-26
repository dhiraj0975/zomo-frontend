// Libraries
import * as Yup from 'yup';
import { useState, useEffect, useRef } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import moment from 'moment';
import _size from 'lodash/size';
import _debounce from 'lodash/debounce';

// Common Components
import SelectBox from '@/components/SelectBox';
import DatePicker from '@/components/DatePicker';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';
import Button from '@/components/Button';
import { Form, StatusSectionStyled } from '@/styles/common';

// Utils
import {
  setFiltersStore,
  getFiltersStore,
  removeFiltersStore,
} from '@/utils/localStorage';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_ARRAY,
  NULL,
} from '@common/constants/defaults';
import { emotionalAggregateReport } from '@/utils/reportFilters';
import { setDatePickerFormat } from '@common/helpers/date';
import { useServerToast } from '@/utils/serverError';
import { hraCheckList } from '@common/mocks/hraAndEha';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationsList } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';

const Filters = ({ loading, apply, reset }: any) => {
  const { getListQuery } = useApiQueries();
  const router = useRouter();
  const serverErrorToast = useServerToast();

  const dispatch = useDispatch();
  const { isLoading, organizationsList } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [organizationsSelectLoading, setOrganizationsSelectLoading] = useState<
    string | boolean
  >(false);
  const [locationsList, setLocationsList] = useState(EMPTY_ARRAY);
  const [departmentsList, setDepartmentsList] = useState(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    organizations: EMPTY_ARRAY,
    onHealthPlan: { id: 1, title: 'All' },
    departments: EMPTY_ARRAY,
    locations: EMPTY_ARRAY,
    workCountries: EMPTY_ARRAY,
    workStates: EMPTY_ARRAY,
    workCities: EMPTY_ARRAY,
    fromDate: NULL,
    toDate: NULL,
    checkList: hraCheckList?.commonReport,
    terminatedUsers: hraCheckList?.terminatedUsers[0],
    reportType: NULL,
  });

  const resetMultipleSelectBoxValues = () => {
    setDepartmentsList(EMPTY_ARRAY);
    setLocationsList(EMPTY_ARRAY);
    formik.setFieldValue('departments', EMPTY_ARRAY);
    formik.setFieldValue('locations', EMPTY_ARRAY);
  };

  const delayedQuery = useRef(
    _debounce(async (org: any) => {
      if (!org) {
        return resetMultipleSelectBoxValues();
      }
      resetMultipleSelectBoxValues();
      await getDepartmentsList(org);
      await getLocationsList(org);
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

  useEffect(() => {
    const setDefaultFilters = getFiltersStore();
    formik.setValues({
      ...emotionalAggregateReport(
        setDefaultFilters,
        true,
        hraCheckList?.commonReport
      ),
    });
    return () => {
      removeFiltersStore();
    };
  }, []);

  const validationSchema = Yup.object().shape({
    organization: Yup.object().required('Organization is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      const setFilters: object = {
        ...emotionalAggregateReport(values),
      };
      apply(setFilters);
      setFiltersStore(setFilters);
      router.push(`/hra/eha/eha-report`);
    },
  });

  return (
    <Form onSubmit={formik.handleSubmit} noValidate>
      <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
        <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
          <Typography variant='h2'>
            Emotional Health Aggregate Report
          </Typography>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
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
              removeFiltersStore();
              router.push(`/hra/eha/eha-report`);
            }}
            width={75}
          />
        </Grid>
      </Grid>
      <Box maxWidth={{ lg: '90%', xl: '80%' }}>
        <SelectBox
          list={organizationsList}
          formik={formik}
          name='organization'
          label='Organization'
          placeHolder='-Select Organization-'
          onDropdownOpen={() => dispatch(setOrganizationsList(getListQuery))}
          optionKey='company_name'
          onChange={(value: any) => delayedQuery(value)}
          loading={isLoading === 'organizations'}
          marginBottom={15}
          required
        />
        <SelectBox
          list={[
            { id: 1, title: 'All' },
            { id: 2, title: 'Yes' },
            { id: 3, title: 'No' },
          ]}
          formik={formik}
          name='onHealthPlan'
          label='On Health Plan'
          placeHolder='-All-'
          optionKey='title'
          marginBottom={15}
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
        <SelectBox
          list={[
            { id: 1, title: 'Work Country 1' },
            { id: 2, title: 'Work Country 2' },
            { id: 3, title: 'Work Country 3' },
          ]}
          formik={formik}
          name='workCountries'
          label='Work Countries'
          placeHolder='-All Countries-'
          optionKey='title'
          marginBottom={15}
          multiple
        />
        <SelectBox
          list={[
            { id: 1, title: 'Work State 1' },
            { id: 2, title: 'Work State 2' },
            { id: 3, title: 'Work State 3' },
          ]}
          formik={formik}
          name='workStates'
          label='Work States'
          placeHolder='-All States-'
          optionKey='title'
          marginBottom={15}
          multiple
        />
        <SelectBox
          list={[
            { id: 1, title: 'Work City 1' },
            { id: 2, title: 'Work City 2' },
            { id: 3, title: 'Work City 3' },
          ]}
          formik={formik}
          name='workCities'
          label='Work Cities'
          placeHolder='-All Cities-'
          optionKey='title'
          marginBottom={15}
          multiple
        />
        <Typography marginBottom={1.25}>Date Range</Typography>
        <Grid container columnSpacing={2.5}>
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <DatePicker
              formik={formik}
              name='fromDate'
              label='From'
              maxDate={setDatePickerFormat(formik?.values?.toDate)}
              marginBottom={15}
              disableFuture
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <DatePicker
              formik={formik}
              name='toDate'
              label='To'
              minDate={setDatePickerFormat(formik?.values?.fromDate)}
              marginBottom={15}
              disableFuture
            />
          </Grid>
        </Grid>
        <CheckBoxGroupButtons
          label='Data Source'
          list={formik?.values?.checkList}
          onClick={(newList: any) => formik.setFieldValue('checkList', newList)}
          marginBottom={2.5}
        />
        <RadioGroupButtons
          label='Terminated Users'
          list={hraCheckList?.terminatedUsers}
          checked={formik?.values?.terminatedUsers}
          onClick={(value: any) =>
            formik.setFieldValue('terminatedUsers', value)
          }
          marginBottom={2.5}
        />
        <SelectBox
          list={[
            { id: 1, title: 'Report Type 1' },
            { id: 2, title: 'Report Type 2' },
            { id: 3, title: 'Report Type 3' },
          ]}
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
            Single/ Health Aggregate Report: To generate report for single
            Organization, Department, Location, Country, State and City ; Select
            only single value from above fields.
          </Typography>
          <Typography>
            Multiple/ Health Aggregate Report: To generate report for Multiple
            Organization, Department, Location, Country, State and Date; Select
            Multiple choice values from above fields.
          </Typography>
        </Box>
      </Box>
    </Form>
  );
};

export default Filters;
