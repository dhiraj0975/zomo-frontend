// Libraries
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { MobileDatePicker } from '@mui/x-date-pickers/MobileDatePicker';

// Common Components
import { InputStyled, DateTimePicker } from '@/styles/common';

// Utils
import {
  DATE_FORMATE,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import { useTranslation } from '@/contexts/LangContext';
import IconButton from '@mui/material/IconButton';
import useMediaQuery from '@mui/material/useMediaQuery';
import CloseIcon from '@mui/icons-material/Close';
import { useEffect, useState } from 'react';

const BoxStyled: any = styled(Box, {
  shouldForwardProp: (prop) => !['marginBottom', 'fillColor'].includes(prop),
})`
  ${(props: any) => DateTimePicker(props)};
`;

const TextFieldWrapper = styled(MobileDatePicker, {
  shouldForwardProp: (prop) =>
    !['backgroundColor', 'borderColor'].includes(prop),
})`
  ${(props: any) => InputStyled(props)};

  .MuiInputBase-root.MuiOutlinedInput-root {
    height: ${({ height }: any) => height || 56}px;
  }

  .MuiPickersOutlinedInput-root {
    height: ${({ height }: any) => height || 56}px;
  }

  .MuiInputBase-root {
    pointer-events: none;
  }

  .MuiButtonBase-root {
    pointer-events: auto;
  }

  svg {
    fill: ${({ disabled, iconColor }: any) =>
      disabled
        ? 'var(--field-disabled-text-color)'
        : iconColor || 'var(--icon-color)'} !important;
  }
`;

const TextFieldStyled = ({
  formik,
  name,
  value,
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
  onBlur,
  onOpen,
  disablePast,
  disableFuture,
  disableClearable,
  required,
  hideErrorMessage,
  width,
  fieldError,
  fieldTouched,
  lineHeight,
  maxWidth,
  minDate,
  maxDate,
  textColor,
  iconColor,
  ltop,
  sx,
  capitalizeLabel,
}: any) => {
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const [startOpen, setStartOpen] = useState(false);

  useEffect(() => {
    if (startOpen) {
      onOpen && onOpen();
    }
  }, [startOpen]);

  const { t } = useTranslation();
  const showError =
    (fieldTouched && fieldError) ||
    (formik.touched[name] && formik.errors[name]);
  return (
    <Stack sx={{ ...sx, width: width || '100%' }} maxWidth={maxWidth}>
      <BoxStyled marginBottom={showError && !hideErrorMessage ? 2 : mb}>
        <TextFieldWrapper
          {...formik.getFieldProps(name)}
          type={type}
          name={name}
          value={value || formik?.values[name] || NULL}
          format={DATE_FORMATE.MM_DD_YYYY}
          onChange={(value: any) => {
            name && formik?.setFieldValue(name, value);
            onChange && onChange(value);
          }}
          onAccept={(value: any) => {
            onBlur && onBlur(value);
          }}
          clearText='Clear'
          views={['year', 'month', 'day']}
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
          ltop={isMobile ? '-6px' : ltop || 0}
          backgroundColor={backgroundColor}
          textColor={textColor}
          iconColor={iconColor}
          mb={showError ? 2 : mb}
          onKeyDown={onKeyDown}
          minDate={minDate}
          maxDate={maxDate}
          lineHeight={lineHeight}
          borderColor={borderColor}
          radius={radius}
          onMouseDown={onMouseDown}
          disablePast={disablePast}
          disableFuture={disableFuture}
          disabled={disabled}
          height={isMobile ? 43 : height}
          open={startOpen}
          onOpen={() => {
            if (disabled) return;
            setStartOpen(true);
          }}
          onClose={() => setStartOpen(false)}
          slotProps={{
            textField: {
              InputProps: {
                sx: {
                  ...(capitalizeLabel && {
                    '& .MuiInputLabel-root': {
                      textTransform: 'capitalize',
                    },
                  }),
                  '&& span': {
                    backgroundColor: 'transparent', // Remove background color
                    '&::selection': {
                      background: 'transparent', // Hide text selection background
                      color: 'var(--body-text-color)',
                    },
                  },
                },
              },
              onKeyDown: (e: any) => {
                e.preventDefault();
              },
              onClick: () => {
                if (disabled) return;
                setStartOpen(true);
              },
            },
            actionBar: {
              actions: ['accept'],
            },
          }}
        />
        {!disabled &&
          !required &&
          !disableClearable &&
          (value || formik?.values[name]) && (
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

export default TextFieldStyled;
