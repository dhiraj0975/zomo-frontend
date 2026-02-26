// Libraries
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import moment from 'moment-timezone';
import useMediaQuery from '@mui/material/useMediaQuery';

// Common Components
import { InputStyled } from '@/styles/common';

// Utils
import { useTranslation } from '@/contexts/LangContext';
import { DateTimePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';
import { SCREEN_SOLUTION } from '@common/constants/defaults';

const StyledDateTimePicker: any = styled(DateTimePicker)`
  ${(props) => InputStyled(props)};

  .MuiInputBase-root.MuiOutlinedInput-root {
    height: ${({ height }: any) => height || 56}px;
  }

  .MuiPickersOutlinedInput-root {
    height: ${({ height }: any) => height || 56}px;
  }
`;

moment.tz.setDefault('UTC');

// for use this component you have to use dayjs for date time formate with timezone and utc
const DateTimePickerStyled = ({
  formik,
  name,
  type,
  placeHolder,
  backgroundColor,
  onKeyDown,
  disabled,
  borderColor,
  height,
  mb,
  radius,
  label,
  onMouseDown,
  onChange,
  disablePast,
  disableFuture,
  required,
  width,
  fieldError,
  fieldTouched,
  maxWidth,
  minDate,
  timezone,
  ltop,
}: any) => {
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

  const { t } = useTranslation();
  const showError =
    (fieldTouched && fieldError) ||
    (formik.touched[name] && formik.errors[name]);
  return (
    <Stack sx={{ width: width || '100%' }} maxWidth={maxWidth}>
      <LocalizationProvider
        dateAdapter={AdapterMoment}
        dateLibInstance={moment}
      >
        <StyledDateTimePicker
          {...formik.getFieldProps(name)}
          type={type}
          name={name}
          timezone={timezone || 'UTC'}
          format={'MMM Do YYYY, h:mm a'}
          onChange={(value: any) => {
            formik.setFieldValue(name, moment.tz(value, timezone));
            onChange && onChange(moment.tz(value, timezone));
          }}
          error={showError ? true : false}
          placeholder={placeHolder}
          variant='outlined'
          label={
            label && (
              <Box display={'inline-flex'} gap={'2px'}>
                {t(label)}
                {required ? (
                  <Typography variant='caption' color='var(--error-text-color)'>
                    *
                  </Typography>
                ) : (
                  ''
                )}
              </Box>
            )
          }
          backgroundColor={backgroundColor}
          mb={showError ? 2 : mb}
          onKeyDown={onKeyDown}
          minDate={minDate}
          borderColor={borderColor}
          radius={radius}
          onMouseDown={onMouseDown}
          disablePast={disablePast}
          disableFuture={disableFuture}
          disabled={disabled}
          ltop={isMobile ? '-6px' : ltop || 0}
          height={isMobile ? 43 : height}
          slotProps={{
            input: {
              style: {
                borderRadius: radius || 6,
                backgroundColor: `${
                  backgroundColor
                    ? backgroundColor
                    : disabled
                    ? 'var(--secondary-button-background-color)'
                    : 'var(--input-background-color)'
                }`,
              },
            },
          }}
        />
      </LocalizationProvider>

      {showError && (
        <Typography
          variant='caption'
          mb={'5px'}
          color='var(--error-text-color)'
        >
          {t(fieldError || formik.errors[name])}
        </Typography>
      )}
    </Stack>
  );
};

export default DateTimePickerStyled;
