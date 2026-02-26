// Libraries
import { useRef, useState } from 'react';
import { useFormik } from 'formik';
import Typography from '@mui/material/Typography';

// Common Components
import { Form } from '@/styles/common';
import Modal from '@/components/Modal';
import Input from '@/components/Input';

// Utils
import { EMPTY_STRING, NULL } from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';

const DeclineModal = ({
  openModal,
  toggle,
  recordId,
  setRecordId,
  refresh,
}: any) => {
  const buttonRef: any = useRef(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const { addUpdateQuery } = useApiQueries();

  const [loading, setLoading] = useState(false);
  const [initialValues] = useState({
    reason: EMPTY_STRING,
  });

  const closeModel = () => {
    formik.resetForm();
    setRecordId(NULL);
    toggle();
  };

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const setPasswordObject: any = {
          id: recordId?.id,
          form_id: recordId?.formId,
          activity_id: recordId?.activityId,
          decline_reason: values?.reason,
          status: recordId?.status,
        };
        const response: any = await addUpdateQuery(
          '/activitytracker/submit-forms/update',
          setPasswordObject,
          'put'
        );
        if (response?.data?.success) {
          successToast(
            `Review has been ${
              recordId?.status === 1 ? 'approved' : 'declined'
            } successfully.`
          );
          setLoading(false);
          closeModel();
          return refresh();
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
      width={800}
      onClose={closeModel}
      onSave={() => buttonRef.current.click()}
      title={recordId?.formName}
      yesButtonText={recordId?.status === 1 ? 'Approve' : 'Decline'}
      yesButtonLoading={loading}
      content={
        <Form onSubmit={formik.handleSubmit} noValidate>
          <Typography
            fontSize={16}
            color='var(--color-title)'
            marginBottom={1.25}
          >
            {recordId?.userName}
          </Typography>
          <Typography
            fontSize={16}
            color='var(--color-title)'
            marginBottom={2.5}
          >
            <Typography variant='caption' fontSize={16} marginRight={0.375}>
              Submitted Date :
            </Typography>
            {recordId?.submittedDate}
          </Typography>
          <Typography fontSize={18} lineHeight={'26px'} marginBottom={2.5}>
            Are you sure that you want to{' '}
            {recordId?.status === 1 ? 'Approve' : 'Decline'}?
          </Typography>
          <Input
            formik={formik}
            type='textarea'
            name='reason'
            label={recordId?.status === 1 ? 'Comment' : 'Reason'}
            maxRows={5}
            height={150}
            marginBottom={15}
            multiline
          />
          {!loading && (
            <button ref={buttonRef} type='submit' className='hide' />
          )}
        </Form>
      }
    />
  );
};

export default DeclineModal;
