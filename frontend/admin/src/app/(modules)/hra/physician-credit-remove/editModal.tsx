// Libraries
import * as Yup from 'yup';
import { useState, useRef } from 'react';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import _find from 'lodash/find';

// Common Components
import Modal from '@/components/Modal';
import DatePicker from '@/components/DatePicker';
import { Form } from '@/styles/common';

// Utils
import { DATE_FORMATE, UNDEFINED, NULL } from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { passDateFormatInRequest } from '@common/helpers/date';

// API
import { useApiQueries } from '@/api';

const FrequencyModal = ({
  openModal,
  toggle,
  refresh,
  recordId,
  setRecordId,
  editDetails,
}: any) => {
  const buttonRef: any = useRef(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const { addUpdateQuery } = useApiQueries();

  const [loading, setLoading] = useState(false);
  const [initialValues] = useState<any>({
    changeDate: NULL,
  });

  const closeModel = () => {
    formik.resetForm();
    setRecordId(NULL);
    toggle();
  };

  const validationSchema = Yup.object().shape({
    changeDate: Yup.date().required('Change date is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const response: any = await addUpdateQuery(
          '/health-checkup/biometrics/physician-credit-update',
          {
            id: recordId?.id,
            date: passDateFormatInRequest(values?.changeDate),
            frm: recordId?.frm,
          },
          editDetails ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast('Change successfully changed.');
          refresh();
          setLoading(false);
          closeModel();
          return;
        }
        setLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  return (
    <Modal
      open={openModal}
      width={500}
      onClose={closeModel}
      onSave={() => buttonRef.current.click()}
      title='Change Date'
      yesButtonLoading={loading}
      content={
        <Form onSubmit={formik.handleSubmit} noValidate>
          <Box marginBottom={3.7}>
            <Typography marginBottom={1.25}>
              User Code :
              <Typography
                variant='caption'
                marginLeft={4.1}
                color='var(--color-button-background-alt)'
              >
                {recordId?.code}
              </Typography>
            </Typography>
            <Typography marginBottom={1.25}>
              User Name :
              <Typography
                variant='caption'
                marginLeft={3.5}
                color='var(--color-button-background-alt)'
              >
                {recordId?.name}
              </Typography>
            </Typography>
            <Typography>
              Existing Date :
              <Typography
                variant='caption'
                marginLeft={2}
                color='var(--color-button-background-alt)'
              >
                {recordId?.date}
              </Typography>
            </Typography>
          </Box>
          <DatePicker
            formik={formik}
            name='changeDate'
            label='Change Date'
            marginBottom={15}
            disableFuture
            required
          />
          {!loading && (
            <button ref={buttonRef} type='submit' className='hide' />
          )}
        </Form>
      }
    />
  );
};

export default FrequencyModal;
