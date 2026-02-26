// Libraries
import * as Yup from 'yup';
import { useRef, useState, useEffect } from 'react';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';

// Common Components
import { Form } from '@/styles/common';
import Modal from '@/components/Modal';
import Input from '@/components/Input';

// Utils
import {
  EMPTY_STRING,
  NO_CHANGES_FOUND,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';

const AddDueDateTextModal = ({
  openModal,
  toggle,
  recordId,
  setRecordId,
  changeDueDateText,
}: any) => {
  const { addUpdateQuery } = useApiQueries();

  const buttonRef: any = useRef(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [initialValues] = useState({
    dueDateText: EMPTY_STRING,
  });

  useEffect(() => {
    formik.setFieldValue('dueDateText', recordId?.dueDateText || EMPTY_STRING);
  }, []);

  const validationSchema = Yup.object().shape({
    dueDateText: Yup.string().required('Due date text is required.'),
  });

  const closeModel = () => {
    formik.resetForm();
    setRecordId(NULL);
    toggle();
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      if (recordId?.dueDateText === values?.dueDateText)
        return errorToast(NO_CHANGES_FOUND);
      setLoading(true);
      try {
        const response: any = await addUpdateQuery(
          '/company/meta/update',
          {
            id: recordId?.id,
            due_date_text: values?.dueDateText,
          },
          'put'
        );
        if (response?.data?.success) {
          changeDueDateText(recordId?.id, values?.dueDateText);
          setLoading(false);
          closeModel();
          return successToast('Due date text has been updated successfully.');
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
      width={480}
      onClose={closeModel}
      onSave={() => buttonRef.current.click()}
      title={`${recordId?.dueDateText ? 'Edit' : 'Add'} Due Date Text`}
      yesButtonLoading={loading}
      content={
        <Box>
          <Form onSubmit={formik.handleSubmit} noValidate>
            <Input
              formik={formik}
              type='text'
              name='dueDateText'
              label='Due Date Text'
              marginBottom={15}
              required
            />
            {!loading && (
              <button ref={buttonRef} type='submit' className='hide' />
            )}
          </Form>
        </Box>
      }
    />
  );
};

export default AddDueDateTextModal;
