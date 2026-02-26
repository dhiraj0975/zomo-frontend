// Libraries
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import SelectBox from '@/components/SelectBox';
import DatePicker from '@/components/DatePicker';
import SingleButton from '@/components/CheckBox/singleButton';
import Button from '@/components/Button';
import { Form, StatusSectionStyled } from '@/styles/common';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_ARRAY,
  DATE_FORMATE,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useServerToast } from '@/utils/serverError';
import {
  setDatePickerFormat,
  passDateFormatInRequest,
} from '@common/helpers/date';
import { getMultipleSelectBoxIds } from '@common/helpers/defaults';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setActiveOrganizationsList } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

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
  const [quizList, setQuizList] = useState(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    organization: NULL,
    allDepartments: false,
    departments: EMPTY_ARRAY,
    allLocations: false,
    locations: EMPTY_ARRAY,
    quiz: NULL,
    fromDate: NULL,
    toDate: NULL,
  });

  const resetMultipleSelectBoxValues = async () => {
    const stateSetters = [setDepartmentsList, setLocationsList, setQuizList];
    const formikFields = ['departments', 'locations'];
    const fieldsToNull = ['quiz'];

    // Reset state values
    await Promise.all(_map(stateSetters, (setter) => setter(EMPTY_ARRAY)));

    // Reset Formik field values with different logic for specific fields
    await Promise.all(
      _map([...formikFields, ...fieldsToNull], (field) =>
        formik.setFieldValue(
          field,
          fieldsToNull.includes(field) ? NULL : EMPTY_ARRAY
        )
      )
    );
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

  const getQuizList = async (organization: any) => {
    setListingLoading('quizzes');
    try {
      const response: any = await getListQuery(endpoints?.quizzes?.quiz?.list, {
        org_id: `${organization?.id}`,
        type: 'report',
      });
      if (response?.data?.success) {
        setQuizList(response?.data?.data);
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
    quiz: Yup.object().required('Quiz is required.'),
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
        org_id: values?.organization?.id,
        membership_code: values?.organization?.code,
        department_id: !values?.allDepartments
          ? getMultipleSelectBoxIds(values?.departments) || UNDEFINED
          : UNDEFINED,
        location_id: !values?.allLocations
          ? getMultipleSelectBoxIds(values?.locations) || UNDEFINED
          : UNDEFINED,
        quiz_id: values?.quiz?.id,
        start_date: passDateFormatInRequest(
          values?.fromDate,
          DATE_FORMATE.DD_MM_YYYY
        ),
        end_date: passDateFormatInRequest(
          values?.toDate,
          DATE_FORMATE.DD_MM_YYYY
        ),
        result_type: 1,
        type: 'superadminDetailed',
      };
      apply(setFilters);
    },
  });

  return (
    <Form onSubmit={formik.handleSubmit} noValidate>
      <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
        <Grid size={{ xs: 12, sm: 12, md: 8, lg: 8 }}>
          <Typography variant='h2'>Quiz Details Report</Typography>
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
          list={quizList}
          formik={formik}
          label='Quizzes'
          name='quiz'
          placeHolder='-Select Quiz-'
          onDropdownOpen={() =>
            formik?.values?.organization &&
            getQuizList(formik?.values?.organization)
          }
          optionKey='quiz_name'
          loading={listingLoading === 'quizzes'}
          marginBottom={15}
          required
        />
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
      </Box>
    </Form>
  );
};

export default Filters;
