'use client';

// Libraries
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import moment from 'moment';
import _size from 'lodash/size';

// Common Components
import Button from '@/components/Button';
import DatePicker from '@/components/DatePicker';
import { Form, StatusSectionStyled } from '@/styles/common';
import SelectBox from '@/components/SelectBox';
import FocusError from '@/components/FocusError';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import Meta from '@/utils/meta';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
} from '@common/constants/defaults';
import { biometricResult } from '@/utils/breadcrumbList';
import { biometricReportCheckList } from '@common/mocks/reports';
import { getYearsList } from '@common/helpers/defaults';
import { setDatePickerFormat } from '@common/helpers/date';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationsList } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';

const BiometricResult = () => {
  const { getListQuery } = useApiQueries();

  useBreadcrumb('Biometric Result', biometricResult);
  const router = useRouter();
  const dispatch = useDispatch();
  const { isLoading, organizationsList } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [initialValues] = useState({
    access: biometricReportCheckList?.selectAccess[0],
    organization: NULL,
    year: NULL,
    fromDate: NULL,
    toDate: NULL,
  });

  const validationSchema = Yup.object().shape({
    organization: Yup.object().required('Organization is required.'),
    year: Yup.object().when('access', (condition, schema) =>
      condition[0]?.value === 1
        ? schema.required('Year date is required.')
        : schema.notRequired()
    ),
    fromDate: Yup.date().when('access', (condition, schema) =>
      condition[0]?.value === 0
        ? schema
            .required('From date is required.')
            .test(
              'is-before-toDate',
              'From date must be before to date',
              (value, context) => {
                const { toDate } = context.parent;
                if (toDate && value) {
                  return moment(value).isSameOrBefore(moment(toDate));
                }
                return true;
              }
            )
        : schema.notRequired()
    ),
    toDate: Yup.date().when('access', (condition, schema) =>
      condition[0]?.value === 0
        ? schema
            .required('To date is required.')
            .test(
              'is-after-fromDate',
              'To date must be after from date',
              (value, context) => {
                const { fromDate } = context.parent;
                if (fromDate && value) {
                  return moment(value).isSameOrAfter(moment(fromDate));
                }
                return true;
              }
            )
        : schema.notRequired()
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      //
    },
  });

  return (
    <Box>
      <Meta title='Biometric Result' description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>Biometric Report</Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Box>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Download'
                backgroundColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                width={107}
              />
            </Box>
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Cancel'
                backgroundColor='var(--color-button-background-secondary)'
                textColor='var(--color-button-text-secondary)'
                borderColor='var(--color-button-background-secondary)'
                onClick={() => router.push('/users/users-list')}
                width={87}
              />
            </Box>
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <RadioGroupButtons
            label='Select Access'
            list={biometricReportCheckList?.selectAccess}
            checked={formik?.values?.access}
            onClick={(value: any) => formik.setFieldValue('access', value)}
            marginBottom={2}
          />
          <SelectBox
            list={organizationsList}
            formik={formik}
            name='organization'
            placeHolder='-Select Organization-'
            onDropdownOpen={() => dispatch(setOrganizationsList(getListQuery))}
            label='Select Organization'
            optionKey='company_name'
            loading={isLoading === 'organizations'}
            marginBottom={15}
            required
          />
          {formik?.values?.access?.value === 1 ? (
            <SelectBox
              list={getYearsList()}
              formik={formik}
              name='year'
              placeHolder='-Select Year-'
              optionKey='title'
              label='Select Year'
              marginBottom={15}
              required
            />
          ) : (
            <Box>
              <Typography marginBottom={1.25}>Date Range</Typography>
              <Grid container spacing={{ xs: 2, sm: 2.5, md: 2.5 }}>
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                  <DatePicker
                    formik={formik}
                    name='fromDate'
                    label='From Date'
                    maxDate={setDatePickerFormat(formik?.values?.toDate)}
                    required
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                  <DatePicker
                    formik={formik}
                    name='toDate'
                    label='To Date'
                    minDate={setDatePickerFormat(formik?.values?.fromDate)}
                    required
                  />
                </Grid>
              </Grid>
            </Box>
          )}
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  BiometricResult,
  modulesAccess?.biometricResults?.biometricReport
);
