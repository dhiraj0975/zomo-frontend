// Libraries
import { Fragment, useState } from 'react';
import styled from '@emotion/styled';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import InputAdornment from '@mui/material/InputAdornment';
import Stack from '@mui/material/Stack';
import clsx from 'clsx';
// Common Components
import { DateTimePicker, placeholder } from '@/styles/common';

// Icons
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import useMediaQuery from '@mui/material/useMediaQuery';
import Typography from '@mui/material/Typography';
import {
  DATE_FORMATE,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import moment from 'moment';
import { MobileDatePicker } from '@mui/x-date-pickers/MobileDatePicker';
import { css } from '@emotion/react';
import CustomTooltip from '../Tooltip';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import ReadOnlyDateField from '../DatePicker/ReadOnlyTextField';

const BoxInputStyled: any = styled(Box, {
  shouldForwardProp: (prop) => !['fillColor', 'error'].includes(prop),
})`
  ${(props: any) => DateTimePicker(props)};
  border-radius: 12px;
  border: 1px solid
    ${({ error }: any) =>
      error ? 'var(--error-text-color)' : 'var(--box-input-border-color)'};
  width: 100%;
  height: 66px;
  display: flex;
  align-items: center;
  background-color: var(--login-background-color);

  @media (max-width: 576px) {
    height: 55px;
  }
`;

const StyledBoxInput = ({ mb, error }: any) => css`
  margin-bottom: ${mb || 0};
  .MuiInputBase-input {
    &:-webkit-autofill {
      box-shadow: 0 0 0 100px var(--login-background-color) inset !important;
      -webkit-box-shadow: 0 0 0 100px var(--login-background-color) inset !important;
      -webkit-text-fill-color: var(--white-color) !important;
      margin: 9px 0px;
      max-height: 10px;
    }

    &:-internal-autofill-selected {
      appearance: menulist-button;
      background-image: none !important;
      background-color: light-dark(
        var(--login-background-color),
        var(--login-background-color)
      ) !important;
      color: fieldtext !important;
    }
  }
  &&.MuiFormControl-root {
    width: 100%;
  }

  .MuiFormLabel-root.MuiInputLabel-root.Mui-focused {
    margin-top: 15px;
  }
  .MuiInputBase-input.MuiOutlinedInput-input:focus {
    padding-top: 20px;
  }
  &&.fill.MuiFormControl-root {
    .MuiFormLabel-root.MuiInputLabel-root {
      margin-top: 16px;
    }
    .MuiOutlinedInput-input,
    .MuiPickersInputBase-sectionsContainer {
      padding-top: 25px;
      padding-bottom: 10px;
    }
  }
  .MuiButtonBase-root.MuiIconButton-root {
    margin-right: 0px;
  }

  .MuiFormLabel-root.MuiInputLabel-root {
    font-size: 1em;
    font-weight: 400;
    line-height: 1.75em;
    color: ${error
      ? 'var(--error-text-color)'
      : 'var(--white-color) !important'};
  }
  .MuiFormLabel-root.MuiInputLabel-shrink {
    color: #a2eddb !important;
  }

  .MuiOutlinedInput-root,
  .MuiPickersInputBase-sectionsContainer {
    font-size: 1.125em;
    font-weight: 400;
    line-height: 1.75em;
    color: ${error ? 'var(--error-text-color)' : 'var(--white-color)'};
    width: 100%;
    ${placeholder()};
  }

  .MuiOutlinedInput-notchedOutline,
  .MuiPickersOutlinedInput-notchedOutline {
    border: none !important;
  }

  .MuiSvgIcon-root {
    fill: var(--white-color);
  }

  &&.mobile-screen-fonts.MuiFormControl-root.MuiTextField-root {
    .MuiFormLabel-root.MuiInputLabel-root {
      font-size: 14px;
    }
    .MuiInputBase-root.MuiOutlinedInput-root {
      font-size: 16px;
    }
  }
`;

const TextFieldWrapper: any = styled(TextField)`
  ${(props) => StyledBoxInput(props)};
`;

const DatePickerWrapper = styled(MobileDatePicker, {
  shouldForwardProp: (prop) =>
    !['backgroundColor', 'borderColor'].includes(prop),
})`
  ${(props: any) => StyledBoxInput(props)};

  .MuiPickersOutlinedInput-root.Mui-focused {
    .MuiPickersInputBase-sectionsContainer {
      padding-top: 25px;
      padding-bottom: 10px;
    }
  }
`;

const TextFieldStyled = ({
  formik,
  type,
  name,
  placeHolder,
  width,
  onBlur,
  disabled,
  height,
  radius,
  label,
  isPassword,
  mb,
  required,
  maxDate,
  disableClearable,
  autoComplete,
}: any) => {
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const [startOpen, setStartOpen] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleMouseEventPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault();
  };

  const showError = formik.touched[name] && formik.errors[name];
  return (
    <Stack mb={mb}>
      <BoxInputStyled
        error={showError ? true : false}
        fillColor={'var(--white-color)'}
      >
        {type === 'date' ? (
          <Fragment>
            <DatePickerWrapper
              {...formik.getFieldProps(name)}
              type={type}
              name={name}
              format={DATE_FORMATE.MM_DD_YYYY}
              className={clsx(
                formik?.values[name] && 'fill',
                isMobile && 'mobile-screen-fonts'
              )}
              onChange={(value: any) => {
                formik.setFieldValue(name, value ? moment(value) : NULL);
              }}
              views={['year', 'month', 'day']}
              label={label}
              placeholder={placeHolder}
              error={showError ? true : false}
              variant='outlined'
              onBlur={onBlur}
              width={width}
              radius={radius}
              height={height}
              disabled={disabled}
              autoComplete='off'
              maxDate={maxDate}
              open={startOpen}
              onOpen={() => setStartOpen(true)}
              onClose={() => setStartOpen(false)}
              slotProps={{
                field: {
                  InputProps: {
                    sx: {
                      '&& span': {
                        backgroundColor: 'transparent', // Remove background color
                        '&::selection': {
                          background: 'transparent', // Hide text selection background
                          color: '#fff',
                        },
                      },
                    },
                  },
                  onKeyDown: (e: any) => {
                    e.preventDefault();
                  },
                  onClick: () => {
                    setStartOpen(true);
                  },
                },
                actionBar: {
                  actions: ['accept'],
                },
              }}
            />
            {!disableClearable && formik?.values[name] && (
              <IconButton
                className='clear-icon'
                aria-label='clear'
                onClick={() => {
                  name && formik?.setFieldValue(name, NULL);
                }}
              >
                <CloseIcon />
              </IconButton>
            )}
          </Fragment>
        ) : (
          <Fragment>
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
                formik?.values[name] && 'fill',
                isMobile && 'mobile-screen-fonts'
              )}
              type={showPassword ? 'text' : type}
              name={name}
              label={
                label && (
                  <Fragment>
                    {label}
                    {required ? (
                      <Typography
                        component={'span'}
                        fontWeight={400}
                        ml={0.2}
                        color='var(--error-text-color)'
                      >
                        *
                      </Typography>
                    ) : (
                      ''
                    )}
                  </Fragment>
                )
              }
              placeholder={placeHolder}
              error={showError ? true : false}
              variant='outlined'
              onBlur={onBlur}
              width={width}
              radius={radius}
              height={height}
              disabled={disabled}
              autoComplete='off'
              size='small'
              InputProps={{
                endAdornment: (
                  <Fragment>
                    {showError && (
                      <InputAdornment position='end'>
                        <CustomTooltip
                          id='tooltip'
                          title={formik.errors[name]}
                          bgColor='var(--error-text-color)'
                          textColor='var(--white-color)'
                          placement={'right'}
                          arrow
                        >
                          <InfoOutlinedIcon
                            width={0.875}
                            height={0.875}
                            sx={{ fill: 'var(--error-text-color) !important' }}
                          />
                        </CustomTooltip>
                      </InputAdornment>
                    )}
                    {isPassword && (
                      <InputAdornment position='end'>
                        <IconButton
                          aria-label='toggle password visibility'
                          onClick={handleClickShowPassword}
                          onMouseDown={handleMouseEventPassword}
                          onMouseUp={handleMouseEventPassword}
                          edge='end'
                        >
                          {showPassword ? (
                            <VisibilityOffOutlinedIcon
                              sx={{ fill: 'var(--white-color)' }}
                            />
                          ) : (
                            <VisibilityOutlinedIcon
                              sx={{ fill: 'var(--white-color)' }}
                            />
                          )}
                        </IconButton>
                      </InputAdornment>
                    )}
                  </Fragment>
                ),
              }}
            />
          </Fragment>
        )}
      </BoxInputStyled>
    </Stack>
  );
};

export default TextFieldStyled;
