// Libraries
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { MobileTimePicker } from '@mui/x-date-pickers/MobileTimePicker';

// Common Components
import { InputStyled, DateTimePicker } from '@/styles/common';

// Utils
import {
  TIME_FORMATE,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';

// Icons
import IconButton from '@mui/material/IconButton';
import Schedule from '@mui/icons-material/ScheduleOutlined';
import CloseIcon from '@mui/icons-material/Close';
import { useTranslation } from '@/contexts/LangContext';

const BoxStyled = styled(Box)`
  ${(props) => DateTimePicker(props)}
`;

const TextFieldWrapper: any = styled(MobileTimePicker)`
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
`;

const TimePicker = ({
  formik,
  name,
  value,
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
  disablePast,
  disableFuture,
  disableClearable,
  width,
  required,
  fieldTouched,
  fieldError,
  maxWidth,
  ltop,
  onChange,
  onBlur,
}: any) => {
  const { t } = useTranslation();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

  const showError =
    (fieldTouched && fieldError) ||
    (formik.touched[name] && formik.errors[name]);

  return (
    <Stack sx={{ width: width || '100%' }} maxWidth={maxWidth}>
      <BoxStyled
        mb={showError ? 2 : mb}
        sx={{
          '.MuiFormControl-root': {
            width: '100%',
          },
        }}
      >
        <TextFieldWrapper
          {...formik.getFieldProps(name)}
          name={name}
          value={value || formik?.values[name] || NULL}
          format={TIME_FORMATE.HH_MM_A}
          onChange={(value: any) => {
            formik.setFieldValue(name, value);
            onChange && onChange(value);
          }}
          onAccept={(value: any) => {
            onBlur && onBlur(value);
          }}
          error={showError ? true : false}
          placeholder={placeHolder}
          clearText='Clear'
          variant='outlined'
          backgroundColor={backgroundColor}
          onKeyDown={onKeyDown}
          borderColor={borderColor}
          radius={radius}
          onMouseDown={onMouseDown}
          disablePast={disablePast}
          disableFuture={disableFuture}
          disabled={disabled}
          ltop={isMobile ? '-6px' : ltop || 0}
          height={isMobile ? 43 : height}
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
        {!disableClearable && (value || formik?.values[name]) && (
          <IconButton
            className='clear-icon'
            aria-label='clear'
            onClick={() => formik.setFieldValue(name, NULL)}
          >
            <CloseIcon />
          </IconButton>
        )}
      </BoxStyled>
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

export default TimePicker;
