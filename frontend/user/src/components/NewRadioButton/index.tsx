import React from 'react';
import Box from '@mui/material/Box';
import FormControlLabel from '@mui/material/FormControlLabel';
import RadioGroup from '@mui/material/RadioGroup';
import Typography from '@mui/material/Typography';
import Radio from '@mui/material/Radio';
import _map from 'lodash/map';

interface Option {
  value: string;
  label: string;
}

interface FormikRadioGroupProps {
  label: string;
  name: string;
  options: Option[];
  formik: any;
  direction: 'row' | 'column';
}

const RadioButtom: React.FC<FormikRadioGroupProps> = ({
  label,
  name,
  formik,
  direction,
  options,
}) => {
  const showError = formik.touched[name] && formik.errors[name];
  const currentValue = formik.values[name] || '';

  const handleChange = (event: any) => {
    const selectedValue = event.target.value;
    formik.setFieldValue(name, selectedValue);
  };

  return (
    <div>
      <Typography color='var(--body-text-color)'>{label}</Typography>
      <RadioGroup
        sx={{
          flexDirection: direction === 'row' ? 'row' : 'column',
          gap: '0px 20px',
        }}
        name={name}
        value={currentValue}
        onChange={handleChange}
      >
        {_map(options, (option) => (
          <FormControlLabel
            sx={{ color: 'var(--body-text-color)' }}
            key={option.value}
            value={option.value}
            control={<Radio sx={{ color: 'var(--body-text-color)' }} />}
            label={option.label}
          />
        ))}
      </RadioGroup>
      {showError && <Box sx={{ color: 'red' }}>Error</Box>}
    </div>
  );
};

export default RadioButtom;
