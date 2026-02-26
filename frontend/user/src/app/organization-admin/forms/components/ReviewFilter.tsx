// library
import { useEffect } from 'react';
import { useFormik } from 'formik';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';
import { useSearchParams } from 'next/navigation';
import _find from 'lodash/find';

// utils
import {
  BUTTON_TYPE,
  LIMIT,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';

// contexts
import useMediaQuery from '@mui/material/useMediaQuery';

// components
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import Input from '@/components/Input';
import DatePicker from '@/components/DatePicker';

// api
import { setDatePicker } from '@common/helpers/date';

interface FilterProps {
  handleSubmit: (values: any) => void;
  handleReset: () => void;
}

const ReviewFilter = ({ handleSubmit, handleReset }: FilterProps) => {
  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const searchBy: any = searchParams.get('search_by');
  const searchStr: any = searchParams.get('search');
  const dateBy: any = searchParams.get('date_by');
  const submitted_date: any = searchParams.get('submitted_date');
  const status: any = searchParams.get('status');

  const filterByList: any[] = [
    { id: '', title: 'All' },
    { id: 'id', title: 'Id' },
    { id: 'title', title: 'Title' },
    { id: 'name', title: 'Name' },
    { id: 'activity_name', title: 'Activities' },
  ];
  const statusList: any[] = [
    { id: '', title: 'All' },
    { id: 0, title: 'Pending' },
    { id: 1, title: 'Approved' },
    { id: 2, title: 'Not Approved' },
  ];
  const dateTypeList: any[] = [
    {
      id: 'activity_date',
      title: 'Activity Completion Date',
    },
    {
      id: 'added_date',
      title: 'Submitted Date',
    },
  ];

  const formik = useFormik({
    initialValues: {
      searchBy: filterByList[0],
      searchValue: '',
      dateType: dateTypeList[0],
      submitted_date: NULL,
      searchStatus: statusList[0],
    },
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

  const handleFilterReset = () => {
    formik.resetForm();
    handleReset();
  };

  useEffect(() => {
    formik.setFieldValue(
      'searchBy',
      _find(filterByList, (o) => o.id == searchBy) || filterByList[0]
    );
    formik.setFieldValue(
      'searchStatus',
      _find(statusList, (o) => o.id == status) || statusList[0]
    );
    formik.setFieldValue(
      'dateType',
      _find(dateTypeList, (o) => o.id == dateBy) || dateTypeList[0]
    );
    formik.setFieldValue('submitted_date', setDatePicker(submitted_date));
    formik.setFieldValue('searchValue', searchStr || '');
  }, [
    currentPage,
    currentLimit,
    searchBy,
    searchStr,
    status,
    dateBy,
    submitted_date,
  ]);

  return (
    <Stack
      component={'form'}
      direction={'row'}
      flexWrap={'wrap'}
      width={'100%'}
      gap={'14px'}
      onSubmit={formik.handleSubmit}
      noValidate
    >
      <SelectBox
        list={filterByList}
        formik={formik}
        name={`searchBy`}
        placeHolder='Search By'
        label='Search By'
        optionKey='name'
        mb={'0'}
        ltop={'-5px'}
        height={46}
        maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '150px'}
        disableClearable
      />
      <Input
        formik={formik}
        type='text'
        name={`searchValue`}
        label='Search'
        placeHolder='Search'
        ltop={'-5px'}
        height={46}
        variant='outlined'
        maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '200px'}
      />
      <SelectBox
        list={dateTypeList}
        formik={formik}
        name={`dateType`}
        placeHolder='Date Type'
        label='Date Type'
        optionKey='name'
        mb={'0'}
        ltop={'-5px'}
        height={46}
        maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '250px'}
        disableClearable
      />
      <DatePicker
        formik={formik}
        name='submitted_date'
        label='Date'
        ltop={'-5px'}
        height={46}
        width='200px'
      />
      <SelectBox
        list={statusList}
        formik={formik}
        name={`searchStatus`}
        placeHolder='Status'
        label='Status'
        optionKey='name'
        mb={'0'}
        ltop={'-5px'}
        height={46}
        maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '200px'}
        disableClearable
      />
      <Stack direction={'row'} flexWrap={'wrap'} gap={'14px'}>
        <Button type={BUTTON_TYPE.SUBMIT} text='Filter' width={75} />
        <Button
          className='outline-primary'
          text={'Clear'}
          onClick={handleFilterReset}
        />
      </Stack>
    </Stack>
  );
};

export default ReviewFilter;
