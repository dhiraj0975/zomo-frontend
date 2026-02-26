// Libraries
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

// Common Components
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
} from '@common/constants/defaults';
import { Form, StatusSectionStyled } from '@/styles/common';
import Input from '@/components/Input';
import Button from '@/components/Button';

const Filters = ({ loading, apply, reset }: any) => {
  const [initialValues] = useState<any>({
    searchNumber: EMPTY_STRING,
  });

  const validationSchema = Yup.object().shape({
    searchNumber: Yup.string().required('Search number is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      const setFilters: object = {
        search_str: values?.searchNumber || EMPTY_STRING,
        result_type: 1,
        type: 'individual',
      };
      apply(setFilters);
    },
  });

  return (
    <Form onSubmit={formik.handleSubmit} noValidate>
      <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
        <Grid size={{ xs: 12, sm: 12, md: 8, lg: 8 }}>
          <Typography variant='h2'>Individual Report</Typography>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 12, md: 4, lg: 4 }}
          gap={1.3}
          sx={StatusSectionStyled}
        >
          <Button
            type={BUTTON_TYPE.SUBMIT}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Filter'
            backgroundColor='var(--color-button-background-alt)'
            borderColor='var(--color-button-background-alt)'
            loading={loading}
            width={75}
          />
          <Button
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Clear'
            backgroundColor='var(--color-button-background-secondary)'
            textColor='var(--color-button-text-secondary)'
            borderColor='var(--color-button-background-secondary)'
            onClick={() => {
              formik.resetForm();
              reset();
            }}
            width={75}
          />
        </Grid>
      </Grid>
      <Box maxWidth={{ lg: '90%', xl: '80%' }}>
        <Input
          formik={formik}
          type='text'
          name='searchNumber'
          label='Search Number'
          marginBottom={15}
          required
        />
        <Box>
          <Typography marginBottom={1.25}>Note:</Typography>
          <Typography>
            Search By : Enter keyword like First Name, Last Name, Username,
            Email, Company Name, Departement Name, Location, City, State, Zip.
          </Typography>
        </Box>
      </Box>
    </Form>
  );
};

export default Filters;
