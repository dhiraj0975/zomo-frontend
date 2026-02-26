// Libraries
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';

// Common Components
import Input from '@/components/Input';
import Button from '@/components/Button';
import { Form } from '@/styles/common';

// Utils
import { useErrorToast } from '@/utils/serverError';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { checkIsFilterEmpty } from '@common/helpers/defaults';

const Filters = ({
  filtersFlag,
  apply,
  reset,
  resetTableFilters,
  setResetTableFilters,
}: any) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorToast = useErrorToast('error');

  const [initialValues] = useState<any>({
    search: EMPTY_STRING,
  });

  useEffect(() => {
    formik.setFieldValue('search', searchParams.get('search') || EMPTY_STRING);
  }, []);

  useEffect(() => {
    if (resetTableFilters) {
      formik.resetForm();
      setResetTableFilters(false);
    }
  }, [resetTableFilters]);

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      const setFilters: object = {
        search_str: values.search || UNDEFINED,
      };
      const isEmpty = checkIsFilterEmpty(setFilters);
      if (!isEmpty) {
        apply(setFilters);
        router.push(
          `/health-checkup-program/report/aggregate-result-report${`?search=${encodeURIComponent(
            values.search
          )}`}`
        );
      } else if (filtersFlag) {
        apply(NULL);
        router.push(`/health-checkup-program/report/aggregate-result-report`);
      } else {
        errorToast('Please enter search value..');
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
        marginTop={3.7}
        marginBottom={3.7}
      >
        <Box>
          <Input
            formik={formik}
            type='text'
            placeHolder='Search'
            name='search'
            width={235}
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
              if (filtersFlag) {
                formik.resetForm();
                reset();
                router.push(
                  `/health-checkup-program/report/aggregate-result-report`
                );
              }
            }}
          />
        </Box>
      </Stack>
    </Form>
  );
};

export default Filters;
