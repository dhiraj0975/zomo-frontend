'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useSearchParams } from 'next/navigation';
import InfoButton from '@/components/InfoButton';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import _find from 'lodash/find';

// Common Components
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import { Form, TableFilterStyled } from '@/styles/common';

// Utils
import ROLE from '@common/constants/roles';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
} from '@common/constants/defaults';
import { REPORT_TYPE } from '@/components/Report/mockData';
import { useErrorToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';

export const reportList = [
  {
    id: REPORT_TYPE.ANNUAL_COHORT,
    title: 'Annual Cohort',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
  },
  {
    id: REPORT_TYPE.HRA_COHORT,
    title: 'Cohort HRA',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
  },
  {
    id: REPORT_TYPE.INCENTIVE,
    title: 'Incentive',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ROLE.GLOBAL_COACH,
    ],
  },
  {
    id: REPORT_TYPE.MY_PLAN,
    title: 'My Plan',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
  },
];

const Filters = ({ filtersFlag, apply, reset }: any) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorToast = useErrorToast('error');

  const [initialValues] = useState<any>({
    report: NULL,
  });

  useEffect(() => {
    const getReport: any = searchParams.get('report');
    formik.setFieldValue(
      'report',
      _find(reportList, { id: parseInt(getReport) }) || NULL
    );
  }, []);

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      const setFilters: object = {
        report: values.report?.id,
      };
      const isEmpty = checkIsFilterEmpty(setFilters);
      if (!isEmpty) {
        apply(setFilters);
        router.push(`/report/report-download${`?report=${values.report?.id}`}`);
      } else if (filtersFlag) {
        apply(NULL);
        router.push(`/report/report-download`);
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
                    formik.resetForm();
                    if (filtersFlag) {
                      reset();
                      router.push(`/report/report-download`);
                    }
                  }}
                />
              </Box>
            </Stack>
          </Form>
        </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 3, lg: 3 }} sx={TableFilterStyled}>
          <Box className='flex-align-center' marginRight={2}>
            <InfoButton
              fontSize='medium'
              content='Only the reports that go to the report request will appear here. All other reports can be downloaded directly by clicking “Download Report.”'
            />
          </Box>
          <Button
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Download Report'
            onClick={() => router.push('/report/report-download/add-report')}
            width={150}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Filters;
