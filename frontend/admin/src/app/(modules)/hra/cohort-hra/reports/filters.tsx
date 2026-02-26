// Libraries
import * as Yup from 'yup';
import { useState, useEffect, useRef } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import moment from 'moment';
import _size from 'lodash/size';
import _debounce from 'lodash/debounce';

// Common Components
import SelectBox from '@/components/SelectBox';
import DatePicker from '@/components/DatePicker';
import Button from '@/components/Button';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';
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
import { hraCheckList } from '@common/mocks/hraAndEha';
import { setDatePickerFormat } from '@common/helpers/date';
import { cohortReport } from '@/utils/reportFilters';
import { useServerToast } from '@/utils/serverError';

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
  const [campaignsSelectLoading, setCampaignSelectLoading] = useState(false);
  const [campaignsList, setCampaignsList] = useState(EMPTY_ARRAY);
  const [activitiesList, setActivitiesList] = useState(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    organization: NULL,
    department: EMPTY_ARRAY,
    location: EMPTY_ARRAY,
    campaign: NULL,
    activities: EMPTY_ARRAY,
    firstFromDate: NULL,
    firstToDate: NULL,
    secondFromDate: NULL,
    secondToDate: NULL,
    checkList: hraCheckList?.commonReport,
    medicalPlan: hraCheckList?.medicalPlan[0],
    age: hraCheckList?.age[0],
    terminatedUsers: hraCheckList?.terminatedUsers[0],
  });

  const resetMultipleSelectBoxValues = () => {
    setDepartmentsList(EMPTY_ARRAY);
    setLocationsList(EMPTY_ARRAY);
    formik.setFieldValue('departments', EMPTY_ARRAY);
    formik.setFieldValue('locations', EMPTY_ARRAY);
    formik.setFieldValue('campaigns', EMPTY_ARRAY);
  };

  const resetCampaignWiseMultipleSelectBoxValues = () => {
    setActivitiesList(EMPTY_ARRAY);
    formik.setFieldValue('activities', EMPTY_ARRAY);
  };

  const delayedQuery = useRef(
    _debounce(async (org: any) => {
      if (!org) {
        return resetMultipleSelectBoxValues();
      }
      resetMultipleSelectBoxValues();
      await getDepartmentsList(org);
      await getLocationsList(org);
      await getCampaignsList(org);
    }, 1000)
  ).current;

  const delayedCampaignQuery = useRef(
    _debounce((orgs: any) => {
      if (_size(orgs) === 0) {
        setActivitiesList(EMPTY_ARRAY);
        return formik.setFieldValue('activities', EMPTY_ARRAY);
      }
      resetCampaignWiseMultipleSelectBoxValues();
      getActivitiesList(orgs);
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

  const getCampaignsList = async (org: any) => {
    setOrganizationsSelectLoading('campaigns');
    try {
      const response: any = await getListQuery('/incentive/campaign/list', {
        company_id: `${org?.id}`,
      });
      if (response?.data?.success) {
        setCampaignsList(response?.data?.data);
        return setOrganizationsSelectLoading(false);
      }
      setOrganizationsSelectLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setOrganizationsSelectLoading(false);
      return serverErrorToast(error);
    }
  };

  const getActivitiesList = async (org: any) => {
    setCampaignSelectLoading(true);
    try {
      const response: any = await getListQuery(
        '/incentive/campaign-activity/list',
        {
          campaign_id: `${org?.id}`,
        }
      );
      if (response?.data?.success) {
        setActivitiesList(response?.data?.data);
        return setCampaignSelectLoading(false);
      }
      setCampaignSelectLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setCampaignSelectLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    const setDefaultFilters = getFiltersStore();
    formik.setValues({
      ...cohortReport(setDefaultFilters, true, hraCheckList?.commonReport),
    });
    return () => {
      removeFiltersStore();
    };
  }, []);

  const validationSchema = Yup.object().shape({
    organization: Yup.object().required('Organization is required.'),
    firstFromDate: Yup.date()
      .notRequired()
      .test(
        'is-before-firstToDate',
        'First from date must be before to date',
        (value, context) => {
          const { firstToDate } = context.parent;
          if (firstToDate && value) {
            return moment(value).isSameOrBefore(moment(firstToDate));
          }
          return true;
        }
      ),
    firstToDate: Yup.date()
      .notRequired()
      .test(
        'is-after-firstFromDate',
        'First to date must be after from date',
        (value, context) => {
          const { firstFromDate } = context.parent;
          if (firstFromDate && value) {
            return moment(value).isSameOrAfter(moment(firstFromDate));
          }
          return true;
        }
      ),
    secondFromDate: Yup.date()
      .notRequired()
      .test(
        'is-before-secondToDate',
        'Second from date must be before to date',
        (value, context) => {
          const { secondToDate } = context.parent;
          if (secondToDate && value) {
            return moment(value).isSameOrBefore(moment(secondToDate));
          }
          return true;
        }
      ),
    secondToDate: Yup.date()
      .notRequired()
      .test(
        'is-after-secondFromDate',
        'Second to date must be after from date',
        (value, context) => {
          const { secondFromDate } = context.parent;
          if (secondFromDate && value) {
            return moment(value).isSameOrAfter(moment(secondFromDate));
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
        ...cohortReport(values),
      };
      apply(setFilters);
      setFiltersStore(setFilters);
      router.push(`/hra/cohort-hra/reports`);
    },
  });

  return (
    <Form onSubmit={formik.handleSubmit} noValidate>
      <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
        <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
          <Typography variant='h2'>Cohort Report</Typography>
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
              router.push(`/hra/cohort-hra/reports`);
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
          list={campaignsList}
          formik={formik}
          name='campaign'
          placeHolder='-Select Campaign-'
          label='Campaign'
          optionKey='campaign_name'
          onChange={(value: any) => delayedCampaignQuery(value)}
          loading={organizationsSelectLoading === 'campaigns'}
          marginBottom={15}
        />
        <SelectBox
          list={activitiesList}
          formik={formik}
          name='activities'
          placeHolder='-Select Activities-'
          label='Activities'
          optionKey='activity_name'
          loading={campaignsSelectLoading}
          marginBottom={15}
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
          label='Age'
          list={hraCheckList?.age}
          checked={formik?.values?.age}
          onClick={(value: any) => formik.setFieldValue('age', value)}
          marginBottom={3}
        />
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
        />
      </Box>
    </Form>
  );
};

export default Filters;
