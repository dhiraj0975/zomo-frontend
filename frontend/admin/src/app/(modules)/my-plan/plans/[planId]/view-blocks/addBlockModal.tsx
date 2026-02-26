// Libraries
import * as Yup from 'yup';
import { useRef, useState, useEffect } from 'react';
import { useFormik } from 'formik';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import { Form } from '@/styles/common';
import Modal from '@/components/Modal';
import Input from '@/components/Input';
import TextFormatter from '@/components/TextFormatter';
import File from '@/components/Input/file';
import UploadedFileView from '@/components/UploadedFileView';

// Utils
import {
  EMPTY_STRING,
  SUPPORTED_IMAGE_EXTENSIONS,
  NO_CHANGES_FOUND,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { getUpdatedFields } from '@common/helpers/defaults';

// API
import { useApiQueries } from '@/api';

const AddBlockModal = ({
  planId,
  openModal,
  toggle,
  editDetails,
  refresh,
}: any) => {
  const buttonRef: any = useRef(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const { addUpdateQuery } = useApiQueries();

  const [loading, setLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);
  const [initialValues, setInitialValues] = useState<any>({
    blockName: EMPTY_STRING,
    attachImage: NULL,
    description: EMPTY_STRING,
  });

  const setDefaultValue = async () => {
    const newInitialValues = {
      blockName: editDetails?.name || EMPTY_STRING,
      description: editDetails?.description || EMPTY_STRING,
      attachImage: editDetails?.icon
        ? {
            file: NULL,
            uploadedFileView: editDetails?.icon,
          }
        : NULL,
    };
    setInitialValues(newInitialValues);
  };

  useEffect(() => {
    if (editDetails) setDefaultValue();
  }, []);

  const closeModel = () => {
    formik.resetForm();
    toggle();
  };

  const validationSchema = Yup.object().shape({
    blockName: Yup.string().required('Block name is required.'),
    attachImage: Yup.object().required('Image is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: editDetails ? true : false,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
      setLoading(true);
      let data: any = new FormData();
      data.append('plan_id', planId);
      if (editDetails) data.append('id', editDetails?.id);
      if (updatedFields?.blockName) data.append('name', values?.blockName);
      if (
        updatedFields?.description ||
        updatedFields?.hasOwnProperty('description')
      )
        data.append('description', values?.description);
      if (values?.attachImage?.file)
        data.append('icon', values?.attachImage?.file);
      try {
        const response: any = await addUpdateQuery(
          editDetails ? '/my-plan/blocks/update' : '/my-plan/blocks/create',
          data,
          editDetails ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            editDetails
              ? 'Block has been updated successfully.'
              : 'Block has been created successfully.'
          );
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
      width={800}
      onClose={closeModel}
      onSave={() => buttonRef.current.click()}
      title={`${editDetails ? 'Edit' : 'Add'} Block`}
      yesButtonText={editDetails ? 'Update' : 'Create'}
      yesButtonLoading={loading}
      content={
        <Form onSubmit={formik.handleSubmit} noValidate>
          <Input
            formik={formik}
            type='text'
            name='blockName'
            label='Block Name'
            marginBottom={15}
            required
          />
          <File
            formik={formik}
            name='attachImage'
            label='Attach Image'
            acceptFile={SUPPORTED_IMAGE_EXTENSIONS}
            message='(Maximum file size: 2 MB :: Type : JPG, PNG, or JPEG only)'
            fileSize={2}
            marginBottom={15}
            required
          />
          <TextFormatter
            formik={formik}
            name='description'
            label='Description'
          />
          {!loading && (
            <button ref={buttonRef} type='submit' className='hide' />
          )}
        </Form>
      }
    />
  );
};

export default AddBlockModal;
