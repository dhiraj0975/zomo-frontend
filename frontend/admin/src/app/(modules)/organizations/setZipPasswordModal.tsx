// Libraries
import * as Yup from 'yup';
import { useEffect, useRef, useState } from 'react';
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

const SetZipPasswordModal = ({
  openModal,
  toggle,
  recordId,
  setRecordId,
  setNewAutomaticReportPassword,
}: any) => {
  const buttonRef: any = useRef(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const { addUpdateQuery } = useApiQueries();

  const [loading, setLoading] = useState(false);
  const [initialValues] = useState({
    zipPassword: EMPTY_STRING,
  });

  const validationSchema = Yup.object().shape({
    zipPassword: Yup.string()
      .min(8, 'Zip password must be at least 8 characters long.')
      .max(255, 'Zip password must be less than 255 characters long.')
      .required('Zip password is required.'),
  });

  useEffect(() => {
    formik.setFieldValue('zipPassword', recordId?.password || EMPTY_STRING);
  }, []);

  const closeModel = () => {
    formik.resetForm();
    setRecordId(NULL);
    toggle();
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      if (recordId?.password === values?.zipPassword)
        return errorToast(NO_CHANGES_FOUND);
      setLoading(true);
      try {
        const setPasswordObject: any = {
          org_id: recordId?.id,
          zip_report_password: values?.zipPassword,
        };
        const response: any = await addUpdateQuery(
          '/company/meta/update',
          setPasswordObject,
          'put'
        );
        if (response?.data?.success) {
          successToast('Zip password has been reset successfully.');
          setNewAutomaticReportPassword(recordId?.id, values?.zipPassword);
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
      width={480}
      onClose={closeModel}
      onSave={() => buttonRef.current.click()}
      title='Set Zip Password'
      yesButtonText='Confirm'
      yesButtonLoading={loading}
      content={
        <Box>
          <Form onSubmit={formik.handleSubmit} noValidate>
            <Input
              formik={formik}
              type='password'
              label='Enter Zip Password'
              name='zipPassword'
              isPassword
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

export default SetZipPasswordModal;
