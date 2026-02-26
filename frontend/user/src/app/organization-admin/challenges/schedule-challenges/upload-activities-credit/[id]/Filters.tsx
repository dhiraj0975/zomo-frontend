'use client';
import React, { useEffect, useState } from 'react';
import Grid from '@mui/material/Grid';
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import { useFormik } from 'formik';
import _find from 'lodash/find';
import Input from '@/components/Input';
import TextFieldStyled from '@/components/DatePicker';
import { ORG_ROUTE } from '@/utils/routeConstant';
import {
  BUTTON_TYPE,
  DATE_FORMATE,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import moment from 'moment';
import { useRouter, useSearchParams } from 'next/navigation';
import { useErrorToast } from '@/utils/serverError';
import { useTranslation } from '@/contexts/LangContext';

const statusOptions = [
  { id: '', value: 'All' },
  { id: 0, value: 'Required Mapping' },
  { id: 1, value: 'Completed' },
  { id: 4, value: 'Request Canceled' },
  { id: 3, value: 'Complete Import' },
  { id: 5, value: 'Import is in progress' },
];

const Filter = ({ filtersFlag, apply, reset, scheduleId }: any) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorToast = useErrorToast('error');

  useEffect(() => {
    const getStatus = searchParams.get('status');
    const findStatus = statusOptions.find((list) => list.id === getStatus);
    formik.setFieldValue('search', searchParams.get('search') || EMPTY_STRING);
    formik.setFieldValue('status', findStatus || statusOptions[0]);
    formik.setFieldValue(
      'request_date',
      searchParams.get('request_date')
        ? moment(searchParams.get('request_date'))
        : NULL
    );
  }, []);

  const formik = useFormik({
    initialValues: {
      search: '',
      status: statusOptions[0],
      request_date: NULL,
    },

    onSubmit: async (values) => {
      const setFilters = {
        search_str: values?.search || UNDEFINED,
        status: values?.status?.id ?? UNDEFINED,
        request_date: values?.request_date
          ? moment(values?.request_date).format(DATE_FORMATE.YYYY_MM_DD)
          : UNDEFINED,
      };
      const isEmpty = Object.values(setFilters).every(
        (value) => value === UNDEFINED
      );
      if (!isEmpty) {
        apply(setFilters);
        router.push(
          `${ORG_ROUTE.UPLOAD_ACTIVITIES_CREDIT}/${scheduleId}?&search=${
            encodeURIComponent(values?.search) || EMPTY_STRING
          }&status=${values?.status?.id ?? EMPTY_STRING}&request_date=${
            values?.request_date
              ? moment(values.request_date).format(DATE_FORMATE.YYYY_MM_DD)
              : EMPTY_STRING
          }`
        );
      } else if (filtersFlag) {
        apply(NULL);
      } else {
        errorToast('Please enter search value');
      }
    },
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <Grid
        container
        alignContent='center'
        spacing={{ md: 2, sm: 2, xs: 2 }}
        marginBottom={3}
        marginTop={3}
      >
        <Grid size={{ xs: 12, sm: 6, md: 3, lg: 2 }}>
          <Input
            formik={formik}
            type='text'
            name='search'
            label='Search'
            placeHolder='Search Value'
            height={46}
            variant='outlined'
            ltop={'-5px'}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3, lg: 2 }}>
          <TextFieldStyled
            formik={formik}
            name='request_date'
            label='Submitted Date'
            height={46}
            ltop={'-4px'}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3, lg: 2 }}>
          <SelectBox
            formik={formik}
            top={-1}
            label='Status'
            name='status'
            height={46}
            list={statusOptions}
            disableClearable
            optionKey='value'
            mb='0'
            disableSearchable
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3, lg: 2 }}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            text='Filter'
            width='66px'
            minwidth={66}
            height={46}
            mr={16}
          />
          <Button
            className='outline-primary'
            text='Clear'
            width='66px'
            minwidth={66}
            height={46}
            onClick={() => {
              formik.resetForm();
              reset();
              router.replace(
                `${ORG_ROUTE.UPLOAD_ACTIVITIES_CREDIT}/${scheduleId}`
              );
            }}
          />
        </Grid>
      </Grid>
    </form>
  );
};

export default Filter;
