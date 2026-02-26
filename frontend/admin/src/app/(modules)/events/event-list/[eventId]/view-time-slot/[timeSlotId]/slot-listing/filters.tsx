// Libraries
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import moment from 'moment';
import _join from 'lodash/join';
import _size from 'lodash/size';

// Common Components
import DatePicker from '@/components/DatePicker';
import Button from '@/components/Button';
import { Form, TableFilterStyled } from '@/styles/common';
import ChangeStatusModal from '@/components/Modal/changeStatusModal';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  UNDEFINED,
  DATE_FORMATE,
  NULL,
} from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { passDateFormatInRequest } from '@common/helpers/date';

// API
import { useApiQueries } from '@/api';

const Filters = ({
  eventId,
  timeSlotId,
  filtersFlag,
  apply,
  reset,
  selected,
  handleClearAllClick,
  setLoading,
  refresh,
}: any) => {
  const { addUpdateQuery } = useApiQueries();
  const router = useRouter();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [recordStatus, setRecordStatus] = useState<object | null | any>(NULL);
  const [buttonLoading, setButtonLoading] = useState<boolean | number>(false);
  const [changeStatusModal, setChangeStatusModal] = useState(false);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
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
      handleClearAllClick();
      const setFilters: object = {
        search_str: passDateFormatInRequest(values.slotDate),
      };
      const isEmpty = checkIsFilterEmpty(setFilters);
      if (!isEmpty) {
        apply(setFilters);
        router.push(
          `/events/event-list/${eventId}/view-time-slot/${timeSlotId}/slot-listing${`?slotDate=${
            values.slotDate
              ? passDateFormatInRequest(values.slotDate)
              : EMPTY_STRING
          }`}`
        );
      } else if (filtersFlag) {
        apply(NULL);
        router.push(
          `/events/event-list/${eventId}/view-time-slot/${timeSlotId}/slot-listing`
        );
      } else {
        errorToast('Please enter search value.');
      }
    },
  });

  const updateStatus = async () => {
    setLoading(true);
    setButtonLoading(recordStatus);
    if (recordStatus === 2) {
      setDeleteConfirmationModal(!deleteConfirmationModal);
    } else {
      setChangeStatusModal(!changeStatusModal);
    }
    try {
      const response: any = await addUpdateQuery(
        '/events/slots-timings/update-status',
        {
          id: _join(selected, ','),
          status: recordStatus,
        },
        'put'
      );
      if (response?.data?.success) {
        successToast(
          recordStatus === 2
            ? 'Slots has been deleted successfully.'
            : 'Slots status has been updated successfully.'
        );
        handleClearAllClick();
        setRecordStatus(NULL);
        setButtonLoading(false);
        return refresh();
      }
      handleClearAllClick();
      setRecordStatus(NULL);
      setLoading(false);
      setButtonLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  return (
    <Box>
      <ChangeStatusModal
        openModal={changeStatusModal}
        toggle={() => setChangeStatusModal(!changeStatusModal)}
        changeStatus={updateStatus}
        setRecordId={setRecordStatus}
        title={_size(selected) > 1 ? 'slots' : 'slot'}
      />
      <DeleteConfirmation
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={updateStatus}
        setRecordId={setRecordStatus}
        title={_size(selected) > 1 ? 'slots' : 'slot'}
      />
      <Grid container alignItems='center' spacing={2} marginBottom={3.7}>
        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
          <Form onSubmit={formik.handleSubmit} noValidate>
            <Stack
              direction='row'
              alignItems='center'
              flexWrap='wrap'
              gap={1.3}
            >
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
                    handleClearAllClick();
                    formik.resetForm();
                    if (filtersFlag) {
                      reset();
                      router.push(
                        `/events/event-list/${eventId}/view-time-slot/${timeSlotId}/slot-listing`
                      );
                    }
                  }}
                />
              </Box>
            </Stack>
          </Form>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 12, md: 6, lg: 6 }}
          gap={1.3}
          sx={TableFilterStyled}
          flexWrap='wrap'
        >
          <Button
            type={BUTTON_TYPE.SUBMIT}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Activate Selected'
            onClick={() => {
              setRecordStatus(1);
              setChangeStatusModal(!changeStatusModal);
            }}
            loading={buttonLoading === 1}
            disabled={_size(selected) === 0}
            width={160}
          />
          <Button
            type={BUTTON_TYPE.SUBMIT}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Deactivate Selected'
            backgroundColor='var(--color-text-error)'
            borderColor='var(--color-text-error)'
            onClick={() => {
              setRecordStatus(0);
              setChangeStatusModal(!changeStatusModal);
            }}
            loading={buttonLoading === 0}
            disabled={_size(selected) === 0}
            width={176}
          />
          <Button
            type={BUTTON_TYPE.SUBMIT}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Delete Selected'
            backgroundColor='var(--color-button-text-secondary)'
            borderColor='var(--color-button-text-secondary)'
            onClick={() => {
              setRecordStatus(2);
              setDeleteConfirmationModal(!deleteConfirmationModal);
            }}
            loading={buttonLoading === 2}
            disabled={_size(selected) === 0}
            width={148}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Filters;
