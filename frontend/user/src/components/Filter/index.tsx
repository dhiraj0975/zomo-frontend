import Stack from '@mui/material/Stack';
import { useEffect } from 'react';
import Button from '@/components/Button';
import { BUTTON_TYPE } from '@common/constants/defaults';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useSearchParams } from 'next/navigation';
import SearchInput from '@/components/Input/searchInput';
import SelectBox from '@/components/SelectBox';

interface FilterProps {
  handleSubmit: (values: any) => void;
  handleReset?: () => void;
  validation?: boolean;
  customClearButtonText?: string;
  isShowSearchBy?: boolean;
  challengeDetails?: any;
}

const searchByList = [
  { id: 'department', title: 'Department' },
  { id: 'employee_id', title: 'Employee ID' },
  { id: 'name', title: 'Name' },
];

const Filter = ({
  handleSubmit,
  handleReset,
  validation = true,
  customClearButtonText = 'Clear',
  isShowSearchBy,
  challengeDetails,
}: FilterProps) => {
  const searchParams = useSearchParams();
  const searchStr: any = searchParams.get('search');

  const validationSchema = Yup.object().shape({
    searchValue: Yup.string().required('Please enter search value'),
  });

  const formik = useFormik({
    initialValues: {
      searchValue: '',
      filter_by: searchByList[0],
    },
    validationSchema: validation ? validationSchema : undefined,
    onSubmit: (values) => {
      if (values?.searchValue) {
        handleSubmit(values);
      }
    },
  });

  const handleFilterReset = () => {
    formik.resetForm();
    handleReset && handleReset();
  };

  useEffect(() => {
    if (searchStr) {
      formik.setFieldValue('searchValue', searchStr);
    } else {
      formik.resetForm();
    }
  }, [searchStr]);

  const filteredList = [
    ...searchByList,
    ...(challengeDetails?.is_team === 1
      ? [{ id: 'team', title: 'Team Name' }]
      : []),
  ];

  return (
    <Stack
      component={'form'}
      direction={{ xs: 'column', sm: 'row' }}
      gap={2}
      onSubmit={formik.handleSubmit}
    >
      {isShowSearchBy && (
        <SelectBox
          formik={formik}
          list={filteredList}
          placeHolder='filter_by'
          name='filter_by'
          disableClearable
          optionKey='title'
          disableSearchable
          mb='0'
          width={150}
          height={38}
          backgroundColor='var(--theme-opacity-10)'
          borderColor='var(--theme-opacity-10)'
          borderRadius='6px'
        />
      )}
      <SearchInput
        formik={formik}
        name={`searchValue`}
        value={formik?.values?.searchValue}
        placeholder='Search'
        closeIcon={false}
      />
      <Stack direction={'row'} gap={2}>
        <Button
          type={BUTTON_TYPE.SUBMIT}
          text='Filter'
          width={'auto'}
          minheight={40}
        />
        <Button
          className='outline-primary'
          text={customClearButtonText || 'Clear'}
          width={'auto'}
          onClick={handleFilterReset}
          minheight={40}
        />
      </Stack>
    </Stack>
  );
};

export default Filter;
