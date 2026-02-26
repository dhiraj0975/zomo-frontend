// Libraries
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import { RadioGroupProps } from '@mui/material/RadioGroup';
import { ChangeEvent } from 'react';
import Typography from '@mui/material/Typography';
import { useTranslation } from '@/contexts/LangContext';

interface Props {
  label?: any;
  list: any[];
  mb?: number;
  formik: any;
  name: string;
  size?: 'small' | 'medium' | 'large' | any;
  textColor?: string;
  colorValue?: string;
  LableColor?: string;
  onChange?: (
    event: ChangeEvent<HTMLInputElement>,
    value: string | number
  ) => void; // Adjusted onChange prop
}

const GroupRadioButton = ({
  formik,
  label,
  list,
  name,
  size = 'medium',
  textColor,
  colorValue,
  LableColor,
  onChange,
}: Props & RadioGroupProps) => {
  const { t } = useTranslation();
  const showError = formik.touched[name] && formik.errors[name];

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedOption = list.find((opt) => opt.value === e.target.value);
    if (selectedOption) {
      formik.setFieldValue(name, selectedOption.value);
      onChange && onChange(e, selectedOption.value); // Call onChange with event and selected value
    }
  };

  return (
    <FormControl sx={{ gap: '5px' }}>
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
            variant='h3'
            fontWeight={500}
            color={textColor || 'var(--table-text-color)'}
          >
            {t(label)}
          </Typography>
        </Box>
      )}
      <RadioGroup
        onChange={handleChange}
        value={formik.values[name]}
        row
        aria-labelledby={name}
        name={name}
      >
        {list.map((option, index) => (
          <FormControlLabel
            key={index}
            sx={{
              color:
                option.value === formik.values[name]
                  ? 'var(--primary-button-background-color)'
                  : 'var(--placeholder-text-color)',
              '.MuiFormControlLabel-label': {
                fontSize: '18px',
                fontWeight: '400',
                color: LableColor || 'var(--placeholder-text-color)',
              },
            }}
            value={option.value}
            control={
              <Radio
                sx={{
                  color: colorValue || 'var(--placeholder-text-color)',
                  '&.Mui-focused': {
                    color: 'var(--primary-button-background-color)',
                  },
                  '&.Mui-checked': {
                    color: 'var(--primary-button-background-color)',
                  },
                }}
                size={size}
              />
            }
            label={
              <Typography
                fontWeight={500}
                color='var(--placeholder-text-color)'
              >
                {t(option.name)}
              </Typography>
            }
            name={name}
          />
        ))}
      </RadioGroup>
      {showError && (
        <Typography
          variant='caption'
          mb={'5px'}
          color='var(--error-text-color)'
        >
          {formik.errors[name]}
        </Typography>
      )}
    </FormControl>
  );
};

export default GroupRadioButton;
