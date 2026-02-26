// Libraries
import _map from 'lodash/map';
import _find from 'lodash/find';

// Common Components
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import Radio from '@mui/material/Radio';
import FormControlLabel from '@mui/material/FormControlLabel';
import Typography from '@mui/material/Typography';
import RadioGroup, { RadioGroupProps } from '@mui/material/RadioGroup';

import { FormikProps } from 'formik';
import { ChangeEvent } from 'react';
import { useTranslation } from '@/contexts/LangContext';
import Skeleton from '@mui/material/Skeleton';

interface Props {
  label?: any;
  list: any[];
  checked?: string;
  mb?: number;
  formik: FormikProps<any>;
  name: string;
  value?: string;
  onChange?: any;
  size?: 'small' | 'medium' | 'large' | any;
  isObject?: boolean;
  required?: boolean;
  fieldTouched?: any;
  fieldError?: any;
  textColor?: string;
  colorValue?: string;
  LableColor?: string;
  fontSize?: number | string;
  fontWeight?: number | string;
  lableImage?: boolean;
  marginBottom?: number | string;
  rowDirection?: boolean;
  disabled?: boolean;
  loading?: boolean;
}

const RadioButton = ({
  formik,
  label,
  list,
  name,
  size = 'medium',
  value,
  onChange,
  required,
  fieldTouched,
  fieldError,
  row = true,
  isObject = false,
  textColor,
  colorValue,
  LableColor,
  fontSize,
  fontWeight,
  lableImage,
  marginBottom,
  rowDirection = false,
  disabled = false,
  loading,
  ...rest
}: Props & RadioGroupProps) => {
  const { t } = useTranslation();
  const showError =
    (fieldTouched && fieldError) ||
    (formik.touched[name] && formik.errors[name]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (isObject) {
      formik.setFieldValue(
        name,
        _find(list, (i) => i.value == e.target.value)
      );
    } else {
      formik.setFieldValue(
        name,
        _find(list, (i) => i.value == e.target.value)?.value
      );
    }
  };

  if (loading) {
    return <Skeleton variant='rectangular' height={60} />;
  }

  return (
    <FormControl
      sx={{
        mb: `${marginBottom || 0}px !important`,
      }}
    >
      {label && (
        <Box
          id={name}
          sx={{
            display: 'inline-flex',
            gap: '2px',
            color: 'var(--placeholder-text-color)',

            '&.Mui-focused': {
              color: 'var(--primary-button-background-color)',
            },
          }}
        >
          <Typography
            fontSize={fontSize ?? '1rem'}
            fontWeight={fontWeight ?? 400}
            color={
              disabled
                ? 'var(--field-disabled-text-color)'
                : textColor || 'var(--placeholder-text-color)'
            }
          >
            {t(label)}
          </Typography>
          {required ? (
            <Typography variant={'caption'} color='var(--error-text-color)'>
              *
            </Typography>
          ) : (
            ''
          )}
        </Box>
      )}
      <RadioGroup
        {...rest}
        onChange={(e) => {
          handleChange(e);
          onChange && onChange(e.target.value);
        }}
        row={!rowDirection && row}
        value={
          value || (isObject ? formik.values[name]?.value : formik.values[name])
        }
        aria-labelledby={name}
        name={name}
      >
        {_map(list, (items, index: number) => (
          <FormControlLabel
            key={index}
            sx={{
              marginLeft: { xs: -1, md: -1.375 },
              color:
                items?.value == formik.values[name] || items?.value == value
                  ? 'var(--primary-button-background-color)'
                  : 'var(--placeholder-text-color)',

              '.MuiFormControlLabel-label': {
                fontSize: '1rem',
                fontWeight: 500,
                color: LableColor || 'var(--placeholder-text-color)',
              },
            }}
            checked={items.value == formik.values[name] || items.value == value}
            value={items.value}
            control={
              <Radio
                sx={{
                  padding: { xs: 0.75, md: 1 },
                  color: colorValue || 'var(--placeholder-text-color)',
                  '&.Mui-focused': {
                    color: 'var(--primary-button-background-color)',
                  },
                  '&.Mui-checked': {
                    color: 'var(--primary-button-background-color)',
                  },
                  '&.Mui-disabled': {
                    color: 'var(--field-disabled-text-color)',
                  },
                }}
                size={size}
              />
            }
            label={t(items.name)}
            name={name}
            disabled={disabled}
          />
        ))}
      </RadioGroup>
      {showError && (
        <Typography variant='caption' mb={1} color='var(--error-text-color)'>
          {t(fieldError || formik.errors[name])}
        </Typography>
      )}
    </FormControl>
  );
};

export default RadioButton;
