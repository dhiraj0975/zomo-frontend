// Libraries
import { useState } from 'react';
import styled from '@emotion/styled';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Stack from '@mui/material/Stack';
import clsx from 'clsx';
import _size from 'lodash/size';
import _trim from 'lodash/trim';
import _lowerCase from 'lodash/lowerCase';

// Common Components
import { InputStyled } from '@/styles/common';
import Label from '@/components/Input/label';

// Utils
import {
  EMPTY_STRING,
  INPUT_SIZE,
  UNDEFINED,
} from '@common/constants/defaults';
import { formatCurrency } from '@common/helpers/setCurrency';
import { useErrorToast } from '@/utils/serverError';

// Icons
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import CancelIcon from '@mui/icons-material/Cancel';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ContentCopyOutlinedIcon from '@mui/icons-material/ContentCopyOutlined';

const CheckCircleIconStyled = styled(CheckCircleIcon)`
  fill: var(--color-icon-check) !important;
  cursor: pointer;
`;

const CancelIconStyled = styled(CancelIcon)`
  fill: var(--color-text-error) !important;
  cursor: pointer;
`;

const InputAdornmentStyled = styled(InputAdornment)`
  color: var(--color-input-text-placeholder);
`;

const TextFieldWrapper: any = styled(TextField, {
  shouldForwardProp: (prop) =>
    ![
      'backgroundColor',
      'borderColor',
      'textColor',
      'iconColor',
      'marginBottom',
      'error',
    ].includes(prop),
})`
  ${(props: any) => InputStyled(props)};

  &&.password {
    .MuiInputBase-root.MuiOutlinedInput-root {
      font-size: ${({ type }: any) => (type === 'password' ? 25 : 14)}px;
    }
  }
`;

const TextFieldStyled = ({
  formik,
  type,
  name,
  value,
  onChange,
  placeHolder,
  backgroundColor,
  borderColor,
  textColor,
  iconColor,
  padding,
  onKeyDown,
  onBlur,
  multiline,
  maxRows,
  height,
  radius,
  label,
  onMouseDown,
  isPassword,
  isCopy,
  isVerify,
  isVerifyIcon,
  required,
  width,
  minWidth,
  amount,
  infoButtonContent,
  showStartIcon,
  showEndIcon,
  maxLength,
  minValue,
  maxValue,
  disabled,
  hideErrorMessage,
  fieldTouched,
  fieldError,
  note,
  marginBottom,
}: any) => {
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const showError =
    (fieldTouched && fieldError) ||
    (formik?.touched[name] && formik?.errors[name]);

  const [showPassword, setShowPassword] = useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleMouseDownPassword = (event: any) => {
    event.preventDefault();
  };

  const contentCopy = () => {
    let content = value || formik?.values[name] || EMPTY_STRING;
    navigator.clipboard
      .writeText(content)
      .then(() => {
        successToast(`${isCopy} has been copied successfully.`);
      })
      .catch((err) => {
        errorToast(`Failed to copy ${_lowerCase(isCopy)}.`);
      });
  };

  const endAdornment = () => {
    if (isPassword) {
      return (
        <InputAdornment position='end'>
          <IconButton
            aria-label='toggle password visibility'
            onClick={handleClickShowPassword}
            onMouseDown={handleMouseDownPassword}
            edge='end'
          >
            {showPassword ? <VisibilityOff /> : <Visibility />}
          </IconButton>
        </InputAdornment>
      );
    }
    if (isVerifyIcon) {
      let content = value || formik?.values[name] || EMPTY_STRING;
      return (
        content && (
          <Tooltip
            id='common-tooltip'
            placement='top'
            title={
              <Typography
                color={
                  isVerify
                    ? 'var(--color-text-success)'
                    : 'var(--color-text-error)'
                }
              >
                {isVerify ? 'Verified' : 'Rejected'}
              </Typography>
            }
          >
            {isVerify ? <CheckCircleIconStyled /> : <CancelIconStyled />}
          </Tooltip>
        )
      );
    }
    if (isCopy) {
      let content = value || formik?.values[name] || EMPTY_STRING;
      return (
        <InputAdornment position='end' disablePointerEvents={!content}>
          <IconButton
            aria-label='toggle password visibility'
            onClick={contentCopy}
            edge='end'
          >
            <ContentCopyOutlinedIcon />
          </IconButton>
        </InputAdornment>
      );
    }
    if (showEndIcon) {
      return showEndIcon;
    }
  };

  const checkNumberInputValidation = (event: any) => {
    if (type !== 'number') return;

    const value = event.target.value;

    // allow empty while typing
    if (value === EMPTY_STRING) return;

    // allow only numeric + decimal typing
    if (!/^\d*\.?\d*$/.test(value)) {
      event.target.value = formik?.values[name] ?? EMPTY_STRING;
      return;
    }

    const numericValue = Number(value);

    // allow incomplete decimals like "0."
    if (Number.isNaN(numericValue)) return;

    // enforce max immediately
    if (
      maxValue !== UNDEFINED &&
      maxValue !== EMPTY_STRING &&
      numericValue > maxValue
    ) {
      event.target.value = formik?.values[name] ?? EMPTY_STRING;
      return;
    }

    // enforce min ONLY when value length is sufficient
    if (
      minValue !== UNDEFINED &&
      minValue !== EMPTY_STRING &&
      value.length >= String(minValue).length &&
      numericValue < minValue
    ) {
      return (event.target.value = formik?.values[name] ?? EMPTY_STRING);
    }

    // Check maxLength, if provided
    if (maxLength) {
      return (event.target.value = value.slice(0, maxLength));
    }
  };

  const handleOnChange = (event: any) => {
    let value = event.target.value;
    if (amount) {
      return formatCurrency(value);
    }
    return _size(_trim(value)) > 0 ? value : EMPTY_STRING;
  };

  return (
    <Stack width={width || '100%'} minWidth={minWidth || 'auto'}>
      {label && (
        <Label
          labelName={label}
          required={required}
          infoButtonContent={infoButtonContent}
        />
      )}
      <TextFieldWrapper
        {...formik?.getFieldProps(name)}
        className={clsx(isPassword && 'password')}
        type={showPassword ? 'text' : type}
        name={name}
        value={value || formik?.values[name] || EMPTY_STRING}
        error={showError ? true : UNDEFINED}
        placeholder={placeHolder}
        variant='outlined'
        backgroundColor={backgroundColor}
        borderColor={borderColor}
        textColor={textColor}
        iconColor={iconColor}
        padding={padding}
        marginBottom={
          showError && !hideErrorMessage ? 2 : note ? 5 : marginBottom
        }
        multiline={multiline}
        onKeyDown={onKeyDown}
        onBlur={onBlur}
        maxRows={maxRows}
        radius={radius}
        onMouseDown={onMouseDown}
        disabled={disabled}
        autoComplete='off'
        onChange={(event: any) => {
          const value = handleOnChange(event);
          if (name) formik?.setFieldValue?.(name, value);
          onChange?.(value);
        }}
        onInput={checkNumberInputValidation}
        inputProps={{
          maxLength: maxLength,
        }}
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
            alignItems: type === 'textarea' ? 'flex-start' : 'center',
            whiteSpace: 'nowrap',
          },
          startAdornment: showStartIcon && (
            <InputAdornmentStyled position='start'>
              {showStartIcon}
            </InputAdornmentStyled>
          ),
          endAdornment: endAdornment(),
        }}
      />
      {note && (
        <Typography marginBottom={showError ? 0.25 : marginBottom / 8}>
          {note}
        </Typography>
      )}
      {showError && !hideErrorMessage && (
        <Typography marginBottom={0.625} color='var(--color-text-error)'>
          {fieldError || formik?.errors[name]}
        </Typography>
      )}
    </Stack>
  );
};

export default TextFieldStyled;
