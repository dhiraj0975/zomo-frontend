'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import moment from 'moment';
import _size from 'lodash/size';
import _find from 'lodash/find';

// Common Components
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import DatePicker from '@/components/DatePicker';
import Button from '@/components/Button';
import { Form } from '@/styles/common';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useErrorToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { passDateFormatInRequest } from '@common/helpers/date';

const formCustomizationTypeList = [
  { id: 0, title: 'All' },
  { id: 1, title: 'Physician Visit Form' },
  { id: 2, title: 'Dental Visit Form' },
  { id: 3, title: 'Optometry/ Ophthalmology Visit Form' },
  { id: 4, title: 'Tobacco Affidavit' },
  { id: 5, title: 'Biometric Screening Form' },
  { id: 6, title: 'Age/Gender Preventive Screening Form' },
];

const Filters = ({ filtersFlag, apply, reset }: any) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorToast = useErrorToast('error');

  const [initialValues] = useState<any>({
    search: EMPTY_STRING,
    formType: formCustomizationTypeList[0],
    date: NULL,
  });

  useEffect(() => {
    const getFormType: any = searchParams.get('formType');
    formik.setFieldValue('search', searchParams.get('search') || EMPTY_STRING);
    formik.setFieldValue(
      'formType',
      _find(formCustomizationTypeList, { id: parseInt(getFormType) }) ||
        formCustomizationTypeList[0]
    );
    formik.setFieldValue(
      'date',
      searchParams.get('date') ? moment(searchParams.get('date')) : NULL
    );
  }, []);

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      const setFilters: object = {
        search_str: values.search || UNDEFINED,
        form_type: values.formType?.id !== 0 ? values.formType?.id : UNDEFINED,
        date_obtain: passDateFormatInRequest(values.date),
      };
      const isEmpty = checkIsFilterEmpty(setFilters);
      if (!isEmpty) {
        apply(setFilters);
        router.push(
          `/data-management/submitted-forms${`?search=${encodeURIComponent(
            values.search
          )}&formType=${
            values.formType?.id !== 0 ? values.formType?.id : EMPTY_STRING
          }&date=${
            values.date ? passDateFormatInRequest(values.date) : EMPTY_STRING
          }`}`
        );
      } else if (filtersFlag) {
        apply(NULL);
        router.push(`/data-management/submitted-forms`);
      } else {
        errorToast('Please enter search value.');
      }
    },
  });

  return (
    <Form onSubmit={formik.handleSubmit} noValidate>
      <Stack
        direction='row'
        alignItems='center'
        flexWrap='wrap'
        gap={1.3}
        marginBottom={3.7}
      >
        <Box>
          <Input
            formik={formik}
            type='text'
            placeHolder='Search'
            name='search'
            width={235}
          />
        </Box>
        <Box>
          <SelectBox
            list={formCustomizationTypeList}
            formik={formik}
            name='formType'
            optionKey='title'
            width={235}
            disableClearable
          />
        </Box>
        <Box>
          <DatePicker
            formik={formik}
            placeHolder='Request Date'
            name='date'
            width={180}
            disableFuture
          />
        </Box>
        <Box>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Filter'
            backgroundColor='var(--color-button-background-alt)'
            borderColor='var(--color-button-background-alt)'
            width={75}
          />
        </Box>
        <Box>
          <Button
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Reset'
            backgroundColor='var(--color-button-background-secondary)'
            textColor='var(--color-button-text-secondary)'
            borderColor='var(--color-button-background-secondary)'
            width={79}
            onClick={() => {
              formik.resetForm();
              if (filtersFlag) {
                reset();
                router.push(`/data-management/submitted-forms`);
              }
            }}
          />
        </Box>
      </Stack>
    </Form>
  );
};

export default Filters;
