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

const championSearchByList = [
  { id: 'user_name', name: 'User Name' },
  { id: 'location', name: 'Location' },
  { id: 'department', name: 'Department' },
  { id: 'state', name: 'State' },
  { id: 'city', name: 'City' },
];

const Filters = ({ organizationId, filtersFlag, apply, reset }: any) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorToast = useErrorToast('error');

  const [initialValues] = useState<any>({
    searchBy: championSearchByList[0],
    search: EMPTY_STRING,
  });

  useEffect(() => {
    const getSearchBy: any = searchParams.get('searchBy');
    formik.setFieldValue(
      'searchBy',
      _find(championSearchByList, { id: getSearchBy }) ||
        championSearchByList[0]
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
          `/coach/assignments/${organizationId}/assign-coach${`?searchBy=${
            values.searchBy?.id
          }&search=${encodeURIComponent(values.search)}`}`,
          { scroll: false }
        );
      } else if (filtersFlag) {
        apply(NULL);
        router.push(`/coach/assignments/${organizationId}/assign-coach`, {
          scroll: false,
        });
      } else {
        errorToast('Please enter search value.');
      }
    },
  });

  return (
    <Grid container alignItems='center' spacing={2} marginBottom={3.7}>
      <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
        <Form onSubmit={formik.handleSubmit} noValidate>
          <Stack direction='row' alignItems='center' flexWrap='wrap' gap={1.3}>
            <Box>
              <SelectBox
                list={championSearchByList}
                formik={formik}
                name='searchBy'
                placeHolder='-Select Search By-'
                optionKey='name'
                width={190}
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
                    router.push(
                      `/coach/assignments/${organizationId}/assign-coach`,
                      { scroll: false }
                    );
                  }
                }}
              />
            </Box>
          </Stack>
        </Form>
      </Grid>
    </Grid>
  );
};

export default Filters;
