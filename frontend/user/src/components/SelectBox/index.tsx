// Libraries
import { useRef, useState, useEffect } from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import _map from 'lodash/map';
import clsx from 'clsx';
import _size from 'lodash/size';
import _debounce from 'lodash/debounce';
import _get from 'lodash/get';
import _isObject from 'lodash/isObject';

// Common Components
import { SelectBoxStyled } from '@/styles/common';

// Icons
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import CancelIcon from '@mui/icons-material/Cancel';
import { useTranslation } from '@/contexts/LangContext';
import FormHelperText from '@mui/material/FormHelperText';
import useMediaQuery from '@mui/material/useMediaQuery';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import {
  EMPTY_STRING,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import Image from 'next/image';

const AutocompleteWrapper: any = styled(Autocomplete, {
  shouldForwardProp: (prop) =>
    ![
      'basePadding',
      'borderColor',
      'backgroundColor',
      'textColor',
      'error',
      'iconColor',
    ].includes(prop),
})`
  ${(props) => SelectBoxStyled(props)};
`;

const AutocompleteStyled = ({
  formik,
  name,
  value,
  onChange,
  top,
  required,
  placeHolder,
  backgroundColor,
  className,
  borderColor,
  textColor,
  iconColor,
  height,
  mb,
  radius,
  label,
  list,
  inputOnChange,
  reFetchSearchList,
  width,
  weight,
  pt,
  disabled,
  loading,
  multiple,
  disableClearable,
  optionKey,
  fieldTouched,
  fieldError,
  maxWidth,
  onClick,
  reWrite,
  filterSelectedOptions,
  freeSolo,
  basePadding,
  mt,
  open,
  slotProps,
  helperText,
  ltop,
  onDropdownOpen,
  useFor = 'org',
  startIcon,
  showListIcon,
  defaultValue,
  disableSearchable,
  groupBy,
  sx,
  disablePortal = true,
  customFilterOptions,
}: any) => {
  const { t } = useTranslation();
  const [inputValue, setInputValue] = useState('');
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const showError =
    (fieldTouched && fieldError) ||
    (formik?.touched[name] && formik?.errors[name]);
  const delayedQuery = useRef(
    _debounce((event: any, newValue: string, list: any) => {
      if (reWrite) inputOnChange(newValue);
      if (inputOnChange && (reFetchSearchList || _size(list) === 0)) {
        inputOnChange(newValue);
      }
    }, 1000)
  ).current;

  const handleOpen = () => {
    (async () => {
      if (onDropdownOpen && _size(list) === 0) {
        onDropdownOpen();
      }
    })();
  };

  const setDropDownLabel = (option: any) => {
    return _isObject(option?.[optionKey])
      ? EMPTY_STRING
      : t(
          option?.[optionKey] ||
            option?.title ||
            _get(option, optionKey) ||
            EMPTY_STRING
        );
  };

  const groupByCondition = groupBy
    ? { groupBy: (option: any) => _get(option, groupBy) }
    : {};

  useEffect(() => {
    const handleResize = () => {
      const active = document.activeElement as HTMLElement | null;
      if (active?.classList?.contains('MuiAutocomplete-input')) {
        active.blur();
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <Stack sx={{ width: width || '100%' }} maxWidth={maxWidth}>
      <AutocompleteWrapper
        sx={sx}
        onOpen={handleOpen}
        {...formik?.getFieldProps(name)}
        {...groupByCondition}
        value={value || formik?.values[name] || NULL}
        className={clsx(className, multiple && 'multiple-section')}
        options={list}
        defaultValue={defaultValue}
        multiple={multiple}
        filterSelectedOptions={filterSelectedOptions}
        disabled={disabled}
        loading={loading}
        loadingText={`${t('Loading')}...`}
        noOptionsText={
          _size(list) === 0 && useFor !== 'user'
            ? t('Start typing to see the results')
            : value || formik?.values[name]
            ? t('No matches found')
            : t('No options')
        }
        onClick={onClick}
        freeSolo={freeSolo}
        basePadding={basePadding}
        popupIcon={
          <KeyboardArrowDownIcon
            sx={{
              fontSize: 28,
              fill: iconColor || 'var(--input-border-color)',
            }}
          />
        }
        getOptionLabel={(option: any) => setDropDownLabel(option)}
        isOptionEqualToValue={(option: any, value: any) =>
          option?.id === value?.id
        }
        renderOption={(props: any, option: any, index: any) => {
          if (loading) return null;
          return (
            <Box {...props} key={option?.id || index} component='li'>
              {showListIcon && option?.icon && (
                <Image
                  src={option?.icon}
                  alt={option?.title}
                  height={20}
                  width={20}
                  style={{
                    width: '20px',
                    height: '20px',
                    marginRight: '10px',
                  }}
                  unoptimized
                />
              )}
              {setDropDownLabel(option)}
            </Box>
          );
        }}
        open={open}
        slotProps={slotProps}
        ltop={isMobile ? '-6' : ltop || 0}
        height={isMobile ? 43 : height || 56}
        pt={pt}
        error={showError ? true : false}
        mb={showError ? 2 : mb}
        mt={mt}
        borderColor={borderColor}
        backgroundColor={backgroundColor}
        top={top}
        textColor={textColor}
        iconColor={iconColor}
        placeholder={t(placeHolder)}
        radius={radius}
        weight={weight}
        disableClearable={
          disableClearable
            ? disableClearable
            : required
            ? true
            : formik?.resetForm
            ? false
            : disableClearable
        }
        disablePortal={disablePortal}
        onChange={(event: any, newValue: string | null) => {
          if (!multiple) delayedQuery.cancel();
          if (name) formik?.setFieldValue(name, newValue);
          onChange && onChange(newValue);
        }}
        inputValue={inputValue}
        onInputChange={(event: any, newValue: string) => {
          setInputValue(newValue.trimStart());
          delayedQuery(event, newValue, list);
        }}
        {...(customFilterOptions ? { filterOptions: customFilterOptions } : {})}
        renderTags={(tagValue: any, getTagProps: any) =>
          _map(tagValue, (option: any, index: any) => (
            <Chip
              {...getTagProps({ index })}
              key={index}
              label={setDropDownLabel(option)}
              deleteIcon={
                <CancelIcon
                  sx={{
                    fill: 'currentColor !important',
                  }}
                />
              }
            />
          ))
        }
        renderInput={(params: any) => (
          <TextField
            {...params}
            label={
              label && (
                <Box display={'inline-flex'} gap={'2px'}>
                  {t(label)}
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
            placeholder={
              multiple && _size(value || formik?.values[name]) > 0
                ? EMPTY_STRING
                : t(placeHolder)
            }
            weight={weight}
            slotProps={{
              input: {
                ...params.InputProps,
                endAdornment: (
                  <Box>
                    {loading && <CircularProgress color='inherit' size={20} />}
                    {params.InputProps.endAdornment}
                  </Box>
                ),
                ...(startIcon ? { startAdornment: startIcon } : {}),
              },
              htmlInput: {
                ...params.inputProps,
                readOnly: disableSearchable,
              },
            }}
          />
        )}
      />
      {helperText && (
        <FormHelperText
          sx={{
            fontSize: '12px',
          }}
        >
          {t(helperText)}
        </FormHelperText>
      )}
      {showError && (
        <Typography
          variant='caption'
          mb={'5px'}
          color='var(--error-text-color)'
        >
          {t(fieldError || formik?.errors[name])}
        </Typography>
      )}
    </Stack>
  );
};

export default AutocompleteStyled;
