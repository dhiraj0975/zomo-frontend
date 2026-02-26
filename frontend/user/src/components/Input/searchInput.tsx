import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import { TextFieldProps } from '@mui/material/TextField';
import useMediaQuery from '@mui/material/useMediaQuery';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import React, { useEffect, useRef, useState } from 'react';
import _debounce from 'lodash/debounce';
import { useTranslation } from '@/contexts/LangContext';
import { SCREEN_SOLUTION } from '@common/constants/defaults';

interface SearchInputProps {
  placeholder: string;
  name?: string;
  width?: string;
  minWidth?: string;
  padding?: string;
  formik?: any;
  height?: string;
  onClear?: () => void;
  fieldError?: string;
  fieldTouched?: boolean;
  value?: string;
  closeIcon?: boolean;
  maxWidth?: string;
  backgroundColor?: string;
  borderRadius?: string | number;
  getClear?: any;
  handleOnClear?: () => void;
}

const SearchInput: React.FC<SearchInputProps & TextFieldProps> = ({
  name,
  value,
  onChange,
  onClear,
  formik,
  placeholder,
  height,
  width = '200px',
  padding,
  minWidth,
  maxWidth,
  fieldTouched,
  fieldError,
  closeIcon = true,
  backgroundColor = 'var(--theme-opacity-10)',
  borderRadius = '6px',
  getClear,
  handleOnClear,
}) => {
  const { t } = useTranslation();
  const showError =
    (fieldTouched && fieldError) ||
    (name && formik?.touched[name] && formik?.errors[name]);
  const [inputValue, setInputValue] = useState<any>(value || '');

  const delayedQuery = useRef(
    _debounce((e: any) => onChange && onChange(e), 1000)
  ).current;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setInputValue(value); // Don't trim here to allow spaces
    delayedQuery({ target: { name, value: value.trim() } }); // Use trimmed value for external logic
  };

  useEffect(() => {
    if (value !== inputValue) {
      setInputValue(value || '');
    }
  }, [value]);

  const handleClear = () => {
    setInputValue('');
    onClear && onClear();
  };

  useEffect(() => {
    if (getClear === undefined || getClear === null || getClear === '') {
      handleClear();
    }
  }, [getClear]);

  return (
    <Stack
      minWidth={minWidth ? minWidth : '200px'}
      maxWidth={maxWidth}
      width={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : width}
    >
      <TextField
        size='small'
        variant='outlined'
        value={inputValue}
        placeholder={t(placeholder)}
        onChange={(event: any) => {
          const value = event.target.value;
          setInputValue(value); // Don't trim here
          onChange && handleChange(event);
          formik?.setFieldValue(name, value.trim()); // Trim only for formik logic
        }}
        sx={{
          border: 'none',
          borderRadius: borderRadius,
          padding: { padding },
          '& .MuiOutlinedInput-root': {
            height: height,
            backgroundColor: backgroundColor,
            paddingRight: 0,
            borderRadius: borderRadius,
            '&:hover fieldset': {
              borderColor: 'var(--primary-button-back-opacity)',
            },
            '&.Mui-focused fieldset': {
              borderColor: 'var(--primary-button-background-color)',
            },
          },
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: 'transparent',
          },
        }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment
                sx={{
                  color: 'var(--icon-color)',
                  mr: '16px',
                }}
                position='start'
              >
                {closeIcon && inputValue && (
                  <ClearIcon
                    className='cursor-pointer'
                    onClick={() => {
                      handleClear();
                      handleOnClear && handleOnClear();
                    }}
                  />
                )}
                <SearchIcon />
              </InputAdornment>
            ),
          },
        }}
      />
      {showError && (
        <Typography
          variant='caption'
          mb={'5px'}
          color='var(--error-text-color)'
        >
          {t(fieldError || (name && formik?.errors[name]))}
        </Typography>
      )}
    </Stack>
  );
};

export default SearchInput;
