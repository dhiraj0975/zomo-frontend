// Libraries
import { useRef, useState, useEffect } from 'react';
import { useFormik } from 'formik';
import _find from 'lodash/find';

// Common Components
import { Form } from '@/styles/common';
import Modal from '@/components/Modal';
import TextFormatter from '@/components/TextFormatter';
import Input from '@/components/Input';
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';

// Utils
import { EMPTY_STRING, NULL } from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { userCheckList } from '@common/mocks/users';
import {
  setDefaultCheckList,
  getCheckListValues,
} from '@common/helpers/defaults';

// API
import { useApiQueries } from '@/api';

const AddAgreementModal = ({
  openModal,
  toggle,
  recordId,
  setRecordId,
}: any) => {
  const buttonRef: any = useRef(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const { getOneQuery, addUpdateQuery } = useApiQueries();

  const [loading, setLoading] = useState(false);
  const [initialValues] = useState<any>({
    title: EMPTY_STRING,
    agreementText: EMPTY_STRING,
    checkList: userCheckList?.agreementSettings?.edit,
  });

  const setDefaultMetaValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery('/company/meta/get-one', {
        org_id: recordId?.id,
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
        formik.setFieldValue(
          'checkList',
          setDefaultCheckList(formik?.values?.checkList, response?.data?.data)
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
    setRecordId(NULL);
    toggle();
  };

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      const popupStatus = _find(values?.checkList, {
        key: 'a_popup_status',
        isCheck: 1,
      });
      if (
        popupStatus &&
        !values?.title &&
        (!values?.agreementText || values?.agreementText === '<p><br></p>')
      ) {
        return errorToast(
          'Please provide either the agreement title or the agreement text.'
        );
      }
      setLoading(true);
      try {
        const response: any = await addUpdateQuery(
          '/company/meta/update',
          {
            org_id: recordId?.id,
            a_popup_title: values?.title,
            a_popup_text: values?.agreementText,
            ...getCheckListValues(values?.checkList),
          },
          'put'
        );
        if (response?.data?.success) {
          setLoading(false);
          closeModel();
          return successToast('Agreement has been saved successfully.');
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
      title='Agreement Settings'
      yesButtonText='Save'
      yesButtonLoading={loading}
      content={
        <Form onSubmit={formik.handleSubmit} noValidate>
          <Input
            formik={formik}
            type='text'
            name='title'
            label='Agreement Title'
            marginBottom={15}
          />
          <TextFormatter
            formik={formik}
            name='agreementText'
            label='Agreement Text'
            marginBottom={2}
          />
          <CheckBoxGroupButtons
            list={formik?.values?.checkList}
            onClick={(newList: any) =>
              formik.setFieldValue('checkList', newList)
            }
          />
          {!loading && (
            <button ref={buttonRef} type='submit' className='hide' />
          )}
        </Form>
      }
    />
  );
};

export default AddAgreementModal;
