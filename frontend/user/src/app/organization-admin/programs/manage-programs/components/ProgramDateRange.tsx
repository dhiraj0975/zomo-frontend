import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import React from 'react';
import DatePicker from '@/components/DatePicker';
import { FormikProps } from 'formik';
import { useTranslation } from '@/contexts/LangContext';
import { DeleteSvg } from '@/images/module';
import { NULL } from '@common/constants/defaults';

interface Props {
  formik: FormikProps<any>;
  label?: string;
  s_name: string;
  e_name: string;
  f_name: string;
  r_name?: string;
  f_label?: string;
}
const ProgramDateRange = ({
  formik,
  label,
  s_name,
  e_name,
  f_name,
  r_name,
  f_label,
}: Props) => {
  const { t } = useTranslation();
  return (
    <Stack
      direction={'column'}
      gap={'14px'}
      sx={{
        padding: '14px',
        border: '1px solid var(--input-border-color)',
        borderRadius: '8px',
      }}
    >
      <Stack direction={'row'} justifyContent={'space-between'}>
        {label && (
          <Box display={'inline-flex'} gap={'2px'}>
            <Typography color={'var(--placeholder-text-color)'}>
              {t(label)}
            </Typography>
            <Typography variant='caption' color='var(--error-text-color)'>
              *
            </Typography>
          </Box>
        )}
        <IconButton
          onClick={() => {
            formik.setFieldValue(s_name, NULL);
            formik.setFieldTouched(s_name, false);
            formik.setFieldValue(e_name, NULL);
            formik.setFieldTouched(e_name, false);
            formik.setFieldValue(f_name, NULL);
            formik.setFieldTouched(f_name, false);
            if (r_name) {
              formik.setFieldValue(r_name, NULL);
              formik.setFieldTouched(r_name, false);
            }
          }}
          sx={{
            width: '32px',
            height: '32px',
          }}
        >
          <DeleteSvg fillColor='#F1416C' />
        </IconButton>
      </Stack>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        gap={{ xs: '16px', md: '24px' }}
      >
        <DatePicker
          formik={formik}
          name={s_name}
          value={formik?.values?.[s_name]}
          label='Beginning Date'
          required
        />
        <DatePicker
          formik={formik}
          name={e_name}
          value={formik?.values?.[e_name]}
          label='End Date'
          minDate={formik?.values?.[s_name]}
          required
        />
        <DatePicker
          formik={formik}
          name={f_name}
          value={formik?.values?.[f_name]}
          label={f_label || 'Fax Date'}
          minDate={formik?.values?.[e_name]}
          required
        />
        {r_name && (
          <DatePicker
            formik={formik}
            name={r_name}
            value={formik?.values?.[r_name]}
            minDate={formik?.values?.[s_name]}
            label='Reset form date'
            required
          />
        )}
      </Stack>
    </Stack>
  );
};

export default ProgramDateRange;
