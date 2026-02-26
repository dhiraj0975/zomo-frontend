// Libraries
import * as Yup from 'yup';
import { useRef, useState, useEffect } from 'react';
import { useFormik } from 'formik';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import File from '@/components/Input/file';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import { Form } from '@/styles/common';
import Modal from '@/components/Modal';
import Input from '@/components/Input';
import FocusError from '@/components/FocusError';
import TextFormatter from '@/components/TextFormatter';

// Utils
import {
  EMPTY_STRING,
  DOCUMENT_EXTENSIONS,
  NO_CHANGES_FOUND,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { organizationCheckList } from '@common/mocks/organizations';
import { getUpdatedFields } from '@common/helpers/defaults';

// API
import { useApiQueries } from '@/api';

const AddDocumentModal = ({
  organizationId,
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
  const [initialValues, setInitialValues] = useState<any>({
    documentName: EMPTY_STRING,
    documentDescription: EMPTY_STRING,
    document: NULL,
    selectAccess: organizationCheckList?.selectAccess[0],
  });

  const setDefaultValue = async () => {
    const newInitialValues = {
      documentName: editDetails?.title || EMPTY_STRING,
      documentDescription: editDetails?.description || EMPTY_STRING,
      document: editDetails?.doc_name
        ? {
            file: NULL,
            uploadedFileView: editDetails?.doc_name,
          }
        : NULL,
      selectAccess:
        _find(organizationCheckList?.selectAccess, {
          value: editDetails?.is_login,
        }) || organizationCheckList?.selectAccess[0],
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
    documentName: Yup.string().required('Document name is required.'),
    documentDescription: Yup.string().required(
      'Document description is required.'
    ),
    document: Yup.object().required('Document is required.'),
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
      if (editDetails) data.append('id', editDetails?.id);
      if (organizationId !== 0) data.append('organization_id', organizationId);
      if (updatedFields?.document?.file)
        data.append('doc_name', updatedFields?.document?.file);
      if (updatedFields?.documentName)
        data.append('title', updatedFields?.documentName);
      if (updatedFields?.documentDescription)
        data.append('description', updatedFields?.documentDescription);
      data.append('is_login', values?.selectAccess?.value);
      data.append('is_global', organizationId === 0 ? 1 : 0);
      try {
        const response: any = await addUpdateQuery(
          editDetails
            ? '/data-management/document/update'
            : '/data-management/document/create',
          data,
          editDetails ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            editDetails
              ? 'Document has been updated successfully.'
              : 'Document has been created successfully.'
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
      title={`${editDetails ? 'Edit' : 'Add'} Document`}
      yesButtonText={editDetails ? 'Update' : 'Create'}
      yesButtonLoading={loading}
      content={
        <Form onSubmit={formik.handleSubmit} noValidate>
          <FocusError formik={formik} />
          <Input
            formik={formik}
            type='text'
            name='documentName'
            label='Document Name'
            marginBottom={15}
            required
          />
          <TextFormatter
            formik={formik}
            name='documentDescription'
            label='Document Description'
            marginBottom={2}
            required
          />
          <File
            formik={formik}
            name='document'
            label='Upload Document'
            acceptFile={DOCUMENT_EXTENSIONS}
            marginBottom={15}
            fileSize={100}
            required
          />
          <RadioGroupButtons
            label='Select Access'
            list={organizationCheckList?.selectAccess}
            checked={formik?.values?.selectAccess}
            onClick={(value: any) =>
              formik.setFieldValue('selectAccess', value)
            }
            flexDirection
          />
          {!loading && (
            <button ref={buttonRef} type='submit' className='hide' />
          )}
        </Form>
      }
    />
  );
};

export default AddDocumentModal;
