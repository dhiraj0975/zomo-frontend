// Libraries
'use client';

import styled from '@emotion/styled';
import TextField from '@mui/material/TextField';
import clsx from 'clsx';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import InputAdornment from '@mui/material/InputAdornment';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { EMPTY_STRING } from '@common/constants/defaults';
import { useTranslation } from '@/contexts/LangContext';

const TextFieldWrapper: any = styled(TextField, {
  shouldForwardProp: (prop) =>
    ![
      'height',
      'width',
      'minwidth',
      'radius',
      'left',
      'top',
      'right',
      'bottom',
      'backgroundColor',
      'error',
      'borderColor',
    ].includes(prop),
})`
  .MuiInputBase-root {
    height: ${({ height }: any) => height};
    width: ${({ width }: any) => width || 'min-content'};
    max-width: ${({ width }: any) => width || '180px'};
    min-width: ${({ minwidth }: any) => minwidth || '125px'};
    border-radius: ${({ radius }: any) => radius || '15px'};
    position: absolute;
    left: ${({ left }: any) => left};
    top: ${({ top }: any) => top};
    right: ${({ right }: any) => right};
    bottom: ${({ bottom }: any) => bottom};
    background-color: ${({ backgroundColor }: any) =>
      backgroundColor || ' var(--card-background-color) !important'};

    .MuiInputAdornment-root {
      margin-left: 0;
      margin-right: 0;
    }
  }
  /* For WebKit-based browsers (Chrome, Safari) */
  input[type='number']::-webkit-inner-spin-button,
  input[type='number']::-webkit-outer-spin-button {
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    margin: 0;
  }

  /* For Firefox */
  input[type='number'] {
    -moz-appearance: textfield;
    appearance: textfield; /* Ensure compatibility with other browsers as well */
  }

  .MuiInputBase-root.MuiOutlinedInput-root {
    color: ${({ error }: any) =>
      error ? 'var(--error-text-color)' : 'var(--input-text-color)'};
    padding-right: 6px;
    padding-left: 4px;

    .MuiOutlinedInput-notchedOutline {
      box-shadow: 0px 4px 4px -1px #00000014;
      border-color: ${({ error }: any) =>
        error ? 'var(--error-text-color)' : 'var(--transparent)'};
    }
  }
  .MuiInputBase-root.MuiOutlinedInput-root.Mui-focused
    .MuiOutlinedInput-notchedOutline {
    border-color: ${({ borderColor, error }: any) =>
      error
        ? 'var(--error-text-color)'
        : borderColor || 'var(--primary-button-background-color)'};
  }

  .MuiInputBase-inputAdornedStart {
    padding: 8px 8px;
    padding-left: 0px;
  }
  .MuiInputBase-inputAdornedEnd {
    padding-right: 0px;
  }
`;

const isNegativeValue = (value: string) => {
  return parseFloat(value) < 0;
};

const FloatInput = ({
  left,
  right,
  formik,
  bottom,
  value,
  minwidth,
  name,
  required,
  icon = true,
  onClick,
  type,
  maxLength,
  mt,
  ltop,
  mr,
  multiline,
  onKeyDown,
  maxRows,
  rows,
  onMouseDown,
  isPassword,
  isVerify,
  isVerifyIcon,
  minValue,
  maxValue,
  showStartIcon,
  showEndIcon,
  fieldTouched,
  fieldError,
  maxWidth,
  helperText,
  amount,
  textColor,
  variant = 'outlined',
  step,
  className,
  loading,
  label,
  placeHolder,
  onChange,
  onBlur,
  width,
  height,
  radius,
  backgroundColor,
  borderColor,
  disabled,
  mb,
  top,
}: any) => {
  const { t } = useTranslation();
  const showError = formik.touched[name] && formik.errors[name];

  const handleChange = (event: any) => {
    const value = event.target.value;
    if (!isNegativeValue(value)) {
      formik.setFieldValue(name, value);
      onChange && onChange(value);
    }
  };

  const checkNumberInputValidation = (event: any) => {
    if (type !== 'number') return;

    const value = event.target.value;

    // Allow empty value first
    if (value === EMPTY_STRING) {
      return (event.target.value = EMPTY_STRING);
    }

    const numericValue = Number(value);

    // Check both minValue and maxValue
    if (maxValue && minValue) {
      return (event.target.value =
        numericValue <= maxValue && numericValue >= minValue
          ? value
          : formik?.values[name]);
    }

    // Check only maxValue
    if (maxValue) {
      return (event.target.value =
        numericValue <= maxValue ? value : formik?.values[name]);
    }

    // Check only minValue
    if (minValue) {
      return (event.target.value =
        numericValue >= minValue ? value : formik?.values[name]);
    }

    // Check maxLength, if provided
    if (maxLength) {
      return (event.target.value = value.slice(0, maxLength));
    }
  };

  return (
    <Stack mb={showError ? 1 : mb}>
      <TextFieldWrapper
        {...formik.getFieldProps(name)}
        className={clsx(formik?.values[name] && 'fill')}
        type={type}
        name={name}
        label={t(label)}
        placeholder={t(placeHolder)}
        error={showError ? true : false}
        variant='outlined'
        onBlur={onBlur}
        minwidth={minwidth}
        left={left}
        right={right}
        top={top}
        value={value || formik?.values[name] || EMPTY_STRING}
        bottom={bottom}
        width={width}
        radius={radius}
        backgroundColor={backgroundColor}
        height={height}
        borderColor={borderColor}
        onChange={handleChange}
        disabled={disabled}
        onInput={checkNumberInputValidation}
        onClick={onClick}
        autoComplete='off'
        size='small'
        InputLabelProps={{
          shrink: false,
        }}
        slotProps={{
          input: {
            endAdornment: icon ? (
              <InputAdornment position='end'>
                <ChevronRightIcon sx={{ color: 'var(--icon-color)' }} />
              </InputAdornment>
            ) : null,
            startAdornment: showStartIcon ? (
              <InputAdornment position='start'>
                <ChevronLeftIcon sx={{ color: 'var(--icon-color)' }} />
              </InputAdornment>
            ) : null,
          },
        }}
      />
      {showError && (
        <Typography
          variant='caption'
          mt={'3px'}
          color='var(--error-text-color)'
        >
          {t(formik.errors[name])}
        </Typography>
      )}
    </Stack>
  );
};

export default FloatInput;
