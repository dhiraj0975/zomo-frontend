// Libraries
import * as Yup from 'yup';
import { useState, useEffect, useRef } from 'react';
import { useFormik } from 'formik';
import Grid from '@mui/material/Grid';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import Modal from '@/components/Modal';
import { Form } from '@/styles/common';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import SelectBox from '@/components/SelectBox';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// Utils
import {
  DAYS_TYPE,
  MONTH_TYPE,
  MONTH_SLOT_TYPE,
  NO_CHANGES_FOUND,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { numberOfDays, getUpdatedFields } from '@common/helpers/defaults';
import { hraCheckList } from '@common/mocks/hraAndEha';

// API
import { useApiQueries } from '@/api';

const FrequencyModal = ({ openModal, toggle, recordId, setRecordId }: any) => {
  const buttonRef: any = useRef(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const { getOneQuery, addUpdateQuery } = useApiQueries();

  const [loading, setLoading] = useState(false);
  const [editDetails, setEditDetails] = useState(false);
  const [initialValues, setInitialValues] = useState<any>({
    frequency: hraCheckList?.frequency[0],
    uploadType: hraCheckList?.uploadType[0],
    weekly: NULL,
    monthSlot: NULL,
    day: NULL,
    month: NULL,
    numberOfDay: NULL,
  });

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/company/census-frequency/get-one',
        {
          organization_id: recordId?.id,
        }
      );
      if (response?.data?.success) {
        setEditDetails(response?.data?.data ? true : false);
        const newInitialValues = {
          frequency:
            _find(hraCheckList?.frequency, {
              value: response?.data?.data?.recurring_pattern_type,
            }) || hraCheckList?.frequency[0],

          uploadType:
            _find(hraCheckList?.uploadType, {
              value: response?.data?.data?.upload_type,
            }) || hraCheckList?.uploadType[0],

          weekly:
            _find(DAYS_TYPE, {
              id: parseInt(response?.data?.data?.weekly_basis_day || 0),
            }) || NULL,

          monthSlot:
            _find(MONTH_SLOT_TYPE, {
              id: parseInt(response?.data?.data?.monthly_basis_Type || 0),
            }) || NULL,

          day:
            _find(DAYS_TYPE, {
              id: parseInt(response?.data?.data?.monthly_basis_day || 0),
            }) || NULL,

          month:
            _find(MONTH_TYPE, {
              id: parseInt(response?.data?.data?.year_basis_month || 0),
            }) || NULL,

          numberOfDay:
            _find(numberOfDays(response?.data?.data?.year_basis_month || 0), {
              id: parseInt(response?.data?.data?.year_basis_day || 0),
            }) || NULL,
        };
        setInitialValues(newInitialValues);
        setLoading(false);
        return;
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    setDefaultValue();
  }, []);

  const closeModel = () => {
    formik.resetForm();
    setEditDetails(false);
    setRecordId(NULL);
    toggle();
  };

  const validationSchema = Yup.object().shape({
    weekly: Yup.object().when('frequency', (condition, schema) =>
      hraCheckList?.frequency[0]?.value === condition[0]?.value
        ? schema.required('Weekly type option is required.')
        : schema.notRequired()
    ),
    monthSlot: Yup.object().when('frequency', (condition, schema) =>
      hraCheckList?.frequency[1]?.value === condition[0]?.value
        ? schema.required('Month type option is required.')
        : schema.notRequired()
    ),
    day: Yup.object().when('frequency', (condition, schema) =>
      hraCheckList?.frequency[1]?.value === condition[0]?.value
        ? schema.required('Day type option is required.')
        : schema.notRequired()
    ),
    month: Yup.object().when('frequency', (condition, schema) =>
      hraCheckList?.frequency[2]?.value === condition[0]?.value
        ? schema.required('Month option is required.')
        : schema.notRequired()
    ),
    numberOfDay: Yup.object().when('frequency', (condition, schema) =>
      hraCheckList?.frequency[2]?.value === condition[0]?.value
        ? schema.required('Date option is required.')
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
            ? '/company/census-frequency/update'
            : '/company/census-frequency/create',
          {
            organization_id: recordId?.id,
            recurring_pattern_type: updatedFields?.frequency?.value,
            upload_type: updatedFields?.uploadType?.value,
            weekly_basis_day: updatedFields?.weekly?.id || UNDEFINED,
            monthly_basis_Type: updatedFields?.monthSlot?.id || UNDEFINED,
            monthly_basis_day: updatedFields?.day?.id || UNDEFINED,
            year_basis_month: updatedFields?.month?.id || UNDEFINED,
            year_basis_day: updatedFields?.numberOfDay?.id || UNDEFINED,
          },
          editDetails ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            editDetails
              ? 'Frequency has been updated successfully.'
              : 'Frequency has been created successfully.'
          );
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

  const Fields: any = (() => {
    switch (formik?.values?.frequency?.name) {
      case 'Weekly':
        return (
          <SelectBox
            list={DAYS_TYPE}
            formik={formik}
            name='weekly'
            label='Select Weekly Options'
            placeHolder='-Select Weekly Option-'
            optionKey='title'
            marginBottom={15}
            required
          />
        );
      case 'Monthly':
        return (
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <SelectBox
                list={MONTH_SLOT_TYPE}
                formik={formik}
                name='monthSlot'
                label='Select Month Type Options'
                placeHolder='-Select Month Type Option-'
                optionKey='title'
                marginBottom={15}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <SelectBox
                list={DAYS_TYPE}
                formik={formik}
                name='day'
                label='Select Day Options'
                placeHolder='-Select Day Option-'
                optionKey='title'
                marginBottom={15}
                required
              />
            </Grid>
          </Grid>
        );
      case 'Yearly':
        return (
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <SelectBox
                list={MONTH_TYPE}
                formik={formik}
                name='month'
                label='Select Month Options'
                placeHolder='-Select Month Option-'
                optionKey='title'
                marginBottom={15}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <SelectBox
                list={numberOfDays(formik?.values?.month?.id)}
                formik={formik}
                name='numberOfDay'
                label='Select Date Options'
                placeHolder='-Select Date Option-'
                optionKey='title'
                marginBottom={15}
                required
              />
            </Grid>
          </Grid>
        );
      default:
        return;
    }
  })();

  return (
    <Modal
      open={openModal}
      width={850}
      onClose={closeModel}
      onSave={() => buttonRef.current.click()}
      title={`${editDetails ? 'Update' : 'Add'} Census Frequency`}
      yesButtonText={`${editDetails ? 'Update' : 'Create'} Census Frequency`}
      yesButtonTextWidth={215}
      yesButtonLoading={loading}
      content={
        <Form onSubmit={formik.handleSubmit} noValidate>
          <RadioGroupButtons
            list={hraCheckList?.frequency}
            checked={formik?.values?.frequency}
            onClick={(value: any) => formik.setFieldValue('frequency', value)}
            marginBottom={3}
          />
          {Fields}
          <RadioGroupButtons
            label='Upload Type'
            list={hraCheckList?.uploadType}
            checked={formik?.values?.uploadType}
            onClick={(value: any) => formik.setFieldValue('uploadType', value)}
          />
          {!loading && (
            <button ref={buttonRef} type='submit' className='hide' />
          )}
        </Form>
      }
    />
  );
};

export default FrequencyModal;
