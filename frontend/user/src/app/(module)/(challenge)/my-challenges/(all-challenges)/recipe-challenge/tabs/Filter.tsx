'use client';
import React, { useEffect, useState } from 'react';
import Grid from '@mui/material/Grid';
import Button from '@/components/Button';
import { useFormik } from 'formik';
import _find from 'lodash/find';
import Input from '@/components/Input';
import {
  BUTTON_TYPE,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { useRouter, useSearchParams } from 'next/navigation';
import { useErrorToast } from '@/utils/serverError';
import { useTranslation } from '@/contexts/LangContext';

const SubmitFilter = ({ listData, filtersFlag, apply, reset }: any) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorToast = useErrorToast('error');
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    formik.setFieldValue('search', searchParams.get('search') || EMPTY_STRING);
  }, [searchParams]);

  const formik = useFormik({
    initialValues: {
      search: '',
    },

    onSubmit: async (values) => {
      const setFilters = {
        search_str: values?.search || UNDEFINED,
      };

      const isEmpty = Object.values(setFilters).every(
        (value) => value === UNDEFINED
      );
      if (!isEmpty) {
        apply(setFilters);
        router.push(
          `/my-challenges/${
            listData?.challengeDetails?.challenge_id
          }?tab=1&search=${encodeURIComponent(values?.search) || EMPTY_STRING}`
        );
      } else if (filtersFlag) {
        apply(NULL);
        router.push(
          `/my-challenges/${listData?.challengeDetails?.challenge_id}?tab=1`
        );
      } else {
        errorToast(t('Please enter search value'));
      }
    },
  });

  return (
    <div>
      <form onSubmit={formik.handleSubmit}>
        <Grid
          container
          alignContent='center'
          spacing={{ md: 2, sm: 2, xs: 2 }}
          marginBottom={3}
          marginTop={3}
          alignItems={'center'}
        >
          <Grid size={{ xs: 12, sm: 6, md: 3, lg: 3 }}>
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
                reset();
                router.push(
                  `/my-challenges/${listData?.challengeDetails?.challenge_id}?tab=1`
                );
              }}
            />
          </Grid>
        </Grid>
      </form>
    </div>
  );
};

export default SubmitFilter;
