// Libraries
import * as Yup from 'yup';
import { useRef, useState, useEffect } from 'react';
import { useFormik } from 'formik';

// Common Components
import { Form } from '@/styles/common';
import Modal from '@/components/Modal';
import Input from '@/components/Input';

// Utils
import {
  EMPTY_STRING,
  NO_CHANGES_FOUND,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';

const AddTagModal = ({
  openModal,
  toggle,
  editDetails,
  changeTagName,
}: any) => {
  const buttonRef: any = useRef(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const { addUpdateQuery } = useApiQueries();

  const [loading, setLoading] = useState(false);
  const [initialValues] = useState<any>({
    tagName: EMPTY_STRING,
  });

  useEffect(() => {
    formik.setFieldValue('tagName', editDetails?.name || EMPTY_STRING);
  }, []);

  const closeModel = () => {
    formik.resetForm();
    toggle();
  };

  const validationSchema = Yup.object().shape({
    tagName: Yup.string().required('Tag name is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      if (editDetails?.name === values?.tagName)
        return errorToast(NO_CHANGES_FOUND);
      setLoading(true);
      try {
        const response: any = await addUpdateQuery(
          editDetails
            ? '/emotional-wellbeing/tag/update'
            : '/emotional-wellbeing/tag/create',
          {
            id: editDetails ? editDetails?.id : UNDEFINED,
            name: values?.tagName,
          },
          editDetails ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          changeTagName(editDetails?.id, values?.tagName);
          setLoading(false);
          closeModel();
          return successToast(
            editDetails
              ? 'Tag has been updated successfully.'
              : 'Tag has been created successfully.'
          );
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
      title={`${editDetails ? 'Edit' : 'Add'} Tag`}
      yesButtonText={editDetails ? 'Update' : 'Create'}
      yesButtonLoading={loading}
      content={
        <Form onSubmit={formik.handleSubmit} noValidate>
          <Input
            formik={formik}
            type='text'
            name='tagName'
            label='Tag Name'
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

export default AddTagModal;
