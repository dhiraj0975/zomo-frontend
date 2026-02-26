// Libraries
import { useRef, useEffect, Fragment } from 'react';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Autocomplete from '@mui/material/Autocomplete';
import Stack from '@mui/material/Stack';
import styled from '@emotion/styled';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import clsx from 'clsx';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _debounce from 'lodash/debounce';
import _get from 'lodash/get';
import _isObject from 'lodash/isObject';
import _pick from 'lodash/pick';

// Common Components
import {
  EMPTY_ARRAY,
  INPUT_SIZE,
  UNDEFINED,
  EMPTY_STRING,
  EMPTY_FIELD,
  NULL,
} from '@common/constants/defaults';
import { SelectBoxStyled } from '@/styles/common';
import Label from '@/components/Input/label';

// Icons
import { CancelIcon } from '@/images/icons';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

const KeyboardArrowDownIconStyled = styled(KeyboardArrowDownIcon)`
  font-size: 28px;
  fill: ${({ color }: any) => color};
`;

const AutocompleteWrapper: any = styled(Autocomplete, {
  shouldForwardProp: (prop) =>
    ![
      'iconColor',
      'textColor',
      'backgroundColor',
      'borderColor',
      'marginBottom',
      'error',
    ].includes(prop),
})`
  ${(props: any) => SelectBoxStyled(props)};
`;

const AutocompleteStyled = ({
  formik,
  list = EMPTY_ARRAY,
  name,
  value,
  onChange,
  onDropdownOpen,
  inputOnChange,
  reFetchSearchList,
  required,
  placeHolder,
  backgroundColor,
  className,
  borderColor,
  textColor,
  iconColor,
  height,
  onBlur,
  groupBy,
  marginBottom,
  radius,
  label,
  width,
  minWidth,
  disabled,
  loading,
  multiple,
  disableClearable,
  valueKey = 'id',
  optionKey = 'title',
  relatedFields,
  fieldTouched,
  fieldError,
  note,
}: any) => {
  const showError =
    (fieldTouched && fieldError) ||
    (formik?.touched[name] && formik?.errors[name]);

  const delayedQuery = useRef(
    _debounce((event: any, newValue: string, list: any, relatedFields: any) => {
      if (inputOnChange && (reFetchSearchList || _size(list) === 0)) {
        inputOnChange(newValue, relatedFields);
      }
    }, 1000)
  ).current;

  const groupByCondition = groupBy
    ? { groupBy: (option: any) => _get(option, groupBy) }
    : {};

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
      : option?.[optionKey] ||
          option?.title ||
          _get(option, optionKey) ||
          EMPTY_FIELD;
  };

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
    <Stack width={width || '100%'} minWidth={minWidth || 'auto'}>
      {label && <Label labelName={label} required={required} />}
      <AutocompleteWrapper
        {...formik?.getFieldProps(name)}
        {...groupByCondition}
        className={clsx(className, multiple && 'multiple-section')}
        value={value || formik?.values[name] || (multiple ? EMPTY_ARRAY : NULL)}
        options={list || EMPTY_ARRAY}
        onOpen={handleOpen}
        multiple={multiple}
        disabled={disabled}
        loading={loading}
        height={height || INPUT_SIZE}
        error={showError ? true : UNDEFINED}
        marginBottom={showError ? 2 : note ? 5 : marginBottom}
        borderColor={borderColor}
        backgroundColor={backgroundColor}
        textColor={textColor}
        iconColor={iconColor}
        onBlur={onBlur}
        radius={radius}
        disableClearable={disableClearable}
        getOptionLabel={(option: any) => setDropDownLabel(option)}
        disablePortal={true}
        // disableCloseOnSelect={multiple}
        onChange={(event: any, newValue: string | null) => {
          if (!multiple) delayedQuery?.cancel?.();
          if (name) formik?.setFieldValue?.(name, newValue);
          onChange?.(newValue);
        }}
        onInputChange={(event: any, newValue: string) =>
          delayedQuery(
            event,
            newValue,
            list,
            _pick(formik?.values, relatedFields)
          )
        }
        popupIcon={
          <KeyboardArrowDownIconStyled
            color={iconColor || 'var(--color-common-border)'}
          />
        }
        isOptionEqualToValue={(option: any, value: any) =>
          option?.[valueKey] === value?.[valueKey]
        }
        renderOption={(props: any, option: any) => (
          <Box {...props} key={option?.[valueKey]} component='li'>
            {setDropDownLabel(option)}
          </Box>
        )}
        renderTags={(tagValue: any, getTagProps: any) =>
          _map(tagValue, (option: any, index: any) => (
            <Chip
              label={setDropDownLabel(option)}
              key={index}
              deleteIcon={<CancelIcon color='var(--color-common-icon)' />}
              {...getTagProps({ index })}
            />
          ))
        }
        renderInput={(params: any) => (
          <TextField
            {...params}
            placeholder={
              multiple && _size(value || formik?.values[name]) > 0
                ? EMPTY_STRING
                : placeHolder
            }
            slotProps={{
              input: {
                ...params.InputProps,
                endAdornment: (
                  <Fragment>
                    {loading && <CircularProgress color='inherit' size={20} />}
                    {params.InputProps.endAdornment}
                  </Fragment>
                ),
              },
            }}
          />
        )}
      />
      {note && (
        <Typography marginBottom={showError ? 0.25 : marginBottom / 8}>
          {note}
        </Typography>
      )}
      {showError && (
        <Typography marginBottom={0.625} color='var(--color-text-error)'>
          {fieldError || formik?.errors[name]}
        </Typography>
      )}
    </Stack>
  );
};

export default AutocompleteStyled;
