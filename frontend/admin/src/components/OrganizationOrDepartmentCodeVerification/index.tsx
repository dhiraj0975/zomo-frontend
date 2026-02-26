// Libraries
import { useRef, Fragment } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _debounce from 'lodash/debounce';
import _find from 'lodash/find';

// Common Components
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';

// Utils
import {
  EMPTY_STRING,
  EMPTY_ARRAY,
  NULL,
  POSSIBLE_TYPE,
} from '@common/constants/defaults';
import { useServerToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';

const OrganizationOrDepartmentCodeVerification = ({
  formik,
  companyTypeFieldName,
  organizationIdOrCodeFieldName,
  organizationId,
  organizationIdOrCodeLabel,
  departmentLabel,
  locationLabel,
  departmentFieldName,
  locationFieldName,
  departmentsList,
  locationsList,
  setDepartmentList,
  setLocationsList,
  organizationOrDepartmentCodeVerify,
  setOrganizationOrDepartmentCodeVerify,
  disabled,
  marginBottom,
}: any) => {
  const { getOneQuery } = useApiQueries();

  const serverErrorToast = useServerToast();

  const delayedQuery = useRef(
    _debounce((code: string) => getOrganizationDetails(code), 1000)
  ).current;

  const getOrganizationDetails = async (code: string) => {
    try {
      const response: any = await getOneQuery('/organization/get-one', {
        code: code,
        list: true,
      });
      if (response?.data?.data) {
        setOrganizationOrDepartmentCodeVerify(true);
        formik.setFieldTouched(organizationIdOrCodeFieldName, false);
        formik.setFieldValue(
          companyTypeFieldName,
          response?.data?.data?.company_type || NULL
        );
        formik.setFieldValue(
          organizationIdOrCodeFieldName,
          response?.data?.data?.code || EMPTY_STRING
        );
        formik.setFieldValue(
          organizationId,
          response?.data?.data?.id || EMPTY_STRING
        );
        formik.setFieldValue(
          departmentFieldName,
          _find(response?.data?.data?.departments, {
            default_dept: POSSIBLE_TYPE.YES,
          }) || NULL
        );
        formik.setFieldValue(
          locationFieldName,
          _find(response?.data?.data?.locations, {
            is_default: 1,
          }) || NULL
        );
        setDepartmentList(response?.data?.data?.departments || EMPTY_ARRAY);
        setLocationsList(response?.data?.data?.locations || EMPTY_ARRAY);
        return;
      }
      setOrganizationOrDepartmentCodeVerify(false);
      formik.setFieldTouched(organizationIdOrCodeFieldName, true);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  const debouncedChangeHandler = () => {
    delayedQuery.cancel();
  };

  const checkPostCodes = (event: any) => {
    if (event.key === 'Enter') {
      getOrganizationDetails(formik?.values[organizationIdOrCodeFieldName]);
      debouncedChangeHandler();
    }
  };

  return (
    <Box>
      <Grid container columnSpacing={2.5}>
        <Grid
          size={{
            xs: 12,
            sm: organizationOrDepartmentCodeVerify ? 4 : 12,
            md: organizationOrDepartmentCodeVerify ? 4 : 12,
          }}
        >
          <Input
            formik={formik}
            type='text'
            name={organizationIdOrCodeFieldName}
            label={organizationIdOrCodeLabel}
            onChange={(value: any) => {
              setOrganizationOrDepartmentCodeVerify(false);
              delayedQuery(value);
            }}
            onKeyDown={checkPostCodes}
            isVerify={organizationOrDepartmentCodeVerify}
            disabled={disabled}
            marginBottom={marginBottom}
            isVerifyIcon
            required
          />
        </Grid>
        {organizationOrDepartmentCodeVerify && (
          <Fragment>
            <Grid size={{ xs: 12, sm: 4, md: 4 }}>
              <SelectBox
                list={departmentsList}
                formik={formik}
                name={departmentFieldName}
                label={departmentLabel}
                placeHolder={`-Select ${departmentLabel}-`}
                optionKey='name'
                marginBottom={15}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4, md: 4 }}>
              <SelectBox
                list={locationsList}
                formik={formik}
                name={locationFieldName}
                label={locationLabel}
                placeHolder={`-Select ${locationLabel}-`}
                optionKey='location_name'
                marginBottom={15}
                required
              />
            </Grid>
          </Fragment>
        )}
      </Grid>
    </Box>
  );
};

export default OrganizationOrDepartmentCodeVerification;
