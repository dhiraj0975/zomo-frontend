import Stack from '@mui/material/Stack';
import { useEffect } from 'react';
import Button from '@/components/Button';
import { BUTTON_TYPE, NULL, SCREEN_SOLUTION } from '@common/constants/defaults';
import { useFormik } from 'formik';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useSearchParams } from 'next/navigation';
import SelectBox from '@/components/SelectBox';
import DatePicker from '@/components/DatePicker';
import moment from 'moment';
import * as Yup from 'yup';
import { setDatePicker } from '@common/helpers/date';

interface FilterProps {
  handleSubmit: (values: any) => void;
  handleReset: () => void;
}

const Filter = ({ handleSubmit, handleReset }: FilterProps) => {
  const searchParams = useSearchParams();
  const search_by: any = searchParams.get('search_by');
  const from_date: any = searchParams.get('from_date');
  const to_date: any = searchParams.get('to_date');

  const filterByList: any[] = [
    { id: '', title: 'All' },
    { id: '1', title: 'Yes' },
    { id: '2', title: 'No' },
    { id: '3', title: 'Decline to answer' },
  ];

  const formik = useFormik({
    initialValues: {
      search_by: filterByList[0],
      from_date: NULL,
      to_date: NULL,
    },
    validationSchema: Yup.object().shape({
      from_date: Yup.date()
        .nullable()
        .typeError('Please enter a valid date in the format MM-DD-YYYY')
        .test(
          'from_date-validation',
          'Required and must be before or same as To date',
          function (from_date) {
            const { to_date } = this.parent;
            if (!from_date && !to_date) {
              return true; // Both dates are empty, validation passes
            }
            if (!from_date && to_date) {
              return false; // From date is required if To date is provided
            }
            if (from_date && to_date && moment(from_date).isAfter(to_date)) {
              return false; // From date must not be after To date
            }
            return true; // Validation passes
          }
        ),
      to_date: Yup.date()
        .nullable()
        .typeError('Please enter a valid date in the format MM-DD-YYYY')
        .test(
          'to_date-validation',
          'Required and must be after or same as From date',
          function (to_date) {
            const { from_date } = this.parent;
            if (!from_date && !to_date) {
              return true; // Both dates are empty, validation passes
            }
            if (!to_date && from_date) {
              return false; // To date is required if From date is provided
            }
            if (from_date && to_date && moment(to_date).isBefore(from_date)) {
              return false; // To date must not be before From date
            }
            return true; // Validation passes
          }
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
    formik.setFieldValue(
      'search_by',
      search_by
        ? filterByList.find((item) => item.id === search_by)
        : filterByList[0]
    );
    formik.setFieldValue('from_date', setDatePicker(from_date));
    formik.setFieldValue('to_date', setDatePicker(to_date));
  }, [search_by, from_date, to_date]);

  return (
    <Stack
      component={'form'}
      direction={{ xs: 'column', sm: 'row' }}
      gap={'24px'}
      onSubmit={formik.handleSubmit}
    >
      <SelectBox
        list={filterByList}
        formik={formik}
        name={`search_by`}
        value={formik?.values?.search_by}
        label='Search By'
        placeHolder='Search By'
        optionKey='name'
        mb={'0'}
        ltop={-5}
        height={46}
        maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '250px'}
        disableClearable
      />
      <DatePicker
        formik={formik}
        name='from_date'
        label='From Date'
        ltop={'-5px'}
        height={46}
        maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '250px'}
        maxDate={formik.values.to_date}
      />
      <DatePicker
        formik={formik}
        name='to_date'
        label='To Date'
        ltop={'-5px'}
        height={46}
        maxWidth={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : '250px'}
        minDate={formik.values.from_date}
      />
      <Stack direction={'row'} flexWrap={'wrap'} gap={'14px'}>
        <Button type={BUTTON_TYPE.SUBMIT} text='Filter' height={46} />
        <Button
          className='outline-primary'
          text={'Clear'}
          onClick={handleFilterReset}
          height={46}
        />
      </Stack>
    </Stack>
  );
};

export default Filter;
