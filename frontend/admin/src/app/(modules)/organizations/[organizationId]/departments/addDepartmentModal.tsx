// Libraries
import * as Yup from 'yup';
import { useRef, useState, useEffect } from 'react';
import { useFormik } from 'formik';
import _isEmpty from 'lodash/isEmpty';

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
import { getUpdatedFields } from '@common/helpers/defaults';

// API
import { useApiQueries } from '@/api';

const AddDepartmentModal = ({
  openModal,
  toggle,
  organizationId,
  editDetails,
  refresh,
}: any) => {
  const buttonRef: any = useRef(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const { addUpdateQuery } = useApiQueries();

  const [loading, setLoading] = useState(false);
  const [initialValues, setInitialValues] = useState<any>({
    departmentName: EMPTY_STRING,
    departmentDescription: EMPTY_STRING,
  });

  const setDefaultValue = async () => {
    const newInitialValues = {
      departmentName: editDetails?.dept_name || EMPTY_STRING,
      departmentDescription: editDetails?.dept_desc || EMPTY_STRING,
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
    departmentName: Yup.string().required('Department name is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: editDetails ? true : false,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
      setLoading(true);
      try {
        const response: any = await addUpdateQuery(
          editDetails ? '/department/update' : '/department/create',
          {
            id: editDetails ? editDetails?.id : UNDEFINED,
            company_id: organizationId,
            dept_name: updatedFields?.departmentName,
            dept_desc: updatedFields?.departmentDescription,
          },
          editDetails ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            editDetails
              ? 'Department has been updated successfully.'
              : 'Department has been created successfully.'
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
      title={`${editDetails ? 'Edit' : 'Add'} Department`}
      yesButtonText={editDetails ? 'Update' : 'Create'}
      yesButtonLoading={loading}
      content={
        <Form onSubmit={formik.handleSubmit} noValidate>
          <Input
            formik={formik}
            type='text'
            name='departmentName'
            label='Department Name'
            marginBottom={15}
            required
          />
          <Input
            formik={formik}
            type='textarea'
            name='departmentDescription'
            label='Department Description'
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

export default AddDepartmentModal;
