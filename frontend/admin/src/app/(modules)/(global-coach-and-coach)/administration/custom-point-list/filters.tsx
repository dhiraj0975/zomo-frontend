// Libraries
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import moment from 'moment';
import _find from 'lodash/find';

// Common Components
import DatePicker from '@/components/DatePicker';
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import Button from '@/components/Button';
import { Form } from '@/styles/common';

// Utils
import {
  BUTTON_TYPE,
  DATE_FORMATE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useErrorToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { passDateFormatInRequest } from '@common/helpers/date';

const customPointSearchByList = [
  { id: 'all', name: 'All' },
  { id: 'userId', name: 'User Id' },
  { id: 'userName', name: 'Username' },
  { id: 'fullName', name: 'Full Name' },
  { id: 'rewardName', name: 'Reward Name' },
  { id: 'activityName', name: 'Activity Name' },
  { id: 'point', name: 'Point' },
];

const Filters = ({ filtersFlag, apply, reset }: any) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorToast = useErrorToast('error');

  const [initialValues] = useState<any>({
    searchBy: customPointSearchByList[0],
    search: EMPTY_STRING,
    date: NULL,
  });

  useEffect(() => {
    const getSearchBy: any = searchParams.get('searchBy');
    formik.setFieldValue(
      'searchBy',
      _find(customPointSearchByList, { id: getSearchBy }) ||
        customPointSearchByList[0]
    );
    formik.setFieldValue('search', searchParams.get('search') || EMPTY_STRING);
    formik.setFieldValue(
      'date',
      searchParams.get('date') ? moment(searchParams.get('date')) : NULL
    );
  }, []);

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      const setFilters: object = {
        search_by:
          values.searchBy?.id !== 'all' ? values.searchBy?.id : UNDEFINED,
        search_str: values.search || UNDEFINED,
        date: passDateFormatInRequest(values.date, DATE_FORMATE.MM_DD_YYYY),
      };
      const isEmpty = checkIsFilterEmpty(setFilters);
      if (!isEmpty) {
        apply(setFilters);
        router.push(
          `/administration/custom-point-list${`?searchBy=${
            values.searchBy?.id !== 'all' ? values.searchBy?.id : EMPTY_STRING
          }&search=${encodeURIComponent(values.search)}&date=${
            values.date ? passDateFormatInRequest(values.date) : EMPTY_STRING
          }`}`
        );
      } else if (filtersFlag) {
        apply(NULL);
        router.push(`/administration/custom-point-list`);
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
          <SelectBox
            list={customPointSearchByList}
            formik={formik}
            name='searchBy'
            placeHolder='-Select Search By-'
            optionKey='name'
            width={140}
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
          <DatePicker
            formik={formik}
            placeHolder='Date'
            name='date'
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
                router.push(`/administration/custom-point-list`);
              }
            }}
          />
        </Box>
      </Stack>
    </Form>
  );
};

export default Filters;
