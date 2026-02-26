// Libraries
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import moment from 'moment';

// Common Components
import SelectBox from '@/components/SelectBox';
import DatePicker from '@/components/DatePicker';
import Button from '@/components/Button';
import { Form, StatusSectionStyled } from '@/styles/common';

// Utils
import {
  setDatePickerFormat,
  passDateFormatInRequest,
} from '@common/helpers/date';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  DATE_FORMATE,
  NULL,
} from '@common/constants/defaults';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setActiveOrganizationsList } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';

const Filters = ({ loading, apply, reset }: any) => {
  const { getListQuery } = useApiQueries();

  const dispatch = useDispatch();
  const { isLoading, activeOrganizationsList } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [initialValues] = useState<any>({
    organization: NULL,
    fromDate: NULL,
    toDate: NULL,
  });

  const validationSchema = Yup.object().shape({
    organization: Yup.object().required('Organization is required.'),
    fromDate: Yup.date()
      .notRequired()
      .test(
        'is-required-if-toDate',
        'From date is required.',
        function (value) {
          const { toDate } = this.parent;
          if (toDate) {
            return !!value;
          }
          return true;
        }
      ),
    toDate: Yup.date()
      .notRequired()
      .test(
        'is-required-if-fromDate',
        'To date is required.',
        function (value) {
          const { fromDate } = this.parent;
          if (fromDate) {
            return !!value;
          }
          return true;
        }
      ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      const setFilters: object = {
        org_id: values?.organization?.id || NULL,
        start_date: passDateFormatInRequest(
          values?.fromDate,
          DATE_FORMATE.DD_MM_YYYY
        ),
        end_date: passDateFormatInRequest(
          values?.toDate,
          DATE_FORMATE.DD_MM_YYYY
        ),
        result_type: 1,
        type: 'questionnaire',
      };
      apply(setFilters);
    },
  });

  return (
    <Form onSubmit={formik.handleSubmit} noValidate>
      <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
        <Grid size={{ xs: 12, sm: 12, md: 8, lg: 8 }}>
          <Typography variant='h2'>Questionnaire Users</Typography>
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
        <SelectBox
          list={activeOrganizationsList}
          formik={formik}
          name='organization'
          label='Organization'
          placeHolder='-Select Organization-'
          onDropdownOpen={() =>
            dispatch(setActiveOrganizationsList(getListQuery))
          }
          optionKey='company_name'
          loading={isLoading === 'organizations'}
          marginBottom={15}
          required
        />
        <Grid container spacing={{ xs: 2, sm: 2.5, md: 2.5 }}>
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <DatePicker
              formik={formik}
              name='fromDate'
              label='From Date'
              maxDate={setDatePickerFormat(formik?.values?.toDate)}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <DatePicker
              formik={formik}
              name='toDate'
              label='To Date'
              minDate={setDatePickerFormat(formik?.values?.fromDate)}
            />
          </Grid>
        </Grid>
      </Box>
    </Form>
  );
};

export default Filters;
