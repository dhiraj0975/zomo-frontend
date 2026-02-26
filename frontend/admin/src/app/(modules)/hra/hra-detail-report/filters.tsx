// Libraries
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _isEmpty from 'lodash/isEmpty';
import _reduce from 'lodash/reduce';
import _filter from 'lodash/filter';

// Common Components
import SelectBox from '@/components/SelectBox';
import SingleButton from '@/components/CheckBox/singleButton';
import DatePicker from '@/components/DatePicker';
import CheckBoxGroupButtons from '@/components/CheckBox/multipleSelectButtons';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import Button from '@/components/Button';
import { Form, StatusSectionStyled } from '@/styles/common';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_ARRAY,
  UNDEFINED,
  DATE_FORMATE,
  NULL,
} from '@common/constants/defaults';
import {
  setDatePickerFormat,
  passDateFormatInRequest,
} from '@common/helpers/date';
import { useServerToast } from '@/utils/serverError';
import { hraCheckList } from '@common/mocks/hraAndEha';
import { getMultipleSelectBoxIds } from '@common/helpers/defaults';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const hraDetailReportCheckList = [
  {
    id: 1,
    title: 'Physician entered',
    key: 'physician_entered',
    isChecked: false,
    items: [
      {
        id: 11,
        title: 'Physician Web Entry Form Public',
        key: 'source_option_physician',
        isChecked: false,
      },
      {
        id: 12,
        title: 'Credentialed (logged into physician site)',
        key: 'source_option_physician',
        isChecked: false,
      },
    ],
  },
  {
    id: 2,
    title: 'User entered',
    key: 'user_entered',
    isChecked: false,
    items: [
      { id: 13, title: 'HRA', key: 'source_option_user', isChecked: false },
      {
        id: 14,
        title: 'Biometric Tracker',
        key: 'source_option_user',
        isChecked: false,
      },
      {
        id: 15,
        title: 'Online Physician Form User Entry',
        key: 'source_option_user',
        isChecked: false,
      },
    ],
  },
  { id: 3, title: 'Admin entered', key: 'admin_entered', isChecked: false },
];

const Filters = ({ loading, apply, reset }: any) => {
  const { getListQuery } = useApiQueries();
  const serverErrorToast = useServerToast();

  const [listingLoading, setListingLoading] = useState<string | boolean>(false);
  const [checkList, setCheckList] = useState(hraDetailReportCheckList);
  const [organizationsList, setOrganizationsList] = useState(EMPTY_ARRAY);
  const [locationsList, setLocationsList] = useState(EMPTY_ARRAY);
  const [departmentsList, setDepartmentsList] = useState(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    allOrganizations: false,
    organizations: EMPTY_ARRAY,
    allDepartments: false,
    departments: EMPTY_ARRAY,
    allLocations: false,
    locations: EMPTY_ARRAY,
    fromDate: NULL,
    toDate: NULL,
    terminatedUsers: hraCheckList?.terminatedUsers[1],
    displayData: hraCheckList?.displayData[0],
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

  const getOrganizationsList = async () => {
    setListingLoading('organizations');
    try {
      const response: any = await getListQuery(endpoints?.organizations?.list, {
        order: 'DESC',
        order_by: 'id',
        type: 'hra',
        status: 1,
      });
      if (response?.data?.success) {
        setOrganizationsList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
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
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const biometricDataSourcesResult = _reduce(
    checkList,
    (acc: any, section: any) => {
      const key = section.key;
      acc[key] = section.isChecked ? 1 : 0;
      const checkedIds = _map(
        _filter(section.items || [], { isChecked: true }),
        'id'
      );
      if (checkedIds.length) {
        acc[`source_option_${key.split('_')[0]}`] = checkedIds;
      }
      return acc;
    },
    {}
  );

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
        department_ids: !values?.allDepartments
          ? !_isEmpty(values?.departments)
            ? _map(values?.departments, 'id')
            : UNDEFINED
          : UNDEFINED,
        location_ids: !values?.allLocations
          ? !_isEmpty(values?.locations)
            ? _map(values?.locations, 'id')
            : UNDEFINED
          : UNDEFINED,
        from_date: passDateFormatInRequest(
          values?.fromDate,
          DATE_FORMATE.DD_MM_YYYY
        ),
        to_date: passDateFormatInRequest(
          values?.toDate,
          DATE_FORMATE.DD_MM_YYYY
        ),
        terminated_users: values?.terminatedUsers?.value,
        display_type: values?.displayData?.value,
        flag: 1,
        type: 'engagement',
        ...biometricDataSourcesResult,
      };
      apply(setFilters);
    },
  });

  return (
    <Form onSubmit={formik.handleSubmit} noValidate>
      <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
        <Grid size={{ xs: 12, sm: 12, md: 8, lg: 8 }}>
          <Typography variant='h2'>HRA Detail Report</Typography>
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
              list={organizationsList}
              formik={formik}
              name='organizations'
              label='Organizations'
              placeHolder='-Select Organizations-'
              onDropdownOpen={() => getOrganizationsList()}
              onChange={resetMultipleSelectBoxValues}
              optionKey='company_name'
              loading={listingLoading === 'organizations'}
              marginBottom={15}
              multiple
            />
          )}
        </Box>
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
        <Typography marginBottom={2}>Biometric Data Source</Typography>
        <CheckBoxGroupButtons
          data={checkList}
          handleChange={(data: any) => setCheckList(data)}
          marginBottom={2}
        />
        <RadioGroupButtons
          label='Terminated Users'
          list={hraCheckList?.terminatedUsers}
          checked={formik?.values?.terminatedUsers}
          onClick={(value: any) =>
            formik.setFieldValue('terminatedUsers', value)
          }
          marginBottom={3}
        />
        <RadioGroupButtons
          label='Display Data'
          list={hraCheckList?.displayData}
          checked={formik?.values?.displayData}
          onClick={(value: any) => formik.setFieldValue('displayData', value)}
        />
      </Box>
    </Form>
  );
};

export default Filters;
