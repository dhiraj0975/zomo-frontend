'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import moment from 'moment';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _noop from 'lodash/noop';

// Common Components
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import DatePicker from '@/components/DatePicker';
import Button from '@/components/Button';
import { Form, TableFilterStyled } from '@/styles/common';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  UNDEFINED,
  DATE_FORMATE,
  NULL,
} from '@common/constants/defaults';
import { useErrorToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { passDateFormatInRequest } from '@common/helpers/date';

const searchBys = [
  { id: 'name', title: 'Client Name' },
  { id: 'usercode', title: 'User Id' },
  { id: 'fullname', title: 'Full Name' },
];

const status = [
  { id: 1, title: 'Include' },
  { id: 2, title: 'Exclude' },
];

const Filters = ({
  downloadLoading,
  filtersFlag,
  apply,
  reset,
  downloadReport,
}: any) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorToast = useErrorToast('error');

  const [initialValues] = useState<any>({
    searchBy: searchBys[0],
    search: EMPTY_STRING,
    status: status[0],
    date: NULL,
  });

  useEffect(() => {
    const getSearchBy: any = searchParams.get('searchBy');
    const getStatus: any = searchParams.get('status');
    formik.setFieldValue(
      'searchBy',
      _find(searchBys, { id: parseInt(getSearchBy) }) || searchBys[0]
    );
    formik.setFieldValue('search', searchParams.get('search') || EMPTY_STRING);
    formik.setFieldValue(
      'status',
      _find(status, { id: parseInt(getStatus) }) || status[0]
    );
    formik.setFieldValue(
      'date',
      searchParams.get('date') ? moment(searchParams.get('date')) : NULL
    );
  }, []);

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      const setFilters: object = {
        filter_by: values.searchBy.id || UNDEFINED,
        search_str: values.search || UNDEFINED,
        show_terminated_users: values.status.id || UNDEFINED,
        submission_date: passDateFormatInRequest(
          values.date,
          DATE_FORMATE.DD_MM_YYYY
        ),
      };
      const isEmpty = checkIsFilterEmpty(setFilters);
      if (!isEmpty) {
        apply(setFilters);
        router.push(
          `/health-checkup-program/report/age-gender-preventive-care-report${`?searchBy=${
            values.searchBy?.id || EMPTY_STRING
          }&search=${values.search || EMPTY_STRING}&status=${
            values.status?.id || EMPTY_STRING
          }&date=${
            values.date
              ? moment(values.date).format(DATE_FORMATE.DD_MM_YYYY)
              : EMPTY_STRING
          }`}`
        );
      } else if (filtersFlag) {
        apply(NULL);
        router.push(
          `/health-checkup-program/report/age-gender-preventive-care-report`
        );
      } else {
        errorToast('Please enter search value.');
      }
    },
  });

  return (
    <Grid container alignItems='center' spacing={2} marginBottom={3.7}>
      <Grid size={{ xs: 12, sm: 12, md: 10, lg: 10 }}>
        <Form onSubmit={formik.handleSubmit} noValidate>
          <Box display='flex' alignItems='center'>
            <Stack direction='row' spacing={1.3}>
              <Box>
                <SelectBox
                  list={searchBys}
                  formik={formik}
                  name='searchBy'
                  placeHolder='-Select-'
                  width={145}
                  disableClearable
                />
              </Box>
              <Box>
                <Input
                  formik={formik}
                  type='text'
                  name='search'
                  placeHolder='Search'
                  width={182}
                />
              </Box>
              <Box>
                <SelectBox
                  list={status}
                  formik={formik}
                  name='status'
                  placeHolder='-Select-'
                  width={135}
                  disableClearable
                />
              </Box>
              <Box>
                <DatePicker
                  formik={formik}
                  placeHolder='Submission Date'
                  name='date'
                  width={182}
                />
              </Box>
              <Box>
                <Button
                  type={BUTTON_TYPE.SUBMIT}
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Filter'
                  backgroundColor='var(--color-button-background-alt)'
                  borderColor='var(--color-button-background-alt)'
                  width={75}
                />
              </Box>
              <Box>
                <Button
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Reset'
                  backgroundColor='var(--color-button-background-secondary)'
                  textColor='var(--color-button-text-secondary)'
                  borderColor='var(--color-button-background-secondary)'
                  width={79}
                  onClick={() => {
                    formik.resetForm();
                    if (filtersFlag) {
                      reset();
                      router.push(
                        `/health-checkup-program/report/age-gender-preventive-care-report`
                      );
                    }
                  }}
                />
              </Box>
            </Stack>
          </Box>
        </Form>
      </Grid>
      <Grid size={{ xs: 12, sm: 12, md: 2, lg: 2 }} sx={TableFilterStyled}>
        <Button
          variant={BUTTON_VARIANT_TYPE.CONTAINED}
          text='Download Report'
          onClick={downloadReport}
          loading={downloadLoading}
          width={150}
        />
      </Grid>
    </Grid>
  );
};

export default Filters;
