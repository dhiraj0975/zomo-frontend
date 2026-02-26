import Stack from '@mui/material/Stack';
import { useEffect } from 'react';
import Button from '@/components/Button';
import { BUTTON_TYPE, NULL, SCREEN_SOLUTION } from '@common/constants/defaults';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useSearchParams } from 'next/navigation';
import DatePicker from '@/components/DatePicker';
import _isEmpty from 'lodash/isEmpty';
import { setDatePicker } from '@common/helpers/date';

interface FilterProps {
  handleSubmit: (values: any) => void;
  handleReset: () => void;
}

const Filter = ({ handleSubmit, handleReset }: FilterProps) => {
  const searchParams = useSearchParams();
  const date: any = searchParams.get('date');

  const validationSchema = Yup.object().shape({
    date: Yup.date()
      .required('Date is required')
      .typeError('Please enter a valid date in the format MM-DD-YYYY'),
  });

  const formik = useFormik({
    initialValues: {
      date: NULL,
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
    formik.setFieldValue('date', setDatePicker(date));
  }, [date]);

  return (
    <Stack width={'100%'}>
      <Stack
        component={'form'}
        direction={{ sm: 'row' }}
        flexWrap={'wrap'}
        gap={'24px'}
        onSubmit={formik.handleSubmit}
      >
        <DatePicker
          formik={formik}
          name='date'
          label='Date'
          ltop={'-5px'}
          height={46}
          maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '220px'}
          disableFuture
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
    </Stack>
  );
};

export default Filter;
