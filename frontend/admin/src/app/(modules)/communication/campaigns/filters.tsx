'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useSearchParams } from 'next/navigation';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import moment from 'moment';
import _size from 'lodash/size';
import _find from 'lodash/find';

// Common Components
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import Button from '@/components/Button';
import DatePicker from '@/components/DatePicker';
import { Form, FilterSectionStyled } from '@/styles/common';

// Utils
import { useErrorToast } from '@/utils/serverError';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  UNDEFINED,
  DATE_FORMATE,
  NULL,
} from '@common/constants/defaults';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { passDateFormatInRequest } from '@common/helpers/date';

const campaignStatusList = [
  { id: 0, title: 'Pending' },
  { id: 1, title: 'In Progress' },
  { id: 2, title: 'Complete' },
  { id: 4, title: 'Draft' },
  { id: 7, title: 'Get in approval' },
  { id: 6, title: 'Rejected' },
  { id: 9, title: 'Pause' },
  { id: 10, title: 'Get Restart Request' },
];

const Filters = ({ filtersFlag, apply, reset }: any) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorToast = useErrorToast('error');

  const [initialValues] = useState<any>({
    search: EMPTY_STRING,
    scheduleDate: NULL,
    status: NULL,
    createBy: NULL,
  });

  useEffect(() => {
    const getStatus: any = searchParams.get('status');
    const getCreateBy: any = searchParams.get('createBy');
    formik.setFieldValue(
      'scheduleDate',
      searchParams.get('scheduleDate')
        ? moment(searchParams.get('scheduleDate'))
        : NULL
    );
    formik.setFieldValue(
      'status',
      _find(campaignStatusList, { id: parseInt(getStatus) }) || NULL
    );
    formik.setFieldValue(
      'createBy',
      _find(campaignStatusList, { id: parseInt(getCreateBy) }) || NULL
    );
    formik.setFieldValue('search', searchParams.get('search') || EMPTY_STRING);
  }, []);

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      const setFilters: object = {
        search_str: values.search || UNDEFINED,
        schedule_date: passDateFormatInRequest(values.scheduleDate),
        status: values.status?.id !== 2 ? values.status?.id : UNDEFINED,
        create_by: values.searchBy?.id || UNDEFINED,
      };
      const isEmpty = checkIsFilterEmpty(setFilters);
      if (!isEmpty) {
        if (!values.search) return errorToast('Please enter search value.');
        apply(setFilters);
        router.push(
          `/communication/campaigns${`?search=${encodeURIComponent(
            values.search
          )}&scheduleDate=${
            values.scheduleDate
              ? passDateFormatInRequest(values.scheduleDate)
              : EMPTY_STRING
          }&status=${
            values.status?.id !== 2 ? values.status?.id : EMPTY_STRING
          }&create_by=${values.create_by?.id}`}`
        );
      } else if (filtersFlag) {
        apply(NULL);
        router.push(`/communication/campaigns`);
      } else {
        errorToast('Please enter search value.');
      }
    },
  });

  return (
    <Grid container alignItems='center' spacing={2} marginBottom={3.7}>
      <Grid size={{ xs: 12, sm: 12, md: 10.5, lg: 10.5 }}>
        <Form onSubmit={formik.handleSubmit} noValidate>
          <Stack direction='row' alignItems='center' flexWrap='wrap' gap={1.3}>
            <Box>
              <Input
                formik={formik}
                type='text'
                placeHolder='Search'
                name='search'
                width={172}
              />
            </Box>
            <Box>
              <DatePicker
                formik={formik}
                placeHolder='Schedule Date'
                name='scheduleDate'
                width={182}
                disableFuture
              />
            </Box>
            <Box>
              <SelectBox
                list={campaignStatusList}
                formik={formik}
                name='status'
                placeHolder='-Select Status-'
                optionKey='name'
                width={172}
                disableClearable
              />
            </Box>
            <Box>
              <SelectBox
                list={[]}
                formik={formik}
                name='createBy'
                placeHolder='-Select Create By-'
                optionKey='title'
                width={172}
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
                    router.push(`/communication/campaigns`);
                  }
                }}
              />
            </Box>
          </Stack>
        </Form>
      </Grid>
      <Grid
        size={{ xs: 12, sm: 12, md: 1.5, lg: 1.5 }}
        sx={FilterSectionStyled}
      >
        <Button
          variant={BUTTON_VARIANT_TYPE.CONTAINED}
          text='Create Campaign'
          onClick={() => router.push('/communication/campaigns/add')}
          width={155}
        />
      </Grid>
    </Grid>
  );
};

export default Filters;
