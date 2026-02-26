// Libraries
import { useEffect } from 'react';
import { useFormik } from 'formik';
import Stack from '@mui/material/Stack';
import useMediaQuery from '@mui/material/useMediaQuery';
import * as Yup from 'yup';
import _map from 'lodash/map';
import _size from 'lodash/size';
import { useSearchParams } from 'next/navigation';
import _find from 'lodash/find';

// Common Components
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import Input from '@/components/Input';

//  Utils
import {
  BUTTON_TYPE,
  LIMIT,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';

interface FilterProps {
  handleSubmit: (values: any) => void;
  handleReset: () => void;
}

const Filter = ({ handleSubmit, handleReset }: FilterProps) => {
  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const searchStr: any = searchParams.get('search');
  const searchBy: any = searchParams.get('search_by');
  const filterList = [
    { id: 'full_name', name: 'Name' },
    { id: 'on_health_plan', name: 'On Health Plan' },
    { id: 'dept_name', name: 'Department' },
    { id: 'loc_name', name: 'Location' },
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
      searchBy: filterList[0],
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      if (values?.searchBy?.id || values?.searchValue) {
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
      _find(filterList, (o) => o.id === searchBy) || filterList[0]
    );
    formik.setFieldValue('searchValue', searchStr || '');
  }, [currentPage, currentLimit, searchBy, searchStr]);

  return (
    <Stack
      component={'form'}
      direction={'row'}
      flexWrap={'wrap'}
      gap={'24px'}
      onSubmit={formik.handleSubmit}
    >
      <SelectBox
        list={filterList}
        formik={formik}
        name={`searchBy`}
        value={formik?.values?.searchBy}
        placeHolder='Search By'
        label='Search By'
        optionKey='name'
        ltop={-5}
        mb={'0'}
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
      <Stack direction={'row'} flexWrap={'wrap'} gap={'14px'}>
        <Button type={BUTTON_TYPE.SUBMIT} text='Filter' width={'auto'} />
        <Button
          text='Clear'
          className='outline-primary'
          width={'auto'}
          onClick={handleFilterReset}
        />
      </Stack>
    </Stack>
  );
};

export default Filter;
