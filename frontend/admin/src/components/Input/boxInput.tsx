// Libraries
import { useState } from 'react';
import styled from '@emotion/styled';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import InputAdornment from '@mui/material/InputAdornment';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import clsx from 'clsx';

// Common Components
import { Placeholder } from '@/styles/common';

// Utils
import { UNDEFINED } from '@common/constants/defaults';

// Icons
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

const BoxInputStyled: any = styled(Box, {
  shouldForwardProp: (prop) => !['marginBottom', 'error'].includes(prop),
})`
  border-radius: 12px;
  border: 1px solid var(--color-login-input-border);
  border-color: ${({ error }: any) =>
    error ? 'var(--color-text-error)' : 'var(--color-login-input-border)'};
  width: 100%;
  height: 66px;
  display: flex;
  align-items: center;
  background-color: var(--color-login-input-background);

  @media (max-width: 576px) {
    height: 57px;
  }

  .icon {
    height: 100%;
    width: 65px;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;

    .MuiDivider-root {
      position: absolute;
      right: 0;
      top: 4px;
      height: 88%;
      padding: 0;
      border-color: ${({ error }: any) =>
        error ? 'var(--color-text-error)' : 'var(--color-login-input-border)'};

      @media (max-width: 576px) {
        top: 3px;
      }
    }
  }

  svg {
    fill: var(--color-white);
  }
`;

const TextFieldWrapper: any = styled(TextField, {
  shouldForwardProp: (prop) => !['error'].includes(prop),
})`
  margin-bottom: ${({ marginBottom }: any) => marginBottom || 0};

  .MuiInputBase-input {
    &:-webkit-autofill {
      box-shadow: 0 0 0 100px var(--color-login-input-background) inset !important;
      -webkit-box-shadow: 0 0 0 100px var(--color-login-input-background) inset !important;
      -webkit-text-fill-color: var(--color-white) !important;
      margin: 9px 0px;
      max-height: 10px;
    }

    &:-internal-autofill-selected {
      appearance: menulist-button;
      background-image: none !important;
      background-color: light-dark(
        var(--color-login-input-background),
        var(--color-login-input-background)
      ) !important;
      color: fieldtext !important;
    }
  }

  &&.MuiFormControl-root.MuiTextField-root {
    width: 100%;
  }

  .MuiFormLabel-root.MuiInputLabel-root.Mui-focused {
    margin-top: 15px;
  }

  .MuiInputBase-input.MuiOutlinedInput-input:focus {
    padding-top: 20px;
  }

  &&.fill.MuiFormControl-root.MuiTextField-root {
    .MuiFormLabel-root.MuiInputLabel-root {
      margin-top: 18px;
    }

    .MuiInputBase-input.MuiOutlinedInput-input {
      padding-top: 25px;
    }
  }

  .MuiButtonBase-root.MuiIconButton-root {
    margin-right: 0px;
  }

  .MuiFormLabel-root.MuiInputLabel-root {
    font-size: 16px;
    font-weight: 400;
    color: ${({ error }: any) =>
      error ? 'var(--color-text-error)' : 'var(--color-white)'};
    font-family: unset;
  }

  .MuiInputBase-root.MuiOutlinedInput-root {
    font-size: 18px;
    font-weight: 400;
    color: ${({ error }: any) =>
      error ? 'var(--color-text-error)' : 'var(--color-white)'};
    width: 100%;
    font-family: unset;
    ${Placeholder()}
  }

  .MuiOutlinedInput-notchedOutline {
    border: none;
  }

  input {
    height: 28px;
  }

  &&.password {
    .MuiInputBase-root.MuiOutlinedInput-root {
      font-size: ${({ type }: any) => (type === 'password' ? 28 : 18)}px;
    }
  }
`;

const TextFieldStyled = ({
  formik,
  type,
  name,
  placeHolder,
  onBlur,
  disabled,
  radius,
  label,
  isPassword,
  marginBottom,
  autoComplete,
}: any) => {
  const [showPassword, setShowPassword] = useState(false);
  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleMouseDownPassword = (event: any) => {
    event.preventDefault();
  };

  const showError = formik.touched[name] && formik.errors[name];
  return (
    <Stack marginBottom={showError ? 1 : marginBottom}>
      <BoxInputStyled error={showError ? true : false}>
        <input
          type={type}
          name={name}
          autoComplete={autoComplete}
          style={{ display: 'none' }}
        />
        <TextFieldWrapper
          {...formik.getFieldProps(name)}
          className={clsx(
            isPassword && 'password',
            formik?.values[name] && 'fill'
          )}
          type={showPassword ? 'text' : type}
          name={name}
          label={label}
          placeholder={placeHolder}
          error={showError ? true : UNDEFINED}
          variant='outlined'
          onBlur={onBlur}
          radius={radius}
          disabled={disabled}
          autoComplete='off'
          fullWidth
          size='small'
          InputProps={{
            style: {
              backgroundColor: 'var(--color-transparent)',
            },
            endAdornment: isPassword && (
              <InputAdornment position='end'>
                <IconButton
                  className='default'
                  aria-label='toggle password visibility'
                  onClick={handleClickShowPassword}
                  onMouseDown={handleMouseDownPassword}
                  edge='end'
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      </BoxInputStyled>
      {showError && (
        <Typography marginTop={0.375} color='var(--color-text-error)'>
          {formik.errors[name]}
        </Typography>
      )}
    </Stack>
  );
};

export default TextFieldStyled;
