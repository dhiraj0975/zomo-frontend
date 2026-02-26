// Libraries
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';

// Common Components
import Input from '@/components/Input';
import Button from '@/components/Button';
import { Form, TableFilterStyled } from '@/styles/common';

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

const Filters = ({ filtersFlag, apply, reset }: any) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorToast = useErrorToast('error');

  const [initialValues] = useState<any>({
    search: EMPTY_STRING,
  });

  useEffect(() => {
    formik.setFieldValue('search', searchParams.get('search') || EMPTY_STRING);
  }, []);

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
          `/challenges/challenge-categories/healthy-habit-challenges${`?search=${encodeURIComponent(
            values.search
          )}`}`
        );
      } else if (filtersFlag) {
        apply(NULL);
        router.push(
          `/challenges/challenge-categories/healthy-habit-challenges`
        );
      } else {
        errorToast('Please enter search value.');
      }
    },
  });

  return (
    <Grid container alignItems='center' spacing={2} marginBottom={3.7}>
      <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
        <Form onSubmit={formik.handleSubmit} noValidate>
          <Stack direction='row' alignItems='center' flexWrap='wrap' gap={1.3}>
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
                  formik.resetForm();
                  if (filtersFlag) {
                    reset();
                    router.push(
                      `/challenges/challenge-categories/healthy-habit-challenges`
                    );
                  }
                }}
              />
            </Box>
          </Stack>
        </Form>
      </Grid>
      <Grid
        size={{ xs: 12, sm: 12, md: 6, lg: 6 }}
        gap={1.3}
        sx={TableFilterStyled}
        flexWrap='wrap'
      >
        <Button
          variant={BUTTON_VARIANT_TYPE.CONTAINED}
          text='Card Detail'
          onClick={() =>
            router.push(
              '/challenges/challenge-categories/healthy-habit-challenges/card-detail'
            )
          }
          width={110}
        />
        <Button
          variant={BUTTON_VARIANT_TYPE.CONTAINED}
          text='Square Detail'
          onClick={() =>
            router.push(
              '/challenges/challenge-categories/healthy-habit-challenges/square-detail'
            )
          }
          width={130}
        />
        <Button
          variant={BUTTON_VARIANT_TYPE.CONTAINED}
          text='Add Healthy Habit Challenge'
          onClick={() =>
            router.push(
              '/challenges/challenge-categories/healthy-habit-challenges/add'
            )
          }
          width={238}
        />
      </Grid>
    </Grid>
  );
};

export default Filters;
