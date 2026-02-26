import Stack from '@mui/material/Stack';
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
import useMediaQuery from '@mui/material/useMediaQuery';
import { useSearchParams } from 'next/navigation';
import DatePicker from '@/components/DatePicker';
import Input from '@/components/Input';
import Typography from '@mui/material/Typography';
import _isEmpty from 'lodash/isEmpty';
import { setDatePicker } from '@common/helpers/date';

interface FilterProps {
  handleSubmit: (values: any) => void;
  handleReset: () => void;
}

const Filter = ({ handleSubmit, handleReset }: FilterProps) => {
  const searchParams = useSearchParams();
  const searchStr: any = searchParams.get('search');
  const date: any = searchParams.get('date');

  const validationSchema = Yup.object()
    .shape({
      date: Yup.date()
        .typeError('Please enter a valid date in the format MM-DD-YYYY')
        .nullable(),
    })
    .test(
      'atLeastOneFilled',
      'At least one field must be selected',
      function (values: any) {
        const atLeastOneSelected = values?.['searchValue'] || values?.['date'];

        if (!atLeastOneSelected) {
          return this.createError({
            path: 'atLeastOneFilled',
            message: 'At least one field must be filled',
          });
        } else {
          return true;
        }
      }
    );

  const formik = useFormik({
    initialValues: {
      searchValue: '',
      date: NULL,
      atLeastOneFilled: EMPTY_STRING,
    },
    validationSchema,
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

  const handleFilterReset = () => {
    formik.resetForm();
    handleReset();
  };

  useEffect(() => {
    formik.setFieldValue('searchValue', searchStr ? searchStr : EMPTY_STRING);
    formik.setFieldValue('date', setDatePicker(date));
  }, [searchStr, date]);

  return (
    <Stack width={'100%'}>
      <Stack
        component={'form'}
        direction={{ sm: 'row' }}
        flexWrap={'wrap'}
        gap={'24px'}
        onSubmit={formik.handleSubmit}
      >
        <Input
          formik={formik}
          name={`searchValue`}
          value={formik?.values?.searchValue}
          label='Search'
          placeHolder='Search'
          ltop={'-5px'}
          height={46}
          maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '220px'}
        />
        <DatePicker
          formik={formik}
          name='date'
          label='Date'
          ltop={'-5px'}
          height={46}
          maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '220px'}
        />
        <Stack direction={'row'} gap={'10px'}>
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
      {formik?.touched.searchValue && formik?.errors?.['atLeastOneFilled'] && (
        <Typography variant='caption' color='var(--error-text-color)'>
          {formik?.errors?.['atLeastOneFilled']}
        </Typography>
      )}
    </Stack>
  );
};

export default Filter;
