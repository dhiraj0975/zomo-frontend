// Libraries
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import _find from 'lodash/find';

// Common Components
import SelectBox from '@/components/SelectBox';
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

const quizCategorySearchByList = [
  { id: 'id', name: 'ID' },
  { id: 'name', name: 'Category Name' },
  { id: 'category_type', name: 'Category Type' },
];

const Filters = ({ filtersFlag, apply, reset }: any) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorToast = useErrorToast('error');

  const [initialValues] = useState<any>({
    searchBy: quizCategorySearchByList[0],
    search: EMPTY_STRING,
  });

  useEffect(() => {
    const getSearchBy: any = searchParams.get('searchBy');
    formik.setFieldValue(
      'searchBy',
      _find(quizCategorySearchByList, { id: getSearchBy }) ||
        quizCategorySearchByList[0]
    );
    formik.setFieldValue('search', searchParams.get('search') || EMPTY_STRING);
  }, []);

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      const setFilters: object = {
        filter_by: values.searchBy?.id || UNDEFINED,
        search_str: values.search || UNDEFINED,
      };
      const isEmpty = checkIsFilterEmpty(setFilters);
      if (!isEmpty) {
        if (!values.search) return errorToast('Please enter search value.');
        apply(setFilters);
        router.push(
          `/learning/categories${`?searchBy=${
            values.searchBy?.id
          }&search=${encodeURIComponent(values.search)}`}`
        );
      } else if (filtersFlag) {
        apply(NULL);
        router.push(`/learning/categories`);
      } else {
        errorToast('Please enter search value.');
      }
    },
  });

  return (
    <Grid container alignItems='center' spacing={2} marginBottom={3.7}>
      <Grid size={{ xs: 12, sm: 12, md: 10, lg: 10 }}>
        <Form onSubmit={formik.handleSubmit} noValidate>
          <Stack direction='row' alignItems='center' flexWrap='wrap' gap={1.3}>
            <Box>
              <SelectBox
                list={quizCategorySearchByList}
                formik={formik}
                name='searchBy'
                placeHolder='-Select Search By-'
                optionKey='name'
                width={170}
                disableClearable
              />
            </Box>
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
                    router.push(`/learning/categories`);
                  }
                }}
              />
            </Box>
          </Stack>
        </Form>
      </Grid>
      <Grid size={{ xs: 12, sm: 12, md: 2, lg: 2 }} sx={TableFilterStyled}>
        <Button
          variant={BUTTON_VARIANT_TYPE.CONTAINED}
          text='Add Category'
          onClick={() => router.push('/learning/categories/add')}
          width={132}
        />
      </Grid>
    </Grid>
  );
};

export default Filters;
