import Stack from '@mui/material/Stack';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useEffect } from 'react';
import Button from '@/components/Button';
import {
  BUTTON_TYPE,
  EMPTY_STRING,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useSearchParams } from 'next/navigation';
import SelectBox from '@/components/SelectBox';
import DatePicker from '@/components/DatePicker';
import Input from '@/components/Input';
import _isEmpty from 'lodash/isEmpty';
import { setDatePicker } from '@common/helpers/date';

interface FilterProps {
  handleSubmit: (values: any) => void;
  handleReset: () => void;
}

const Filter = ({ handleSubmit, handleReset }: FilterProps) => {
  const searchParams = useSearchParams();
  const searchStr: any = searchParams.get('search');
  const search_by: any = searchParams.get('search_by');
  const status: any = searchParams.get('status');
  const date: any = searchParams.get('date');

  const validationSchema = Yup.object().shape({
    date: Yup.date()
      .typeError('Please enter a valid date in the format MM-DD-YYYY')
      .nullable(),
    searchValue: Yup.string().when('searchBy', (condition, schema) =>
      condition[0]?.id
        ? schema.required('Search Value Is Required')
        : schema.notRequired()
    ),
  });

  const filterByList: any[] = [
    { id: '', title: 'All' },
    { id: 'user_code', title: 'User Code' },
    { id: 'username', title: 'Username' },
    { id: 'user_name', title: 'Name' },
    { id: 'block_name', title: 'Block Name' },
    { id: 'plan_name', title: 'Plan Name' },
  ];

  const statusList: any[] = [
    { id: '', title: 'All' },
    { id: '0', title: 'Pending' },
    { id: '1', title: 'Approved' },
    { id: '2', title: 'Decline' },
  ];

  const formik = useFormik({
    initialValues: {
      searchBy: filterByList[0],
      status: statusList[0],
      searchValue: EMPTY_STRING,
      date: NULL,
    },
    validationSchema,
    onSubmit: (values) => {
      if (
        !_isEmpty(values.searchValue) ||
        !_isEmpty(values.date) ||
        values.status.id !== '' ||
        values.searchBy.id !== ''
      ) {
        handleSubmit(values);
      }
    },
  });

  const handleFilterReset = () => {
    formik.resetForm();
    handleReset();
  };

  useEffect(() => {
    formik.setFieldValue('to_date', searchStr ? searchStr : EMPTY_STRING);
    formik.setFieldValue(
      'search_by',
      search_by
        ? filterByList.find((item) => item.id === search_by)
        : filterByList[0]
    );
    formik.setFieldValue(
      'status',
      status ? statusList.find((item) => item.id === status) : statusList[0]
    );
    formik.setFieldValue('date', setDatePicker(date));
  }, [searchStr, search_by, date, status]);

  return (
    <Stack>
      <Stack
        component={'form'}
        direction={{ xs: 'column', sm: 'row' }}
        gap={'24px'}
        onSubmit={formik.handleSubmit}
      >
        <SelectBox
          list={filterByList}
          formik={formik}
          name={`searchBy`}
          value={formik?.values?.searchBy}
          label='Search By'
          placeHolder='Search By'
          optionKey='name'
          mb={'0'}
          height={46}
          ltop={-5}
          maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '250px'}
          disableClearable
        />
        <SelectBox
          list={statusList}
          formik={formik}
          name={`status`}
          value={formik?.values?.status}
          label='Status'
          placeHolder='Status'
          optionKey='name'
          mb={'0'}
          ltop={-5}
          height={46}
          maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '250px'}
          disableClearable
        />
        <Input
          formik={formik}
          name={`searchValue`}
          value={formik?.values?.searchValue}
          label='Search'
          placeHolder='Search'
          ltop={'-5px'}
          height={46}
          maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '250px'}
        />
        <DatePicker
          formik={formik}
          name='date'
          height={46}
          label='Date'
          ltop={'-5px'}
          maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '250px'}
        />
        <Stack direction={'row'} flexWrap={'wrap'} width={'100%'} gap={'10px'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            text='Filter'
            width={'auto'}
            height={46}
          />
          <Button
            className='outline-primary'
            text={'Clear'}
            width={'auto'}
            onClick={handleFilterReset}
            height={46}
          />
        </Stack>
      </Stack>
    </Stack>
  );
};

export default Filter;
