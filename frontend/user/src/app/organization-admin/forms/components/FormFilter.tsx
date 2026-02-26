// library
import { useEffect } from 'react';
import { useFormik } from 'formik';
import Stack from '@mui/material/Stack';
import * as Yup from 'yup';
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

interface FilterProps {
  handleSubmit: (values: any) => void;
  handleReset: () => void;
}

const FormFilter = ({ handleSubmit, handleReset }: FilterProps) => {
  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const searchStr: any = searchParams.get('search');
  const searchBy: any = searchParams.get('search_by');
  const status: any = searchParams.get('status');
  const filterByList: any[] = [
    { id: '', title: 'All' },
    { id: 'id', title: 'ID' },
    { id: 'title', title: 'Title' },
  ];
  const statusList: any[] = [
    { id: 2, title: 'All' },
    { id: 1, title: 'Active' },
    { id: 0, title: 'InActive' },
  ];

  const validationSchema = Yup.object().shape({
    searchValue: Yup.string().when('searchBy', (condition, schema) =>
      condition[0]?.id
        ? schema.required('Search Value Is Required')
        : schema.notRequired()
    ),
  });

  const formik = useFormik({
    initialValues: {
      searchValue: '',
      searchBy: filterByList[0],
      searchStatus: statusList[0],
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      if (
        values?.searchBy?.id ||
        values?.searchValue ||
        values?.searchStatus?.id !== 2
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
    formik.setFieldValue(
      'searchBy',
      _find(filterByList, (o) => o.id == searchBy) || filterByList[0]
    );
    formik.setFieldValue(
      'searchStatus',
      _find(statusList, (o) => o.id == status) || statusList[0]
    );
    formik.setFieldValue('searchValue', searchStr || '');
  }, [currentPage, currentLimit, searchBy, searchStr, status]);
  return (
    <Stack
      component={'form'}
      direction={'row'}
      flexWrap={'wrap'}
      width={'100%'}
      gap={'14px'}
      onSubmit={formik.handleSubmit}
    >
      <SelectBox
        list={filterByList}
        formik={formik}
        name={`searchBy`}
        value={formik?.values?.searchBy}
        placeHolder='Search By'
        label='Search By'
        optionKey='name'
        mb={'0'}
        ltop={'-5px'}
        height={46}
        maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '250px'}
        disableClearable
      />
      <Input
        formik={formik}
        type='text'
        name={`searchValue`}
        value={formik?.values?.searchValue}
        label='Search'
        placeHolder='Search'
        ltop={'-5px'}
        height={46}
        variant='outlined'
        maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '250px'}
      />
      <SelectBox
        list={statusList}
        formik={formik}
        name={`searchStatus`}
        value={formik?.values?.searchStatus}
        placeHolder='Status'
        label='Status'
        optionKey='name'
        ltop={'-5px'}
        mb={'0'}
        height={46}
        maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '250px'}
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

export default FormFilter;
