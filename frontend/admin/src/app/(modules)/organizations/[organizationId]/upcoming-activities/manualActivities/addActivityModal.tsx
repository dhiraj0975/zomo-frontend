// Libraries
import * as Yup from 'yup';
import { useState, useEffect, useRef } from 'react';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import moment from 'moment';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import Modal from '@/components/Modal';
import DatePicker from '@/components/DatePicker';
import Input from '@/components/Input';
import Button from '@/components/Button';
import TextFormatter from '@/components/TextFormatter';
import FocusError from '@/components/FocusError';
import { Form } from '@/styles/common';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import DocumentLinksModal from '@/components/DocumentLinksModal';

// Utils
import {
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  NO_CHANGES_FOUND,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { addHttpURL } from '@common/helpers/defaults';
import {
  setDatePickerFormat,
  passDateFormatInRequest,
} from '@common/helpers/date';
import { organizationCheckList } from '@common/mocks/organizations';
import { getUpdatedFields } from '@common/helpers/defaults';

// API
import { useApiQueries } from '@/api';

const AddActivityModal = ({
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

  const { addUpdateQuery, getOneQuery } = useApiQueries();

  const [recordId, setRecordId] = useState<object | any>(NULL);
  const [documentLinksModal, setDocumentLinksModal] = useState(false);

  const [loading, setLoading] = useState(false);
  const [initialValues, setInitialValues] = useState<any>({
    title: EMPTY_STRING,
    addLink: EMPTY_STRING,
    description: EMPTY_STRING,
    displayOption: organizationCheckList?.displayOption[0],
    removalDate: NULL,
    startDate: NULL,
    endDate: NULL,
  });

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/up-coming-activities/manual-up-comings/get-one',
        {
          id: editDetails?.id,
          org_id: organizationId,
        }
      );
      if (response?.data?.success) {
        const newInitialValues = {
          title: response?.data?.data?.title || EMPTY_STRING,
          addLink: response?.data?.data?.link || EMPTY_STRING,
          description: response?.data?.data?.description || EMPTY_STRING,
          displayOption:
            _find(organizationCheckList?.displayOption, {
              value: response?.data?.data?.displayoption,
            }) || organizationCheckList?.displayOption[0],
          removalDate:
            response?.data?.data?.displayoption ===
            organizationCheckList?.displayOption[0]?.value
              ? setDatePickerFormat(response?.data?.data?.auto_remove_date)
              : NULL,
          startDate:
            response?.data?.data?.displayoption ===
            organizationCheckList?.displayOption[1]?.value
              ? setDatePickerFormat(response?.data?.data?.start_date)
              : NULL,
          endDate:
            response?.data?.data?.displayoption ===
            organizationCheckList?.displayOption[1]?.value
              ? setDatePickerFormat(response?.data?.data?.end_date)
              : NULL,
        };
        setInitialValues(newInitialValues);
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (editDetails) setDefaultValue();
  }, []);

  const closeModel = () => {
    formik.resetForm();
    toggle();
  };

  const validationSchema = Yup.object().shape({
    title: Yup.string().required('Title is required.'),
    removalDate: Yup.date().when('displayOption', (condition, schema) =>
      condition[0]?.value === organizationCheckList?.displayOption[0]?.value
        ? schema.required('Automatic removal date is required.')
        : schema.notRequired()
    ),
    startDate: Yup.date().when('displayOption', (condition, schema) =>
      condition[0]?.value === organizationCheckList?.displayOption[1]?.value
        ? schema.required('Start date is required.')
        : schema.notRequired()
    ),
    endDate: Yup.date().when('displayOption', (condition, schema) =>
      condition[0]?.value === organizationCheckList?.displayOption[1]?.value
        ? schema.required('End date is required.')
        : schema.notRequired()
    ),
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
          editDetails
            ? '/up-coming-activities/manual-up-comings/update'
            : '/up-coming-activities/manual-up-comings/create',
          {
            id: editDetails ? editDetails?.id : UNDEFINED,
            org_id: organizationId,
            title: updatedFields?.title,
            link: updatedFields?.addLink,
            description: updatedFields?.description,
            displayoption: updatedFields?.displayOption?.value,
            auto_remove_date:
              values?.displayOption?.value ===
              organizationCheckList?.displayOption[0]?.value
                ? passDateFormatInRequest(values.removalDate)
                : UNDEFINED,
            start_date:
              values?.displayOption?.value ===
              organizationCheckList?.displayOption[1]?.value
                ? passDateFormatInRequest(values.startDate)
                : UNDEFINED,
            end_date:
              values?.displayOption?.value ===
              organizationCheckList?.displayOption[1]?.value
                ? passDateFormatInRequest(values.endDate)
                : UNDEFINED,
          },
          editDetails ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          setLoading(false);
          successToast(
            editDetails
              ? 'Activity has been updated successfully.'
              : 'Activity has been created successfully.'
          );
          refresh();
          return closeModel();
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
      title={`${editDetails ? 'Edit' : 'Add'} Activity`}
      yesButtonText={editDetails ? 'Update' : 'Create'}
      yesButtonLoading={loading}
      content={
        <Box>
          <DocumentLinksModal
            openModal={documentLinksModal}
            toggle={() => setDocumentLinksModal(!documentLinksModal)}
            recordId={recordId}
            setRecordId={setRecordId}
            addLink={(data: any) => {
              formik.setFieldTouched('title', false);
              formik.setFieldTouched('addLink', false);
              formik.setFieldTouched('description', false);
              formik.setFieldValue('title', data?.title);
              formik.setFieldValue('addLink', data?.doc_name);
              formik.setFieldValue('description', data?.description);
            }}
          />
          <Form onSubmit={formik.handleSubmit} noValidate>
            <FocusError formik={formik} />
            <Input
              formik={formik}
              type='text'
              name='title'
              label='Title'
              marginBottom={15}
              required
            />
            {!editDetails && (
              <Stack direction='row' alignItems='center' spacing={1.3}>
                {organizationId && (
                  <Box>
                    <Button
                      variant={BUTTON_VARIANT_TYPE.CONTAINED}
                      text='Internal Documents'
                      onClick={() => {
                        setRecordId({
                          organizationId,
                        });
                        setDocumentLinksModal(!documentLinksModal);
                      }}
                      width={174}
                      marginBottom={15}
                    />
                  </Box>
                )}
                <Box>
                  <Button
                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                    text='Public Documents'
                    onClick={() => setDocumentLinksModal(!documentLinksModal)}
                    width={165}
                    marginBottom={15}
                  />
                </Box>
              </Stack>
            )}
            <Input
              formik={formik}
              type='text'
              name='addLink'
              label='Add Link'
              onBlur={() =>
                formik.setFieldValue(
                  'addLink',
                  addHttpURL(formik?.values?.addLink)
                )
              }
              marginBottom={15}
            />
            <TextFormatter
              formik={formik}
              name='description'
              label='Description'
              marginBottom={2}
            />
            <RadioGroupButtons
              label='Display Based On'
              list={organizationCheckList?.displayOption}
              checked={formik?.values?.displayOption}
              onClick={(value: any) =>
                formik.setFieldValue('displayOption', value)
              }
              marginBottom={2}
            />
            {formik?.values?.displayOption?.value ===
              organizationCheckList?.displayOption[0]?.value && (
              <DatePicker
                formik={formik}
                name='removalDate'
                label='Automatic Removal Date'
                disablePast
                required
              />
            )}
            {formik?.values?.displayOption?.value ===
              organizationCheckList?.displayOption[1]?.value && (
              <Grid container columnSpacing={2.5}>
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                  <DatePicker
                    formik={formik}
                    name='startDate'
                    label='Start Date'
                    maxDate={setDatePickerFormat(formik?.values?.endDate)}
                    disablePast
                    required
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                  <DatePicker
                    formik={formik}
                    name='endDate'
                    label='End Date'
                    minDate={setDatePickerFormat(formik?.values?.startDate)}
                    disablePast
                    required
                  />
                </Grid>
              </Grid>
            )}
            {!loading && (
              <button ref={buttonRef} type='submit' className='hide' />
            )}
          </Form>
        </Box>
      }
    />
  );
};

export default AddActivityModal;
