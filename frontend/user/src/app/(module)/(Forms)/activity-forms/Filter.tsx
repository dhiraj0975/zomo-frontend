'use client';
import React, { useEffect, useState } from 'react';
import Grid from '@mui/material/Grid';
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import { useFormik } from 'formik';
import _find from 'lodash/find';
import Input from '@/components/Input';
import TextFieldStyled from '@/components/DatePicker';
import {
  BUTTON_TYPE,
  DATE_FORMATE,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { statusOptions } from '@common/mocks/defaults';
import moment from 'moment';
import { useRouter, useSearchParams } from 'next/navigation';
import { useErrorToast } from '@/utils/serverError';
import { useTranslation } from '@/contexts/LangContext';

const SubmitFilter = ({ filtersFlag, apply, reset }: any) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorToast = useErrorToast('error');
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getStatus = searchParams.get('status');
    const findStatus = statusOptions.find((list) => list.id === getStatus);
    formik.setFieldValue('search', searchParams.get('search') || EMPTY_STRING);
    formik.setFieldValue('status', findStatus || { id: '', title: 'All' });
    formik.setFieldValue(
      'submittedDate',
      searchParams.get('submittedDate')
        ? moment(searchParams.get('submittedDate'))
        : NULL
    );
  }, [searchParams]);

  const formik = useFormik({
    initialValues: {
      search: '',
      status: {
        id: '',
        value: 'All',
      },
      submittedDate: NULL,
    },

    onSubmit: async (values) => {
      const setFilters = {
        search_str: values?.search || UNDEFINED,
        status: values?.status?.id || UNDEFINED,
        submitted_date: values.submittedDate
          ? moment(values.submittedDate).format(DATE_FORMATE.YYYY_MM_DD)
          : UNDEFINED,
      };

      const isEmpty = Object.values(setFilters).every(
        (value) => value === UNDEFINED
      );
      if (!isEmpty) {
        apply(setFilters);
        router.push(
          `/activity-forms?tab=1&search=${
            encodeURIComponent(values.search) || EMPTY_STRING
          }&status=${values.status.id || EMPTY_STRING}&submittedDate=${
            values.submittedDate
              ? moment(values.submittedDate).format(DATE_FORMATE.YYYY_MM_DD)
              : EMPTY_STRING
          }`
        );
      } else if (filtersFlag) {
        apply(NULL);
        router.push(`/activity-forms?tab=1`);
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
            id='outlined-basic'
            ltop={-4}
            height={46}
            placeHolder='Search'
            variant='outlined'
            name='search'
            mb={0}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3, lg: 2 }}>
          <TextFieldStyled
            formik={formik}
            name='submittedDate'
            label='Submitted Date'
            height={46}
            ltop={'-4px'}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3, lg: 2 }}>
          <SelectBox
            formik={formik}
            placeHolder='Status'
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
            loading={loading}
            text='Filter'
            width='66px'
            minwidth={66}
            height={42}
            mr={16}
          />
          <Button
            className='outline-primary'
            text='Clear'
            width='66px'
            minwidth={66}
            height={42}
            onClick={() => {
              formik.resetForm();
              if (filtersFlag) {
                reset();
                router.push(`/activity-forms?tab=1`);
              }
            }}
          />
        </Grid>
      </Grid>
    </form>
  );
};

export default SubmitFilter;
