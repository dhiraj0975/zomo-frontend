// Libraries
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import _find from 'lodash/find';
import _slice from 'lodash/slice';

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
import { statusList } from '@common/mocks/defaults';
import { useErrorToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';

export const eventSearchByList = [
  { id: 'event', title: 'Event Name' },
  { id: 'organization', title: 'Organization Name' },
  { id: 'global', title: 'Global Event' },
  { id: 'category', title: 'Category' },
];

const Filters = ({
  isGlobalCoach,
  categoryId,
  filtersFlag,
  apply,
  reset,
}: any) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorToast = useErrorToast('error');

  const [initialValues] = useState<any>({
    searchBy: eventSearchByList[0],
    search: EMPTY_STRING,
    status: statusList[0],
  });

  useEffect(() => {
    const getSearchBy: any = searchParams.get('searchBy');
    const getStatus: any = searchParams.get('status');
    formik.setFieldValue(
      'searchBy',
      _find(eventSearchByList, { id: getSearchBy }) || eventSearchByList[0]
    );
    formik.setFieldValue('search', searchParams.get('search') || EMPTY_STRING);
    formik.setFieldValue(
      'status',
      _find(statusList, { id: parseInt(getStatus) }) || statusList[0]
    );
  }, []);

  const basePath = categoryId
    ? `/events/event-list/${categoryId}`
    : `/events/event-list`;

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      const setFilters: object = {
        filter_by: values.searchBy?.id || UNDEFINED,
        search_str: values.search || UNDEFINED,
        status: values.status?.id !== 2 ? values.status?.id : UNDEFINED,
      };
      const isEmpty = checkIsFilterEmpty(setFilters);
      if (!isEmpty) {
        apply(setFilters);
        router.push(
          `${basePath}${`?searchBy=${
            values.searchBy?.id
          }&search=${encodeURIComponent(values.search)}&status=${
            values.status?.id !== 2 ? values.status?.id : EMPTY_STRING
          }`}`
        );
      } else if (filtersFlag) {
        apply(NULL);
        router.push(`${basePath}`);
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
                list={_slice(
                  eventSearchByList,
                  0,
                  isGlobalCoach && !categoryId ? 4 : 3
                )}
                formik={formik}
                name='searchBy'
                optionKey='title'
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
              <SelectBox
                list={statusList}
                formik={formik}
                name='status'
                optionKey='title'
                width={120}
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
                    router.push(`${basePath}`);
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
          text='Add Event'
          onClick={() => router.push('/events/event-list/add')}
          width={108}
        />
      </Grid>
    </Grid>
  );
};

export default Filters;
