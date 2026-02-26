// Libraries
import { useState } from 'react';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import SelectBox from '@/components/SelectBox';
import SingleButton from '@/components/CheckBox/singleButton';
import Button from '@/components/Button';
import { Form, StatusSectionStyled } from '@/styles/common';

import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_ARRAY,
  UNDEFINED,
} from '@common/constants/defaults';
import { useServerToast } from '@/utils/serverError';
import { getMultipleSelectBoxIds } from '@common/helpers/defaults';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const Filters = ({ loading, apply, reset }: any) => {
  const { getListQuery } = useApiQueries();
  const serverErrorToast = useServerToast();

  const [listingLoading, setListingLoading] = useState<string | boolean>(false);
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
  });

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

  const getDepartmentsList = async (organization: any) => {
    setListingLoading('departments');
    try {
      const response: any = await getListQuery(
        endpoints?.organizations?.departments?.list,
        {
          company_id: getMultipleSelectBoxIds(organization),
          type: 'hra',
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
          company_id: getMultipleSelectBoxIds(organization),
          type: 'hra',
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

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      const setFilters: object = {
        org_id: !values?.allOrganizations
          ? getMultipleSelectBoxIds(values?.organizations) || UNDEFINED
          : UNDEFINED,
        dept_id: !values?.allDepartments
          ? getMultipleSelectBoxIds(values?.departments) || UNDEFINED
          : UNDEFINED,
        loc_id: !values?.allLocations
          ? getMultipleSelectBoxIds(values?.locations) || UNDEFINED
          : UNDEFINED,
      };
      apply(setFilters);
    },
  });

  return (
    <Form onSubmit={formik.handleSubmit} noValidate>
      <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
        <Grid size={{ xs: 12, sm: 12, md: 8, lg: 8 }}>
          <Typography variant='h2'>HRA Reset</Typography>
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
              optionKey='company_name'
              onChange={resetMultipleSelectBoxValues}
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
        <Box>
          <Typography marginBottom={1.25}>Note:</Typography>
          <Typography marginBottom={1}>
            To Reset HRA for Users of Single Organization, Department, Location;
            Select only single value from above fields.
          </Typography>
          <Typography marginBottom={1}>
            To Reset HRA for Users of Multiple Organization, Department,
            Location; Select Multiple choice values from above fields.
          </Typography>
          <Typography>
            Above filter would only Show and Reset HRA for Users those have
            completed HRA Assessments section.
          </Typography>
        </Box>
      </Box>
    </Form>
  );
};

export default Filters;
