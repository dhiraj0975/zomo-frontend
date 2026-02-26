// Libraries
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';
import _map from 'lodash/map';

// Common Components
import { defaultTemplateData } from './Components/utils';
import { initialValues } from './Components/utils';
import FormCustomizationFields from './Components/FormCustomizationField';
import PreviewButton from './Components/PreviewButton';

// Contexts
import useAuth from '@/contexts/useAuth';

// Utils
import { healthCheckupProgramCheckList } from '@common/mocks/healthCheckupProgram';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { EMPTY_STRING, NULL, UNDEFINED } from '@common/constants/defaults';
import { ApiCrudResponse } from '@common/types/defaults';
import { OptometristProps, HealthInstructionData } from '../types';

// Redux
import {
  addUpdateHealthInstruction,
  getHealthInstructionData,
} from '@/redux/actions/oragnizationActions/programs';

// API
import { useApiQueries } from '@/api';

const Optometrist = ({ organizationId, goToDashboard }: OptometristProps) => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [editId, setEditId] = useState<any>(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const handleOptometrist = async (values: any, preview?: any) => {
    const payload = {
      form_type: 'Optometrist',
      id: editId || UNDEFINED,
      company_id: organizationId || user.org_id,
      header_text: values.header_text,
      billing_coding: values.billing_coding,
      privacy_information: values.privacy_information,
      footer_text: values.footer_text,
      patient_health_information: values.patient_health_information,
      patient_data_form: values.patient_data_form,
      optometrists_text: values.optometrists_text,
      patient_information: values.patient_information,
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
    onSubmit: (values) => handleOptometrist(values),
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
        form_type: 'Optometrist',
      }
    );
    if (response?.success === 1) {
      if (response?.data) {
        setEditId(response?.data?.id);
        const optometristData = response?.data.Optometrist;
        formik.setFieldValue(
          'header_text',
          optometristData?.header_text || EMPTY_STRING
        );
        formik.setFieldValue(
          'patient_information',
          optometristData?.patient_information || EMPTY_STRING
        );
        formik.setFieldValue(
          'submition_option',
          defaultTemplateData(
            healthCheckupProgramCheckList?.dataTransmissionOptions,
            optometristData?.datatransmission,
            response?.data.submition_option
          )
        );
        formik.setFieldValue(
          'billing_coding',
          optometristData?.billing_coding || EMPTY_STRING
        );
        formik.setFieldValue(
          'privacy_information',
          optometristData?.privacy_information || EMPTY_STRING
        );
        formik.setFieldValue(
          'footer_text',
          optometristData?.footer_text || EMPTY_STRING
        );
        formik.setFieldValue(
          'patient_health_information',
          optometristData?.patient_health_information || EMPTY_STRING
        );
        formik.setFieldValue(
          'patient_data_form',
          optometristData?.patient_data_form || EMPTY_STRING
        );
        formik.setFieldValue(
          'optometrists_text',
          response?.data?.optometrists_text || EMPTY_STRING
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
          type='Optometrist'
          handlePreview={handleOptometrist}
        />
      </Box>
      <FormCustomizationFields
        formik={formik}
        loading={loading}
        type='Optometrist'
        submitLoading={submitLoading}
        goToDashboard={goToDashboard}
      />
    </Box>
  );
};

export default Optometrist;
