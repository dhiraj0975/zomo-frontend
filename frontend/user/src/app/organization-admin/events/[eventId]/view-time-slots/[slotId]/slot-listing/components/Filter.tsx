import Stack from '@mui/material/Stack';
import { useEffect } from 'react';
import Button from '@/components/Button';
import { BUTTON_TYPE, NULL } from '@common/constants/defaults';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useSearchParams } from 'next/navigation';
import DatePicker from '@/components/DatePicker';
import { setDatePicker } from '@common/helpers/date';

interface FilterProps {
  handleSubmit: (values: any) => void;
  handleReset: () => void;
}

const Filter = ({ handleSubmit, handleReset }: FilterProps) => {
  const searchParams = useSearchParams();
  const date: any = searchParams.get('date');

  const validationSchema = Yup.object().shape({
    date: Yup.date().typeError('Invalid date format'),
  });

  const formik = useFormik({
    initialValues: {
      date: NULL,
    },
    validationSchema,
    onSubmit: (values) => {
      if (values.date) {
        handleSubmit(values);
      }
    },
  });

  const handleFilterReset = () => {
    formik.resetForm();
    handleReset();
  };

  useEffect(() => {
    if (date) {
      formik.setFieldValue('date', setDatePicker(date));
    } else {
      formik.resetForm();
    }
  }, [date]);

  return (
    <Stack
      component={'form'}
      direction={{ xs: 'column', sm: 'row' }}
      gap={'24px'}
      onSubmit={formik.handleSubmit}
    >
      <DatePicker
        formik={formik}
        name='date'
        label='Date'
        height={46}
        ltop={'-5px'}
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
  );
};

export default Filter;
