// Libraries
import * as Yup from 'yup';
import { useRef, useState, useEffect } from 'react';
import { useFormik } from 'formik';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import { Form } from '@/styles/common';
import Modal from '@/components/Modal';
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import TextFormatter from '@/components/TextFormatter';
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';

// Utils
import {
  EMPTY_STRING,
  NO_CHANGES_FOUND,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { eligibilityList } from '@common/mocks/organizations';
import {
  setDefaultCheckList,
  getCheckListValues,
  getUpdatedFields,
} from '@common/helpers/defaults';

// API
import { useApiQueries } from '@/api';

const AddFormSettingsModal = ({
  openModal,
  toggle,
  recordId,
  setRecordId,
  refresh,
}: any) => {
  const buttonRef: any = useRef(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const { getOneQuery, addUpdateQuery } = useApiQueries();

  const [loading, setLoading] = useState(false);
  const [initialValues, setInitialValues] = useState<any>({
    title: EMPTY_STRING,
    instructions: EMPTY_STRING,
    eligibility: eligibilityList[0],
    checkList: [
      {
        key: 'status',
        name: 'Show User Side Additional Questionnaire Popup.',
        isCheck: 0,
      },
      {
        key: 'is_logo',
        name: 'Show Logo In User Side Login Form Popup.',
        isCheck: 0,
      },
    ],
  });

  const setDefaultMetaValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/health-checkup/questionnaire-settings/get-one',
        {
          id: recordId?.id,
          org_id: recordId?.org_id,
        }
      );
      if (response?.data?.success) {
        const newInitialValues = {
          eligibility:
            _find(eligibilityList, { id: response?.data?.data?.eligibility }) ||
            eligibilityList[0],

          title: response?.data?.data?.title || EMPTY_STRING,

          instructions: response?.data?.data?.header_text || EMPTY_STRING,

          checkList: setDefaultCheckList(
            formik?.values?.checkList,
            response?.data?.data
          ),
        };
        setInitialValues(newInitialValues);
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
    if (recordId?.id) setDefaultMetaValue();
  }, []);

  const closeModel = () => {
    formik.resetForm();
    setRecordId(NULL);
    toggle();
  };

  const validationSchema = Yup.object().shape({
    title: Yup.string().required('Title is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: recordId?.id ? true : false,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
      setLoading(true);
      try {
        const response: any = await addUpdateQuery(
          recordId?.id
            ? '/health-checkup/questionnaire-settings/update'
            : '/health-checkup/questionnaire-settings/create',
          {
            id: recordId?.id ? recordId?.id : UNDEFINED,
            org_id: recordId?.org_id,
            title: updatedFields?.title,
            header_text: updatedFields?.instructions,
            eligibility: updatedFields?.eligibility?.id,
            ...getCheckListValues(values?.checkList),
          },
          recordId?.id ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          refresh();
          setLoading(false);
          closeModel();
          return successToast(
            recordId?.id
              ? 'Questionnaire setting has been updated successfully.'
              : 'Questionnaire setting has been created successfully.'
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
      width={800}
      onClose={closeModel}
      onSave={() => buttonRef.current.click()}
      title={recordId?.name}
      yesButtonText='Save'
      yesButtonLoading={loading}
      content={
        <Form onSubmit={formik.handleSubmit} noValidate>
          <Input
            formik={formik}
            type='text'
            name='title'
            label='Form Title'
            marginBottom={15}
            required
          />
          <TextFormatter
            formik={formik}
            name='instructions'
            label='Instructions'
            marginBottom={2}
          />
          <SelectBox
            list={eligibilityList}
            formik={formik}
            name='eligibility'
            label='Eligibility'
            placeHolder='-Select Eligibility-'
            optionKey='name'
            marginBottom={15}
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

export default AddFormSettingsModal;
