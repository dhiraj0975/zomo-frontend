// library
import * as Yup from 'yup';
import { useEffect, Fragment } from 'react';
import { useFormik } from 'formik';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import _map from 'lodash/map';
import _size from 'lodash/size';
import { useSearchParams } from 'next/navigation';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';
import _isNull from 'lodash/isNull';
import _every from 'lodash/every';

// utils
import {
  BUTTON_TYPE,
  LIMIT,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';

// components
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import DatePicker from '@/components/DatePicker';

// api
import { setDatePicker } from '@common/helpers/date';
import { useTranslation } from '@/contexts/LangContext';
import moment from 'moment';

interface FilterProps {
  handleSubmit: (values: any) => void;
  handleReset: () => void;
  campaign_id: number | string;
}

const Filter = ({ handleSubmit, handleReset, campaign_id }: FilterProps) => {
  const { t } = useTranslation();

  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const search_by: any = searchParams.get('search_by');
  const firstStartDate: any = searchParams.get('firstStartDate');
  const firstEndDate: any = searchParams.get('firstEndDate');
  const secondStartDate: any = searchParams.get('secondStartDate');
  const secondEndDate: any = searchParams.get('secondEndDate');

  const filterByList: any[] = [
    { id: 1, title: t('Custom') },
    {
      id: 2,
      title: t('Difference from last 30 days'),
    },
    {
      id: 3,
      title: t('Difference from last 90 days'),
    },
    {
      id: 4,
      title: t('Difference from last 180 days'),
    },
    // {
    //   id: 5,
    //   title: t('Difference from last 365 days'),
    // },
  ];

  const validationSchema = Yup.object().shape({
    firstStartDate: Yup.date().when(['searchType'], (condition, schema) =>
      condition[0]?.id === 1
        ? schema.required('Start date is required')
        : schema.notRequired()
    ),
    firstEndDate: Yup.date().when(['searchType'], (condition, schema) =>
      condition[0]?.id === 1
        ? schema
            .required('End date is required')
            .test(
              'is-after-startDate',
              'End date must be after start date',
              (value, context) => {
                const { firstStartDate } = context.parent;
                if (firstStartDate && value) {
                  return moment(value).isSameOrAfter(moment(firstStartDate));
                }
                return true;
              }
            )
        : schema.notRequired()
    ),
    secondStartDate: Yup.date().when(['searchType'], (condition, schema) =>
      condition[0]?.id === 1
        ? schema.required('Start date is required')
        : schema.notRequired()
    ),
    secondEndDate: Yup.date().when(['searchType'], (condition, schema) =>
      condition[0]?.id === 1
        ? schema
            .required('End date is required')
            .test(
              'is-after-startDate',
              'End date must be after start date',
              (value, context) => {
                const { secondStartDate } = context.parent;
                if (secondStartDate && value) {
                  return moment(value).isSameOrAfter(moment(secondStartDate));
                }
                return true;
              }
            )
        : schema.notRequired()
    ),
  });

  const formik: any = useFormik({
    initialValues: {
      searchType: NULL,
      firstStartDate: NULL,
      firstEndDate: NULL,
      secondStartDate: NULL,
      secondEndDate: NULL,
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      const isEmpty = _every(values, _isNull);
      if (!isEmpty) {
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
      'searchType',
      _find(filterByList, (o) => o.id == search_by) || filterByList[0]
    );
    formik.setFieldValue('firstStartDate', setDatePicker(firstStartDate));
    formik.setFieldValue('firstEndDate', setDatePicker(firstEndDate));
    formik.setFieldValue('secondStartDate', setDatePicker(secondStartDate));
    formik.setFieldValue('secondEndDate', setDatePicker(secondEndDate));
  }, [
    currentPage,
    currentLimit,
    search_by,
    firstStartDate,
    firstEndDate,
    secondStartDate,
    secondEndDate,
  ]);

  useEffect(() => {
    formik.resetForm();
  }, [campaign_id]);

  const marginBottom =
    !isMobile &&
    (formik.touched.firstEndDate ||
      formik.touched.firstStartDate ||
      formik.touched.secondStartDate ||
      formik.touched.secondEndDate) &&
    (formik.errors.firstEndDate ||
      formik.errors.firstStartDate ||
      formik.errors.secondStartDate ||
      formik.errors.secondEndDate);

  return (
    <Stack
      component={'form'}
      direction={'row'}
      flexWrap={'wrap'}
      gap={'0.875rem'}
      onSubmit={formik.handleSubmit}
      noValidate
      alignItems={'flex-end'}
    >
      <SelectBox
        list={filterByList}
        formik={formik}
        name={`searchType`}
        placeHolder='Data Comparison Filter'
        label='Data Comparison Filter'
        optionKey='name'
        ltop={-5}
        height={46}
        disableClearable
        width={isMobile ? '100%' : '270px'}
        mb={marginBottom ? 28.5 : '0'}
        onChange={() => {
          formik.setErrors({});
          formik.setTouched({});
        }}
      />
      <Stack direction={'row'} gap={'0.875rem'} flexWrap={'wrap'}>
        {formik?.values?.searchType?.id === 1 && (
          <Fragment>
            <Stack gap={1}>
              <Typography fontWeight={400}>{t('Date Range 1')}</Typography>
              <Stack direction={'row'} gap={'0.875rem'} flexWrap={'wrap'}>
                <DatePicker
                  formik={formik}
                  name='firstStartDate'
                  label='Start Date'
                  ltop={'-5px'}
                  height={46}
                  maxDate={formik?.values?.firstEndDate}
                  width={isMobile ? '100%' : '180px'}
                />
                <DatePicker
                  formik={formik}
                  name='firstEndDate'
                  label='End Date'
                  ltop={'-5px'}
                  height={46}
                  minDate={formik.values.firstStartDate}
                  width={isMobile ? '100%' : '180px'}
                />
              </Stack>
            </Stack>
            <Stack gap={1}>
              <Typography fontWeight={400}>{t('Date Range 2')}</Typography>
              <Stack direction={'row'} gap={'0.875rem'} flexWrap={'wrap'}>
                <DatePicker
                  formik={formik}
                  name='secondStartDate'
                  label='Start Date'
                  ltop={'-5px'}
                  height={46}
                  maxDate={formik?.values?.secondEndDate}
                  width={isMobile ? '100%' : '180px'}
                />
                <DatePicker
                  formik={formik}
                  name='secondEndDate'
                  label='End Date'
                  ltop={'-5px'}
                  height={46}
                  minDate={formik.values.secondStartDate}
                  width={isMobile ? '100%' : '180px'}
                />
              </Stack>
            </Stack>
          </Fragment>
        )}
      </Stack>
      <Stack
        direction={'row'}
        gap={'0.875rem'}
        mb={marginBottom ? '28.5px' : '0'}
      >
        <Button
          type={BUTTON_TYPE.SUBMIT}
          text='Filter'
          formik={formik}
          width='fit-content'
          height={46}
        />
        <Button
          className='outline-primary'
          text={'Clear'}
          onClick={handleFilterReset}
          width='fit-content'
          height={46}
        />
      </Stack>
    </Stack>
  );
};

export default Filter;
