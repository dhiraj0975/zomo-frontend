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
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { EMPTY_STRING, NULL } from '@common/constants/defaults';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const AddTextModal = ({
  openModal,
  toggle,
  menu,
  subMenu,
  language,
  addNewText,
}: any) => {
  const buttonRef: any = useRef(NULL);

  const { getListQuery } = useApiQueries();
  const serverErrorToast = useServerToast();

  const successToast = useErrorToast('success');

  const [loading, setLoading] = useState(false);
  const [initialValues] = useState({
    key: EMPTY_STRING,
    value: EMPTY_STRING,
  });

  const validationSchema = Yup.object().shape({
    key: Yup.string().required('Key is required.'),
    value: Yup.string().required('Value is required.'),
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
      const responseBody = {
        key: values?.key,
        value: values?.value,
        menu: menu,
        sub_menu: subMenu,
        language: language,
        type: 'Static',
      };
      try {
        const response: any = await getListQuery(
          endpoints?.languages?.translation?.add,
          responseBody
        );
        if (response?.data?.success) {
          successToast('Text has been added successfully.');
          addNewText({ key: values.key, value: values.value });
          closeModel();
          return setLoading(false);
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
      title='Add Static Text'
      yesButtonTextWidth={100}
      yesButtonText='Add Text'
      yesButtonLoading={loading}
      content={
        <Box>
          <Form onSubmit={formik.handleSubmit} noValidate>
            <Input
              formik={formik}
              type='text'
              name='key'
              label='Enter Key'
              marginBottom={15}
              required
            />
            <Input
              formik={formik}
              type='text'
              name='value'
              label='Enter Value'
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

export default AddTextModal;
