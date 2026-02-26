// Libraries
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import moment from 'moment';
import _size from 'lodash/size';
import _find from 'lodash/find';

// Common Components
import DatePicker from '@/components/DatePicker';
import Button from '@/components/Button';
import { Form } from '@/styles/common';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useErrorToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { passDateFormatInRequest } from '@common/helpers/date';

const Filters = ({ filtersFlag, apply, reset }: any) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorToast = useErrorToast('error');

  const [initialValues] = useState<any>({
    requestDate: NULL,
  });

  useEffect(() => {
    formik.setFieldValue(
      'requestDate',
      searchParams.get('requestDate')
        ? moment(searchParams.get('requestDate'))
        : NULL
    );
  }, []);

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      const setFilters: object = {
        status: values.status?.id !== 2 ? values.status?.id : UNDEFINED,
        search_str: passDateFormatInRequest(values.requestDate),
      };
      const isEmpty = checkIsFilterEmpty(setFilters);
      if (!isEmpty) {
        apply(setFilters);
        router.push(
          `/report/organization-census-details${`?requestDate=${
            values.requestDate
              ? passDateFormatInRequest(values.requestDate)
              : EMPTY_STRING
          }`}`
        );
      } else if (filtersFlag) {
        apply(NULL);
        router.push('/report/organization-census-details');
      } else {
        errorToast('Please enter search value.');
      }
    },
  });

  return (
    <Form onSubmit={formik.handleSubmit} noValidate>
      <Stack
        direction='row'
        alignItems='center'
        flexWrap='wrap'
        gap={1.3}
        marginBottom={3.7}
      >
        <Box>
          <DatePicker
            formik={formik}
            placeHolder='Request Date'
            name='requestDate'
            width={180}
            disableFuture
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
                router.push('/report/organization-census-details');
              }
            }}
          />
        </Box>
      </Stack>
    </Form>
  );
};

export default Filters;
