// Libraries
import * as Yup from 'yup';
import { useRef, useState, useEffect } from 'react';
import { useFormik } from 'formik';
import _isEmpty from 'lodash/isEmpty';
import _find from 'lodash/find';
import _map from 'lodash/map';

// Common Components
import SelectBox from '@/components/SelectBox';
import { Form } from '@/styles/common';
import Modal from '@/components/Modal';

// Utils
import { NO_CHANGES_FOUND, UNDEFINED, NULL } from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';

const AddLanguageModal = ({ openModal, toggle, editDetails, refresh }: any) => {
  const buttonRef: any = useRef(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const { addUpdateQuery } = useApiQueries();

  const [loading, setLoading] = useState(false);
  const [languagesListLoading, setLanguagesListLoading] = useState(false);
  const [languagesList, setLanguagesList] = useState<any>(NULL);
  const [initialValues, setInitialValues] = useState<any>({
    language: NULL,
    status: 1,
  });

  const getLanguagesList = async () => {
    setLanguagesListLoading(true);
    try {
      const response = await fetch('/bucket/languages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          url: `${process.env.NEXT_PUBLIC_FRONT_END_BUCKET_URL}/Locale/languages.json`,
        }),
      });
      if (response.ok) {
        const data = await response.json();
        const languages = _map(data, (item: any, index: number) => ({
          id: index + 1,
          ...item,
        }));
        setLanguagesList(languages);
        if (editDetails) {
          const newInitialValues = {
            language: _find(languages, { name: editDetails.title }) || NULL,
            status: editDetails?.status ? 1 : 0,
          };
          setInitialValues(newInitialValues);
        }
        return setLanguagesListLoading(false);
      }
      setLanguagesListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLanguagesListLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (editDetails) getLanguagesList();
  }, []);

  const closeModel = () => {
    formik.resetForm();
    toggle();
  };

  const validationSchema = Yup.object().shape({
    language: Yup.object().required('Language is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: editDetails ? true : false,
    onSubmit: async (values) => {
      if (editDetails?.title === values?.language?.name)
        return errorToast(NO_CHANGES_FOUND);
      setLoading(true);
      try {
        const response: any = await addUpdateQuery(
          editDetails ? '/languages/update' : '/languages/create',
          {
            id: editDetails ? editDetails?.id : UNDEFINED,
            title: values?.language?.name,
            native: values?.language?.name,
            alias: values?.language?.locale,
            status: values?.status,
            weight: 1,
          },
          editDetails ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            editDetails
              ? 'Languages has been updated successfully.'
              : 'Languages has been created successfully.'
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
      title={`${editDetails ? 'Edit' : 'Add'} Language`}
      yesButtonText={editDetails ? 'Update' : 'Create'}
      yesButtonLoading={loading}
      content={
        <Form onSubmit={formik.handleSubmit} noValidate>
          <SelectBox
            list={languagesList}
            formik={formik}
            name='language'
            label='Language'
            placeHolder='-Select Language-'
            onDropdownOpen={() => getLanguagesList()}
            optionKey='name'
            loading={languagesListLoading}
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

export default AddLanguageModal;
