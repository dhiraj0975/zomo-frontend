// Libraries
import * as Yup from 'yup';
import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';

// Common Components
import SelectBox from '@/components/SelectBox';
import Modal from '@/components/Modal';
import Input from '@/components/Input';
import { Form } from '@/styles/common';

// Utils
import { EMPTY_STRING, UNDEFINED, NULL } from '@common/constants/defaults';
import { useServerToast } from '@/utils/serverError';
import { templatesTypeList } from '@common/mocks/defaults';

// API
import { useApiQueries } from '@/api';

const CreateTemplateModal = ({
  openModal,
  toggle,
  recordId,
  setRecordId,
}: any) => {
  const { addUpdateQuery } = useApiQueries();
  const router = useRouter();
  const buttonRef: any = useRef(NULL);
  const serverErrorToast = useServerToast();

  const [loading, setLoading] = useState(false);
  const [initialValues] = useState<any>({
    templateTitle: EMPTY_STRING,
    templateType: NULL,
  });

  const validationSchema = Yup.object().shape({
    templateTitle: Yup.string().trim().required('Template title is required.'),
    templateType: Yup.object().required('Template type is required.'),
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
      setLoading(true);
      try {
        const response: any = await addUpdateQuery(
          recordId ? '/company/meta/update' : '/company/meta/create',
          {
            template_title: values.templateTitle,
            template_type: values.templateTitle?.id,
          },
          recordId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          setLoading(false);
          closeModel();
          return router.push('/communication/templates/add');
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
      title={`${recordId ? 'Update' : 'Create'} Template`}
      yesButtonText='Next'
      yesButtonLoading={loading}
      content={
        <Box>
          <Form onSubmit={formik.handleSubmit} noValidate>
            <Input
              formik={formik}
              type='text'
              label='Template Title'
              name='templateTitle'
              marginBottom={15}
              required
            />
            <SelectBox
              list={templatesTypeList}
              formik={formik}
              label='Template Type'
              name='templateType'
              placeHolder='-Select Template Type-'
              optionKey='name'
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

export default CreateTemplateModal;
