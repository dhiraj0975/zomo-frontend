// Libraries
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import useMediaQuery from '@mui/material/useMediaQuery';

// Common Components
import { InputStyled } from '@/styles/common';

// Utils
import { NULL, SCREEN_SOLUTION } from '@common/constants/defaults';

// Icons
import { LocalizationProvider, TimeField } from '@mui/x-date-pickers';
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';
import Typography from '@mui/material/Typography';

const TextFieldWrapper: any = styled(TimeField, {
  shouldForwardProp: (prop) =>
    !['backgroundColor', 'clearText', 'borderColor'].includes(prop),
})`
  ${(props) => InputStyled(props)};

  .MuiInputBase-root.MuiOutlinedInput-root {
    height: ${({ height }: any) => height || 56}px;
  }

  .MuiInputBase-root {
    pointer-events: none;
  }

  .MuiButtonBase-root {
    pointer-events: auto;
  }

  .MuiPickersOutlinedInput-root {
    height: ${({ height }: any) => height || 56}px;
  }
  .MuiPickersOutlinedInput-root {
    height: ${({ height }: any) => height || 56}px;
  }
`;

const HourPicker = ({
  formik,
  name,
  value,
  onChange,
  placeHolder,
  backgroundColor,
  disabled,
  borderColor,
  height,
  mb,
  radius,
  label,
  width,
  required,
  fieldTouched,
  fieldError,
  maxWidth,
  ltop,
}: any) => {
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

  const showError =
    (fieldTouched && fieldError) ||
    (formik.touched[name] && formik.errors[name]);

  return (
    <Stack sx={{ width: width || '100%' }} maxWidth={maxWidth}>
      <Box mb={mb}>
        <LocalizationProvider dateAdapter={AdapterMoment}>
          <TextFieldWrapper
            ampm={false}
            {...formik.getFieldProps(name)}
            name={name}
            value={value || formik?.values[name] || NULL}
            onChange={(value: any) => {
              formik.setFieldValue(name, value);
              onChange && onChange(value);
            }}
            error={showError ? true : false}
            placeholder={placeHolder}
            variant='outlined'
            backgroundColor={backgroundColor}
            borderColor={borderColor}
            radius={radius}
            ltop={isMobile ? '-6px' : ltop || 0}
            height={isMobile ? 43 : height}
            label={
              label && (
                <Box display={'inline-flex'} gap={'2px'}>
                  {label}
                  {required ? (
                    <Typography
                      variant='caption'
                      color='var(--error-text-color)'
                    >
                      *
                    </Typography>
                  ) : (
                    ''
                  )}
                </Box>
              )
            }
            InputProps={{
              sx: {
                borderRadius: radius || 6,
                backgroundColor: `${
                  backgroundColor
                    ? backgroundColor
                    : disabled
                    ? 'var(--secondary-button-background-color)'
                    : 'var(--input-background-color)'
                }`,
                height: height || 56,
              },
            }}
          />
        </LocalizationProvider>
      </Box>
      {showError && (
        <Typography
          variant='caption'
          mb={'5px'}
          color='var(--error-text-color)'
        >
          {fieldError || formik.errors[name]}
        </Typography>
      )}
    </Stack>
  );
};

export default HourPicker;
