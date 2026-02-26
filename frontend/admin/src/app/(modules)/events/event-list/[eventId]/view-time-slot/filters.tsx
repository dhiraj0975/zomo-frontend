// Libraries
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import moment from 'moment';

// Common Components
import DatePicker from '@/components/DatePicker';
import Button from '@/components/Button';
import { Form, TableFilterStyled } from '@/styles/common';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  DATE_FORMATE,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useErrorToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { passDateFormatInRequest } from '@common/helpers/date';

const Filters = ({ eventId, filtersFlag, apply, reset }: any) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorToast = useErrorToast('error');

  const [initialValues] = useState<any>({
    slotDate: NULL,
  });

  useEffect(() => {
    formik.setFieldValue(
      'slotDate',
      searchParams.get('slotDate') ? moment(searchParams.get('slotDate')) : NULL
    );
  }, []);

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      const setFilters: object = {
        search_str: passDateFormatInRequest(values.slotDate),
      };
      const isEmpty = checkIsFilterEmpty(setFilters);
      if (!isEmpty) {
        apply(setFilters);
        router.push(
          `/events/event-list/${eventId}/view-time-slot${`?slotDate=${
            values.slotDate
              ? passDateFormatInRequest(values.slotDate)
              : EMPTY_STRING
          }`}`
        );
      } else if (filtersFlag) {
        apply(NULL);
        router.push(`/events/event-list/${eventId}/view-time-slot`);
      } else {
        errorToast('Please enter search value.');
      }
    },
  });

  return (
    <Grid container alignItems='center' spacing={2} marginBottom={3.7}>
      <Grid size={{ xs: 12, sm: 12, md: 10, lg: 10 }}>
        <Form onSubmit={formik.handleSubmit} noValidate>
          <Stack direction='row' alignItems='center' flexWrap='wrap' gap={1.3}>
            <Box>
              <DatePicker
                formik={formik}
                placeHolder='Search Date'
                name='slotDate'
                width={182}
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
                    router.push(`/events/event-list/${eventId}/view-time-slot`);
                  }
                }}
              />
            </Box>
          </Stack>
        </Form>
      </Grid>
      <Grid size={{ xs: 12, sm: 12, md: 2, lg: 2 }} sx={TableFilterStyled}>
        <Button
          variant={BUTTON_VARIANT_TYPE.CONTAINED}
          text='Add Event Timeslot'
          onClick={() =>
            router.push(`/events/event-list/${eventId}/view-time-slot/add`)
          }
          width={172}
        />
      </Grid>
    </Grid>
  );
};

export default Filters;
