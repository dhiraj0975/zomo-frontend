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
import { commonStatusList } from '@common/mocks/defaults';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  UNDEFINED,
  DATE_FORMATE,
  NULL,
} from '@common/constants/defaults';
import { useErrorToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { passDateFormatInRequest } from '@common/helpers/date';

const myPlaActivityApprovalSearchByList = [
  { id: 'all', name: 'All' },
  { id: 'user_code', name: 'User Code' },
  { id: 'username', name: 'Username' },
  { id: 'user_name', name: 'Name' },
  { id: 'plan_name', name: 'Plan Name' },
  { id: 'block_name', name: 'Block Name' },
];

const Filters = ({ filtersFlag, apply, reset }: any) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorToast = useErrorToast('error');

  const [initialValues] = useState<any>({
    searchBy: myPlaActivityApprovalSearchByList[0],
    search: EMPTY_STRING,
    status: commonStatusList[0],
    uploadDate: NULL,
  });

  useEffect(() => {
    const getSearchBy: any = searchParams.get('searchBy');
    const getStatus: any = searchParams.get('status');
    formik.setFieldValue(
      'searchBy',
      _find(myPlaActivityApprovalSearchByList, { id: getSearchBy }) ||
        myPlaActivityApprovalSearchByList[0]
    );
    formik.setFieldValue(
      'status',
      _find(commonStatusList, { id: parseInt(getStatus) }) ||
        commonStatusList[0]
    );
    formik.setFieldValue('search', searchParams.get('search') || EMPTY_STRING);
    formik.setFieldValue(
      'uploadDate',
      searchParams.get('uploadDate')
        ? moment(searchParams.get('uploadDate'))
        : NULL
    );
  }, []);

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      const setFilters: object = {
        filter_by:
          values.searchBy?.id !== 'all' ? values.searchBy?.id : UNDEFINED,
        search_str: values.search || UNDEFINED,
        status: values.status?.id !== 3 ? values.status?.id : UNDEFINED,
        upload_date: passDateFormatInRequest(values.uploadDate),
      };
      const isEmpty = checkIsFilterEmpty(setFilters);
      if (!isEmpty) {
        apply(setFilters);
        router.push(
          `/my-plan/activity-approvals${`?searchBy=${
            values.searchBy?.id !== 'all' ? values.searchBy?.id : EMPTY_STRING
          }&search=${encodeURIComponent(values.search)}&status=${
            values.status?.id !== 3 ? values.status?.id : EMPTY_STRING
          }&uploadDate=${
            values.uploadDate
              ? passDateFormatInRequest(values.uploadDate)
              : EMPTY_STRING
          }`}`
        );
      } else if (filtersFlag) {
        apply(NULL);
        router.push(`/my-plan/activity-approvals`);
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
            list={myPlaActivityApprovalSearchByList}
            formik={formik}
            name='searchBy'
            placeHolder='-Select Search By-'
            optionKey='name'
            width={145}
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
            list={commonStatusList}
            formik={formik}
            name='status'
            optionKey='title'
            width={130}
            disableClearable
          />
        </Box>
        <Box>
          <DatePicker
            formik={formik}
            placeHolder='Upload Date'
            name='uploadDate'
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
                router.push(`/my-plan/activity-approvals`);
              }
            }}
          />
        </Box>
      </Stack>
    </Form>
  );
};

export default Filters;
