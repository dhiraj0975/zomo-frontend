// Libraries
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';
import _map from 'lodash/map';

// Common Components
import { initialValues } from './Components/utils';
import FormCustomizationField from './Components/FormCustomizationField';
import PreviewButton from './Components/PreviewButton';

// Contexts
import useAuth from '@/contexts/useAuth';

// Utils
import { healthCheckupProgramCheckList } from '@common/mocks/healthCheckupProgram';
import { EMPTY_STRING, NULL, UNDEFINED } from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { defaultTemplateData } from './Components/utils';
import { ApiCrudResponse } from '@common/types/defaults';
import { DentistProps, HealthInstructionData } from '../types';

// Redux
import {
  addUpdateHealthInstruction,
  getHealthInstructionData,
} from '@/redux/actions/oragnizationActions/programs';

// API
import { useApiQueries } from '@/api';

const Dentist = ({ organizationId, goToDashboard }: DentistProps) => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);

  const [editId, setEditId] = useState<any>(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const handleDentistForm = async (values: any, preview?: any) => {
    const payload = {
      form_type: 'Dentist',
      id: editId || UNDEFINED,
      company_id: organizationId || user.org_id,
      header_text: values.header_text,
      billing_coding: values.billing_coding,
      privacy_information: values.privacy_information,
      footer_text: values.footer_text,
      patient_health_information: values.patient_health_information,
      patient_data_form: values.patient_data_form,
      dentists_text: values.dentists_text,
      patient_information: values.patient_information,
      dentures: values.dentures,
      yearly_opts: values.yearly_opts,
      dentist_one_text: values.dentist_one_text,
      dentist_two_text: values.dentist_two_text,
      datatransmission: JSON.stringify(
        _map(values.submition_option, (item, index) => {
          return {
            org_id: user.org_id,
            main_option: item.main_option,
            form_type: item.form_type,
            type: item.type,
            text: item.text,
            order: index + 1,
          };
        })
      ),
    };
    if (preview) {
      preview(payload);
      return;
    }
    setSubmitLoading(true);
    const response: ApiCrudResponse = await addUpdateHealthInstruction(
      addUpdateQuery,
      payload,
      editId
    );
    if (response?.success === 1) {
      successToast(response?.message);
    } else {
      serverErrorToast(response);
    }
    setSubmitLoading(false);
  };

  const formik = useFormik({
    initialValues: initialValues,
    onSubmit: (values) => handleDentistForm(values),
  });

  useEffect(() => {
    setDefaultData();
  }, []);

  const setDefaultData = async () => {
    setLoading(true);
    const response: HealthInstructionData = await getHealthInstructionData(
      getOneQuery,
      {
        company_id: organizationId || user.org_id,
        form_type: 'Dentist',
      }
    );
    if (response?.success === 1) {
      if (response?.data) {
        setEditId(response?.data?.id);
        const dentistData = response?.data.Dentist;

        formik.setFieldValue(
          'header_text',
          dentistData?.header_text || EMPTY_STRING
        );
        formik.setFieldValue(
          'patient_information',
          dentistData?.patient_information || EMPTY_STRING
        );
        formik.setFieldValue(
          'dentist_one_text',
          dentistData?.dentist_one_text || EMPTY_STRING
        );
        formik.setFieldValue(
          'dentist_two_text',
          dentistData?.dentist_two_text || EMPTY_STRING
        );
        formik.setFieldValue(
          'submition_option',
          defaultTemplateData(
            healthCheckupProgramCheckList?.dataTransmissionOptions,
            dentistData?.datatransmission,
            response?.data.submition_option
          )
        );
        formik.setFieldValue(
          'billing_coding',
          dentistData?.billing_coding || EMPTY_STRING
        );
        formik.setFieldValue(
          'privacy_information',
          dentistData?.privacy_information || EMPTY_STRING
        );
        formik.setFieldValue(
          'footer_text',
          dentistData?.footer_text || EMPTY_STRING
        );
        formik.setFieldValue(
          'patient_health_information',
          dentistData?.patient_health_information || EMPTY_STRING
        );
        formik.setFieldValue(
          'patient_data_form',
          dentistData?.patient_data_form || EMPTY_STRING
        );
        formik.setFieldValue(
          'dentists_text',
          response?.data?.dentists_text || EMPTY_STRING
        );
        formik.setFieldValue(
          'dentures',
          response?.data?.dentures || EMPTY_STRING
        );
        formik.setFieldValue(
          'yearly_opts',
          response?.data.yearly_opts ||
            healthCheckupProgramCheckList.yearlyOpts[0]?.value
        );
      }
    } else {
      serverErrorToast(response);
    }
    setLoading(false);
  };

  return (
    <Box>
      <Box display='flex' justifyContent='flex-end' mb={2}>
        <PreviewButton
          formik={formik}
          type='Dentist'
          handlePreview={handleDentistForm}
        />
      </Box>
      <FormCustomizationField
        formik={formik}
        loading={loading}
        type='Dentist'
        submitLoading={submitLoading}
        goToDashboard={goToDashboard}
      />
    </Box>
  );
};

export default Dentist;
