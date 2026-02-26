// Libraries
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Typography from '@mui/material/Typography';
import { Fragment } from 'react';
import { useTranslation } from '@/contexts/LangContext';
import { FormikProps } from 'formik';
import _map from 'lodash/map';

interface CheckBoxItem {
  value: string;
  key: string;
  name: string;
  isCheck: boolean;
  children?: CheckBoxItem[];
}

interface CheckBoxGroupButtonProps {
  label?: string;
  list: CheckBoxItem[];
  mb?: number | undefined;
  disabled?: boolean | undefined;
  formik: any;
  onClick: (newList: CheckBoxItem[]) => void;
  direction?: 'row' | 'column';
  required?: boolean | undefined;
  width?: number | string | undefined;
  fontWeight?: number | string | undefined;
  fontSize?: number | string | undefined;
  gap?: number | string;
  fieldTouched?: any;
  fieldError?: any;
  name: string;
}

const CheckBoxGroupButton: React.FC<CheckBoxGroupButtonProps> = ({
  formik,
  label,
  list,
  mb,
  name,
  disabled,
  onClick,
  direction = 'column',
  required,
  width,
  fontWeight,
  fontSize,
  gap = '16px',
  fieldTouched,
  fieldError,
}) => {
  const { t } = useTranslation();
  const showError =
    (fieldTouched && fieldError) ||
    (formik.touched[name] && formik.errors[name]);

  const handleChange = (key: string) => {
    const newList: CheckBoxItem[] = list.map((item) => {
      if (item.key === key) {
        return {
          ...item,
          isCheck: !item.isCheck,
        };
      }
      return item;
    });

    onClick(newList);
    formik.setFieldValue(
      name,
      newList.filter((item) => item.isCheck).map((item) => item.key)
    );
  };

  return (
    <Box display='flex' flexDirection='column' gap={gap}>
      {label && (
        <Box sx={{ display: 'inline-flex' }}>
          <Typography
            variant='h3'
            fontWeight='500'
            color='var(--table-text-color)'
          >
            {t(label)}
          </Typography>
          <Typography variant='h4' ml={'2px'} color='var(--error-text-color)'>
            {required && '*'}
          </Typography>
        </Box>
      )}
      <Stack
        direction={direction}
        flexWrap='wrap'
        gap={gap}
        marginBottom={mb || 0}
      >
        {_map(list, (item: CheckBoxItem, index: number) => (
          <Fragment key={index}>
            <FormControlLabel
              onChange={() => handleChange(item.key)}
              checked={item.isCheck}
              name={item.key}
              sx={{
                width: width,
                ml: '0px',
                mr: '0px',
                gap: '8px',
                '.MuiCheckbox-root': {
                  padding: '0px',
                },
                '.MuiFormControlLabel-label': {
                  color: 'var(--placeholder-text-color)',
                  fontSize: fontSize || '1rem',
                  fontWeight: fontWeight || '600',
                  ml: '10px',
                },
              }}
              control={
                <Checkbox
                  sx={{
                    '&.Mui-checked': {
                      color: 'var(--primary-button-background-color)',
                    },
                    svg: {
                      fill: 'var(--primary-button-background-color)',
                    },
                  }}
                />
              }
              label={
                <Typography
                  fontWeight={500}
                  color='var(--placeholder-text-color)'
                >
                  {t(item.name)}
                </Typography>
              }
            />
            {item.isCheck && item.children && (
              <CheckBoxGroupButton
                formik={formik}
                list={item.children}
                mb={mb}
                name={name}
                disabled={disabled}
                onClick={onClick}
                direction={direction}
                required={required}
                width={width}
                fontWeight={fontWeight}
                fontSize={fontSize}
                gap={gap}
                fieldTouched={fieldTouched}
                fieldError={fieldError}
              />
            )}
          </Fragment>
        ))}
        {showError && (
          <Typography
            variant='caption'
            mt={0.5}
            color='var(--error-text-color)'
          >
            {t(formik.errors[name])}
          </Typography>
        )}
      </Stack>
    </Box>
  );
};
export default CheckBoxGroupButton;
