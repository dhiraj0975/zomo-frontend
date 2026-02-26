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
        const response: any = await addUpdateQuery(
          '/health-checkup/user-forms/decline',
          {
            id: recordId?.id,
            note: values?.reason,
            org_id: recordId?.org_id,
            user_id: recordId?.user_id,
            formName: recordId?.formName,
          },
          'put'
        );
        if (response?.data?.success) {
          successToast(
            `Form has been ${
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
      width={600}
      onClose={closeModel}
      onSave={() => buttonRef.current.click()}
      title={recordId?.userName}
      yesButtonText={recordId?.status === 1 ? 'Approve' : 'Decline'}
      yesButtonLoading={loading}
      content={
        <Form onSubmit={formik.handleSubmit} noValidate>
          <Typography
            fontSize={16}
            color='var(--color-title)'
            marginBottom={1.25}
          >
            <Typography variant='caption' fontSize={16} marginRight={0.375}>
              Form :
            </Typography>
            {recordId?.formName}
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
          <Typography
            fontSize={18}
            lineHeight={'26px'}
            marginBottom={2.5}
            textAlign='center'
          >
            Are you sure that you want to{' '}
            {recordId?.status === 1 ? 'approve' : 'decline'}?
          </Typography>
          <Input
            formik={formik}
            type='textarea'
            name='reason'
            label={recordId?.status === 1 ? 'Comment' : 'Reason'}
            maxRows={5}
            height={150}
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
