import useMediaQuery from '@mui/material/useMediaQuery';
import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import React, { useEffect } from 'react';
import Button from '@/components/Button';
import {
  BUTTON_TYPE,
  EMPTY_STRING,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import SelectBox from '@/components/SelectBox';
import { useSearchParams } from 'next/navigation';
import Input from '@/components/Input';
import _find from 'lodash/find';
import * as Yup from 'yup';

interface FilterProps {
  handleSubmit: (values: any) => void;
  handleReset: () => void;
}

const Filter = ({ handleSubmit, handleReset }: FilterProps) => {
  const searchParams = useSearchParams();
  const searchStr: any = searchParams.get('search');
  const filterBy: any = searchParams.get('filter_by');
  const status: any = searchParams.get('status');

  const filterByList = [
    { id: 'all', title: 'All' },
    { id: 'email', title: 'Email' },
    { id: 'name', title: 'Name' },
  ];
  const statusList = [
    { id: '0', title: 'Pending' },
    { id: '2', title: 'In Progress' },
    { id: '1', title: 'Send' },
    { id: '3', title: 'Not Send' },
  ];

  const formik = useFormik({
    initialValues: {
      filterBy: filterByList[0],
      searchValue: EMPTY_STRING,
      status: NULL,
    },
    validationSchema: Yup.object().shape({
      searchValue: Yup.string().when('status', (condition, schema) =>
        condition[0] === NULL
          ? schema.required('Search Value Is Required')
          : schema.notRequired()
      ),
    }),
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

  const handleFilterReset = () => {
    formik.resetForm();
    handleReset();
  };

  useEffect(() => {
    formik.setFieldValue('searchValue', searchStr || EMPTY_STRING);
    formik.setFieldValue(
      'filterBy',
      _find(filterByList, { id: filterBy }) || filterByList[0]
    );
    formik.setFieldValue('status', _find(statusList, { id: status }) || NULL);
  }, [searchStr, filterBy, status]);

  return (
    <Stack
      component={'form'}
      onSubmit={formik.handleSubmit}
      direction={'row'}
      flexWrap={'wrap'}
      gap={'24px'}
    >
      <SelectBox
        list={filterByList}
        formik={formik}
        name={`filterBy`}
        value={formik?.values?.filterBy}
        placeHolder='Search By'
        label='Search By'
        optionKey='title'
        mb={'0'}
        ltop={-5}
        height={46}
        maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '200px'}
        disableClearable
      />
      <Input
        formik={formik}
        name='searchValue'
        placeHolder='Search'
        label='Search'
        ltop={'-5px'}
        maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '200px'}
        height={46}
      />
      <SelectBox
        list={statusList}
        formik={formik}
        name={`status`}
        value={formik?.values?.status}
        placeHolder='Status'
        label='Status'
        optionKey='name'
        mb={'0'}
        ltop={-5}
        height={46}
        maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '200px'}
      />
      <Stack direction={'row'} flexWrap={'wrap'} gap={'14px'}>
        <Button type={BUTTON_TYPE.SUBMIT} text='Filter' width={75} />
        <Button
          className='outline-primary'
          text='Clear'
          width={79}
          onClick={handleFilterReset}
        />
      </Stack>
    </Stack>
  );
};

export default Filter;
