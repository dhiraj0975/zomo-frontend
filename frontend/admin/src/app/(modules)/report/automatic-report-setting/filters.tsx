'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import _find from 'lodash/find';
import _map from 'lodash/map';

// Common Components
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import { Form, TableFilterStyled } from '@/styles/common';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  EMPTY_ARRAY,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { statusList } from '@common/mocks/defaults';
import { checkIsFilterEmpty } from '@common/helpers/defaults';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const frequencyList = [
  { id: 'all', title: 'All' },
  { id: 1, title: 'Daily' },
  { id: 2, title: 'Weekly' },
  { id: 3, title: 'Bi-Weekly' },
  { id: 4, title: 'Monthly' },
  { id: 5, title: 'Yearly' },
];

const Filters = ({ filtersFlag, apply, reset }: any) => {
  const { getListQuery } = useApiQueries();

  const router = useRouter();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');

  const defaultReport = { id: 'all', title: 'All' };

  const [loading, setLoading] = useState(false);
  const [reportList, setReportList] = useState<any>(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    report: defaultReport,
    frequency: frequencyList[0],
    status: statusList[0],
  });

  const getReportsList = async () => {
    setLoading(true);
    try {
      const response: any = await getListQuery(
        endpoints?.report?.automaticReport?.predataField
      );
      if (response?.data?.success) {
        const getReport: any = searchParams.get('report');
        const reportList = _map(
          response?.data?.data?.report_list,
          (title, id) => ({
            id: Number(id),
            title,
          })
        );
        formik.setFieldValue(
          'report',
          _find(reportList, { id: parseInt(getReport) }) || defaultReport
        );
        setReportList([defaultReport, ...reportList]);
        return setLoading(false);
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    getReportsList();
    const getFrequency: any = searchParams.get('frequency');
    const getStatus: any = searchParams.get('status');
    formik.setFieldValue(
      'frequency',
      _find(frequencyList, { id: parseInt(getFrequency) }) || frequencyList[0]
    );
    formik.setFieldValue(
      'status',
      _find(statusList, { id: parseInt(getStatus) }) || statusList[0]
    );
  }, []);

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      const setFilters: object = {
        report: values.report?.id !== 'all' ? values.report?.id : UNDEFINED,
        frequency:
          values.frequency?.id !== 'all' ? values.frequency?.id : UNDEFINED,
        status: values.status?.id !== 2 ? values.status?.id : UNDEFINED,
      };
      const isEmpty = checkIsFilterEmpty(setFilters);
      if (!isEmpty) {
        apply(setFilters);
        router.push(
          `/report/automatic-report-setting${`?report=${
            values.report?.id !== 'all' ? values.report?.id : EMPTY_STRING
          }&frequency=${
            values.frequency?.id !== 'all' ? values.frequency?.id : EMPTY_STRING
          }&status=${
            values.status?.id !== 2 ? values.status?.id : EMPTY_STRING
          }`}`
        );
      } else if (filtersFlag) {
        apply(NULL);
        router.push(`/report/automatic-report-setting`);
      } else {
        errorToast('Please enter search value.');
      }
    },
  });

  return (
    <Box>
      <Grid container alignItems='center' spacing={2} marginBottom={3.7}>
        <Grid size={{ xs: 12, sm: 12, md: 9, lg: 9 }}>
          <Form onSubmit={formik.handleSubmit} noValidate>
            <Stack
              direction='row'
              alignItems='center'
              flexWrap='wrap'
              gap={1.3}
            >
              <Box>
                <SelectBox
                  list={reportList}
                  formik={formik}
                  name='report'
                  placeHolder='-Select Report-'
                  optionKey='title'
                  width={220}
                  loading={loading}
                  disableClearable
                />
              </Box>
              <Box>
                <SelectBox
                  list={frequencyList}
                  formik={formik}
                  name='frequency'
                  optionKey='title'
                  width={130}
                  disableClearable
                />
              </Box>
              <Box>
                <SelectBox
                  list={statusList}
                  formik={formik}
                  name='status'
                  optionKey='title'
                  width={130}
                  disableClearable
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
                    formik.resetForm({
                      values: {
                        ...initialValues,
                        report: defaultReport,
                      },
                    });
                    if (filtersFlag) {
                      reset();
                      router.push(`/report/automatic-report-setting`);
                    }
                  }}
                />
              </Box>
            </Stack>
          </Form>
        </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 3, lg: 3 }} sx={TableFilterStyled}>
          <Button
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Add Report'
            onClick={() =>
              router.push('/report/automatic-report-setting/add-report')
            }
            width={110}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Filters;
