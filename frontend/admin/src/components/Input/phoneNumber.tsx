// Libraries
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// Common Components
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import Label from '@/components/Input/label';

// Utils
import { COUNTRIES } from './mockData';

const PhoneNumber = ({
  formik,
  phoneNumberLabel,
  countryCodeFieldName,
  phoneNumberFieldName,
  required,
  marginBottom,
}: any) => {
  const showError =
    formik.touched[phoneNumberFieldName] && formik.errors[phoneNumberFieldName];

  return (
    <Box marginBottom={showError ? 0 : marginBottom || 0}>
      {phoneNumberLabel && (
        <Label labelName={phoneNumberLabel} required={required} />
      )}
      <Stack direction='row' alignItems='center' spacing={1}>
        <SelectBox
          list={COUNTRIES}
          formik={formik}
          name={countryCodeFieldName}
          optionKey='title'
          disableClearable
          width={150}
        />
        <Input
          formik={formik}
          type='number'
          name={phoneNumberFieldName}
          maxLength={10}
          hideErrorMessage
        />
      </Stack>
      {showError && (
        <Typography
          marginTop={0.25}
          marginBottom={0.625}
          color='var(--color-text-error)'
        >
          {formik.errors[phoneNumberFieldName]}
        </Typography>
      )}
    </Box>
  );
};

export default PhoneNumber;
