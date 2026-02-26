// Libraries
import * as Yup from 'yup';
import { useRef, useState } from 'react';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';

// Common Components
import { Form } from '@/styles/common';
import Modal from '@/components/Modal';
import Input from '@/components/Input';

// Utils
import { EMPTY_STRING, NULL } from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';

const AddCommonActivityModal = ({ openModal, toggle }: any) => {
  const buttonRef: any = useRef(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const { addUpdateQuery } = useApiQueries();

  const [loading, setLoading] = useState(false);
  const [initialValues] = useState<any>({
    activityName: EMPTY_STRING,
  });

  const validationSchema = Yup.object().shape({
    activityName: Yup.string().required('Activity name is required.'),
  });

  const closeModel = () => {
    formik.resetForm();
    toggle();
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const response: any = await addUpdateQuery('/activity/create', {
          activity_name: values.activityName,
          category_id: 20,
          accebility: 0,
          is_age_common: 1,
        });
        if (response?.data?.success) {
          successToast('Activity has been created successfully.');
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
      width={600}
      onClose={closeModel}
      onSave={() => buttonRef.current.click()}
      title='Manage A/G Common Activity'
      yesButtonText='Submit'
      yesButtonLoading={loading}
      content={
        <Box>
          <Form onSubmit={formik.handleSubmit} noValidate>
            <Input
              formik={formik}
              type='text'
              name='activityName'
              label='Activity Name'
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

export default AddCommonActivityModal;
