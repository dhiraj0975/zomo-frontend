// Libraries
import { useEffect, useState } from 'react';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import { MobileDatePicker } from '@mui/x-date-pickers/MobileDatePicker';

// Common Components
import { DateTimePicker } from '@/styles/common';
import Label from '@/components/Input/label';

// Utils
import { DATE_FORMATE, INPUT_SIZE, NULL } from '@common/constants/defaults';

// Icons
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';

const BoxStyled = styled(Box)`
  ${(props: any) => DateTimePicker(props)};
`;

const TextFieldWrapper = styled(MobileDatePicker, {
  shouldForwardProp: (prop) =>
    !['backgroundColor', 'borderColor'].includes(prop),
})`
  .MuiPickersOutlinedInput-root {
    height: ${({ height }: any) => height || INPUT_SIZE}px;
    border-radius: ${({ radius }: any) => radius || 6}px;
    font-size: 14px;
    font-weight: 500;
    color: ${({ error, textColor }: any) =>
      error
        ? 'var(--color-text-error)'
        : textColor || 'var(--color-input-text-border)'};
    width: 100%;
    padding: ${({ padding }: any) => padding || '16px'};
    font-family: unset;
  }

  .MuiPickersOutlinedInput-notchedOutline,
  .MuiPickersInputBase-root.MuiPickersOutlinedInput-root.Mui-focused
    .MuiPickersOutlinedInput-notchedOutline {
    border-color: ${({ error, borderColor }: any) =>
      error
        ? 'var(--color-text-error)'
        : borderColor || 'var(--color-input-text-border)'} !important;
    border-width: 1px !important;
  }

  .MuiPickersInputBase-root.MuiPickersOutlinedInput-root:hover
    .MuiPickersOutlinedInput-notchedOutline,
  .MuiPickersOutlinedInput-root.Mui-focused:not(.Mui-error)
    .MuiPickersOutlinedInput-notchedOutline {
    border-color: ${({ error, borderColor }: any) =>
      error
        ? 'var(--color-text-error)'
        : borderColor || 'var(--color-common-border-focused)'} !important;
    border-width: 1px !important;
  }

  svg {
    fill: ${({ iconColor }: any) =>
      iconColor || 'var(--color-icon-button-svg)'};
  }
`;

const TextFieldStyled = ({
  formik,
  name,
  value,
  onChange,
  placeHolder,
  backgroundColor,
  onKeyDown,
  disabled,
  borderColor,
  height,
  marginBottom,
  radius,
  label,
  onAccept,
  onMouseDown,
  minDate,
  maxDate,
  disablePast,
  disableFuture,
  disableClearable,
  width,
  required,
  hideErrorMessage,
  fieldTouched,
  fieldError,
}: any) => {
  const [openPicker, setOpenPicker] = useState(false);

  const showError =
    (fieldTouched && fieldError) ||
    (formik?.touched[name] && formik?.errors[name]);

  useEffect(() => {
    const selector = `[name="${name}"]`;
    const inputElement: any = document.querySelector(selector) as HTMLElement;
    if (inputElement) {
      inputElement.placeholder = placeHolder || DATE_FORMATE.MM_DD_YYYY;
    }
  }, [name, placeHolder]);

  return (
    <Stack width={width || '100%'}>
      {label && <Label labelName={label} required={required} />}
      <BoxStyled
        marginBottom={showError && !hideErrorMessage ? 2 : marginBottom}
        className='date-picker-wrapper'
      >
        <TextFieldWrapper
          {...formik?.getFieldProps(name)}
          open={openPicker}
          onOpen={() => setOpenPicker(true)}
          onClose={() => setOpenPicker(false)}
          slotProps={{
            field: {
              InputProps: {
                sx: {
                  '&& span': {
                    backgroundColor: 'var(--color-transparent)', // Remove background color
                    '&::selection': {
                      background: 'var(--color-transparent)', // Hide text selection background
                      color: showError
                        ? 'var(--color-text-error)'
                        : borderColor || 'var(--color-input-text-border)',
                    },
                  },
                },
              },
              onKeyDown: (e: any) => {
                e.preventDefault();
              },
              onClick: () => {
                setOpenPicker(true);
              },
            },
          }}
          name={name}
          value={value || formik?.values[name] || NULL}
          format={DATE_FORMATE.MM_DD_YYYY}
          onChange={(value: any) => {
            if (name) formik?.setFieldValue?.(name, value);
            onChange?.(value);
          }}
          onAccept={() => onAccept?.()}
          error={showError ? true : false}
          views={['year', 'month', 'day']}
          placeholder={placeHolder}
          clearText='Clear'
          variant='outlined'
          backgroundColor={backgroundColor}
          onKeyDown={onKeyDown}
          borderColor={borderColor}
          radius={radius}
          onMouseDown={onMouseDown}
          minDate={minDate}
          maxDate={maxDate}
          disablePast={disablePast}
          disableFuture={disableFuture}
          disabled={disabled}
          height={height}
          InputProps={{
            style: {
              borderRadius: radius || 6,
              backgroundColor: `${
                backgroundColor
                  ? backgroundColor
                  : disabled
                  ? 'var(--color-button-background-secondary)'
                  : 'var(--color-input-background)'
              }`,
              height: height || INPUT_SIZE,
            },
          }}
        />
        {!disableClearable && (value || formik?.values[name]) && (
          <IconButton
            className='clear-icon'
            aria-label='clear'
            onClick={() => {
              name && formik?.setFieldValue(name, NULL);
              onChange && onChange(NULL);
            }}
          >
            <CloseIcon />
          </IconButton>
        )}
      </BoxStyled>
      {showError && !hideErrorMessage && (
        <Typography marginBottom={0.625} color='var(--color-text-error)'>
          {fieldError || formik?.errors[name]}
        </Typography>
      )}
    </Stack>
  );
};

export default TextFieldStyled;
