import Stack from '@mui/material/Stack';
import SelectBox from '@/components/SelectBox';
import { useEffect } from 'react';
import Input from '@/components/Input';
import useMediaQuery from '@mui/material/useMediaQuery';
import Button from '@/components/Button';
import { BUTTON_TYPE, NULL, SCREEN_SOLUTION } from '@common/constants/defaults';
import { searchByList } from '@common/mocks/defaults';
import _find from 'lodash/find';
import { useSearchParams } from 'next/navigation';
import * as Yup from 'yup';
import { useFormik } from 'formik';

interface FilterProps {
  handleSubmit: (values: any) => void;
  handleReset: () => void;
}

const Filters = ({ handleSubmit, handleReset }: FilterProps) => {
  const searchParams = useSearchParams();

  useEffect(() => {
    const searchStr: any = searchParams.get('search');
    const searchBy: any = searchParams.get('search_by');
    formik.setFieldValue(
      'searchBy',
      _find(searchByList.userSearchByList, (o) => o.id === searchBy) || NULL
    );
    formik.setFieldValue('searchValue', searchStr || '');
  }, []);

  const validationSchema = Yup.object().shape({
    searchValue: Yup.string().required('Please enter search value'),
    searchBy: Yup.object().required('Please select from list'),
  });

  const formik = useFormik({
    initialValues: {
      searchValue: '',
      searchBy: NULL,
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      if (values.searchValue || values.searchBy) {
        handleSubmit(values);
      } else {
        handleReset();
      }
    },
  });

  const handleFilterReset = () => {
    formik.resetForm();
    handleReset();
  };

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
        list={searchByList.userSearchByList}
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
      />
      <Input
        formik={formik}
        type='text'
        name={`searchValue`}
        value={formik?.values?.searchValue}
        label='Search'
        placeHolder='Search Value'
        height={46}
        variant='outlined'
        ltop={'-5px'}
        maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '250px'}
      />
      <Stack direction={'row'} flexWrap={'wrap'} gap={'14px'}>
        <Button type={BUTTON_TYPE.SUBMIT} text='Filter' width={75} />
        <Button
          className='outline-primary'
          text='Reset'
          width={79}
          onClick={handleFilterReset}
        />
      </Stack>
    </Stack>
  );
};

export default Filters;
