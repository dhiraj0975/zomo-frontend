// Libraries
import { useRef } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _debounce from 'lodash/debounce';

// Common Components
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';

// Utils
import { EMPTY_STRING } from '@common/constants/defaults';
import { useServerToast } from '@/utils/serverError';
import { countryList } from '@common/mocks/defaults';

// API
import { useApiQueries } from '@/api';

const ZipPostalCodeVerification = ({
  formik,
  label,
  countryLabel,
  stateLabel,
  cityLabel,
  countryId,
  countryFieldName,
  stateFieldName,
  stateCodeFieldName,
  cityFieldName,
  zipPostalCodeFieldName,
  zipPostalCodeVerify,
  setZipPostalCodeVerify,
  marginBottom,
}: any) => {
  const { getOneQuery } = useApiQueries();

  const serverErrorToast = useServerToast();

  const delayedQuery = useRef(
    _debounce(
      (countryId: string, zip: string) => findPostCodes(countryId, zip),
      1000
    )
  ).current;

  const findPostCodes = async (countryId: string, zip: string) => {
    try {
      const response: any = await getOneQuery('/postcodes/find', {
        country: countryId,
        postcode: zip,
      });
      if (response?.data?.data) {
        setZipPostalCodeVerify(true);
        formik.setFieldTouched(zipPostalCodeFieldName, false);
        formik.setFieldValue(
          stateFieldName,
          response?.data?.data?.state || EMPTY_STRING
        );
        formik.setFieldValue(
          stateCodeFieldName,
          response?.data?.data?.statecode || EMPTY_STRING
        );
        formik.setFieldValue(
          cityFieldName,
          response?.data?.data?.city || EMPTY_STRING
        );
        return;
      }
      setZipPostalCodeVerify(false);
      formik.setFieldTouched(zipPostalCodeFieldName, true);
    } catch (error) {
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

  return (
    <Box>
      <Grid container columnSpacing={2.5}>
        <Grid size={{ xs: 12, sm: 4, md: 4 }}>
          <SelectBox
            list={countryList}
            formik={formik}
            name={countryFieldName}
            label={countryLabel}
            onChange={() => {
              formik.setFieldValue(zipPostalCodeFieldName, EMPTY_STRING);
              formik.setFieldValue(stateFieldName, EMPTY_STRING);
              formik.setFieldValue(stateCodeFieldName, EMPTY_STRING);
              formik.setFieldValue(cityFieldName, EMPTY_STRING);
              setZipPostalCodeVerify(false);
            }}
            optionKey='name'
            marginBottom={15}
            disableClearable
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 4, md: 4 }}>
          <Input
            formik={formik}
            type='text'
            name={stateFieldName}
            label={stateLabel}
            marginBottom={15}
            disabled
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 4, md: 4 }}>
          <Input
            formik={formik}
            type='text'
            name={cityFieldName}
            label={cityLabel}
            marginBottom={15}
            disabled
          />
        </Grid>
      </Grid>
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
        marginBottom={marginBottom}
        isVerify={zipPostalCodeVerify}
        isVerifyIcon
        required
      />
    </Box>
  );
};

export default ZipPostalCodeVerification;
