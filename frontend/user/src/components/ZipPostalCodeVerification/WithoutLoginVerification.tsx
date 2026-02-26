// Libraries
import { Fragment, useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _debounce from 'lodash/debounce';

// Common Components
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';

// Utils
import { EMPTY_STRING, NULL } from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { countryList } from '@common/mocks/defaults';

// API
import { useApiQueries } from '@/api';

const WithoutLoginzipVerification = ({
  userId,
  orgId,
  formik,
  label,
  countryLabel,
  stateLabel,
  cityLabel,
  countryId,
  countryFieldName,
  stateFieldName,
  cityFieldName,
  zipPostalCodeFieldName,
  zipPostalCodeVerify,
  setZipPostalCodeVerify,
  marginBottom = '0',
  grid = { xs: 12, sm: 6, md: 3 },
  required,
  isVerifyIcon = true,
}: any) => {
  const { getOneQuery } = useApiQueries();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();

  const delayedQuery = useRef(
    _debounce(
      (countryId: string, zip: string) => findPostCodes(countryId, zip),
      1000
    )
  ).current;
  const errorToast = useErrorToast('error');

  const findPostCodes = async (countryId: string, zip: string) => {
    if (zip === EMPTY_STRING) {
      return;
    }
    setLoading(true);
    try {
      const response: any = await getOneQuery('/form/find', {
        country: countryId,
        postcode: zip,
        user_id: userId,
        org_id: orgId,
      });
      if (response?.data?.data) {
        setLoading(false);
        setZipPostalCodeVerify(true);
        formik.setFieldTouched(zipPostalCodeFieldName, false);
        formik.setFieldValue(
          stateFieldName,
          response?.data?.data?.state || EMPTY_STRING
        );
        formik.setFieldValue(
          cityFieldName,
          response?.data?.data?.city || EMPTY_STRING
        );
        return;
      }
      setLoading(false);
      setZipPostalCodeVerify(false);
      formik.setFieldTouched(zipPostalCodeFieldName, true);
    } catch (error) {
      setLoading(false);
      setZipPostalCodeVerify(false);
      return serverErrorToast(error);
    }
  };

  const debouncedChangeHandler = () => {
    delayedQuery.cancel();
  };

  const checkPostCodes = (event: any) => {
    if (event.key === 'Enter') {
      findPostCodes(countryId, formik?.values[zipPostalCodeFieldName]);
      debouncedChangeHandler();
    }
  };

  useEffect(() => {
    if (formik.values[countryFieldName] === NULL) {
      formik.setFieldValue(countryFieldName, countryList[0]);
    }
  }, [formik.values[countryFieldName]]);

  return (
    <Fragment>
      <Grid size={grid}>
        <SelectBox
          list={countryList}
          formik={formik}
          name={countryFieldName}
          label={countryLabel}
          onChange={() => {
            formik.setFieldValue(zipPostalCodeFieldName, EMPTY_STRING);
            formik.setFieldValue(stateFieldName, EMPTY_STRING);
            formik.setFieldValue(cityFieldName, EMPTY_STRING);
            setZipPostalCodeVerify(false);
          }}
          optionKey='name'
          mb={marginBottom}
          disableClearable
          required={required}
        />
      </Grid>
      <Grid size={grid}>
        <Input
          formik={formik}
          type='text'
          name={stateFieldName}
          label={stateLabel}
          mb={marginBottom}
          disabled
          required={required}
        />
      </Grid>
      <Grid size={grid}>
        <Input
          formik={formik}
          type='text'
          name={cityFieldName}
          label={cityLabel}
          mb={marginBottom}
          disabled
          required={required}
        />
      </Grid>
      <Grid size={grid}>
        <Input
          formik={formik}
          type='text'
          name={zipPostalCodeFieldName}
          label={label}
          onChange={(value: any) => {
            setZipPostalCodeVerify(false);
            delayedQuery(countryId, value);
          }}
          onKeyDown={checkPostCodes}
          mb={marginBottom}
          isVerify={zipPostalCodeVerify}
          isVerifyIcon={isVerifyIcon}
          required={required}
          loading={loading}
        />
      </Grid>
    </Fragment>
  );
};

export default WithoutLoginzipVerification;
