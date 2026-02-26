// Libraries
import * as Yup from 'yup';
import { useRef, useState, useEffect } from 'react';
import { useFormik } from 'formik';

// Common Components
import { Form } from '@/styles/common';
import Modal from '@/components/Modal';
import TextFormatter from '@/components/TextFormatter';
import Input from '@/components/Input';

// Utils
import { EMPTY_STRING, NULL } from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';

const AddGlobalAgreementModal = ({ openModal, toggle }: any) => {
  const buttonRef: any = useRef(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const { getOneQuery, addUpdateQuery } = useApiQueries();

  const [loading, setLoading] = useState(false);
  const [initialValues] = useState<any>({
    title: EMPTY_STRING,
    agreementText: EMPTY_STRING,
  });

  const setDefaultMetaValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery('/company/meta/get-one', {
        a_popup_default_status: 1,
      });
      if (response?.data?.success) {
        formik.setFieldValue(
          'title',
          response?.data?.data?.a_popup_title || EMPTY_STRING
        );
        formik.setFieldValue(
          'agreementText',
          response?.data?.data?.a_popup_text || EMPTY_STRING
        );
        return setLoading(false);
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    setDefaultMetaValue();
  }, []);

  const closeModel = () => {
    formik.resetForm();
    toggle();
  };

  const validationSchema = Yup.object().shape({
    title: Yup.string().required('Title is required.'),
    agreementText: Yup.string().required('Agreement text is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const response: any = await addUpdateQuery('/company/meta/create', {
          a_popup_default_status: 1,
          a_popup_title: values?.title,
          a_popup_text: values?.agreementText,
        });
        if (response?.data?.success) {
          setLoading(false);
          closeModel();
          return successToast('Global agreement has been saved successfully.');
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
      title='Default Agreement Settings'
      yesButtonText='Save'
      yesButtonLoading={loading}
      content={
        <Form onSubmit={formik.handleSubmit} noValidate>
          <Input
            formik={formik}
            type='text'
            name='title'
            label='Default Agreement Title (Apply For All Organizations Default Agreement)'
            marginBottom={15}
            required
          />
          <TextFormatter
            formik={formik}
            name='agreementText'
            label='Default Agreement Text (Apply For All Organizations Default Agreement)'
            marginBottom={2}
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

export default AddGlobalAgreementModal;
