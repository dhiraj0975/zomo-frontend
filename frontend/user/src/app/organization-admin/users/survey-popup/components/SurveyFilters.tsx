import Stack from '@mui/material/Stack';
import useMediaQuery from '@mui/material/useMediaQuery';
import SelectBox from '@/components/SelectBox';
import { useEffect } from 'react';
import Input from '@/components/Input';
import Button from '@/components/Button';
import { BUTTON_TYPE, SCREEN_SOLUTION } from '@common/constants/defaults';
import { searchByList } from '@common/mocks/defaults';
import { NULL } from '@common/constants/defaults';
import { useFormik } from 'formik';
import { useSearchParams } from 'next/navigation';
import _find from 'lodash/find';

interface FilterProps {
  handleSubmit: (values: any) => void;
  handleReset: () => void;
}

const SurveyFilters = ({ handleSubmit, handleReset }: FilterProps) => {
  const searchParams = useSearchParams();
  const searchStr: any = searchParams.get('search');
  const searchBy: any = searchParams.get('search_by');

  const formik = useFormik({
    initialValues: {
      searchValue: '',
      searchBy: NULL,
    },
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

  useEffect(() => {
    searchBy &&
      formik.setFieldValue(
        'searchBy',
        _find(searchByList.surveySearchByList, (o) => o.id == searchBy) || NULL
      );
    formik.setFieldValue('searchValue', searchStr || '');
  }, [searchStr, searchBy]);

  return (
    <Stack
      component={'form'}
      direction={'row'}
      flexWrap={'wrap'}
      width={'100%'}
      gap={'14px'}
      onSubmit={formik.handleSubmit}
    >
      <Input
        formik={formik}
        type='text'
        name={`searchValue`}
        value={formik?.values?.searchValue}
        label='Search'
        placeHolder='Search Value'
        ltop={'-5px'}
        height={46}
        variant='outlined'
        maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '200px'}
      />
      <SelectBox
        list={searchByList.surveySearchByList}
        formik={formik}
        name={`searchBy`}
        value={formik?.values?.searchBy}
        label='Status'
        placeHolder='Status'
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
          text='Reset'
          width={79}
          onClick={handleFilterReset}
        />
      </Stack>
    </Stack>
  );
};

export default SurveyFilters;
