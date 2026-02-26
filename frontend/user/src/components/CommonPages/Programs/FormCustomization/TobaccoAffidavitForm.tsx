// Libraries
import React, { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import { useFormik } from 'formik';

// Common Components
import { initialValues } from './Components/utils';
import FormCustomizationFields from './Components/FormCustomizationField';
import PreviewButton from './Components/PreviewButton';

// Contexts
import useAuth from '@/contexts/useAuth';

// Utils
import { healthCheckupProgramCheckList } from '@common/mocks/healthCheckupProgram';
import { EMPTY_STRING, NULL, UNDEFINED } from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { ApiCrudResponse } from '@common/types/defaults';
import { TobaccoAffidavitFormProps, HealthInstructionData } from '../types';

// Redux
import {
  addUpdateHealthInstruction,
  getHealthInstructionData,
} from '@/redux/actions/oragnizationActions/programs';

// API
import { useApiQueries } from '@/api';

const TobaccoAffidavit = ({
  organizationId,
  goToDashboard,
}: TobaccoAffidavitFormProps) => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [editId, setEditId] = useState<any>(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const handleTobaccoForm = async (values: any, preview?: any) => {
    const payload = {
      id: editId || UNDEFINED,
      form_type: 'Tobacco',
      company_id: organizationId || user.org_id,
      header_text: values.header_text,
      patient_health_information: values.patient_health_information,
      patient_data_form: values.patient_data_form,
      fax_text_date: values.fax_text_date,
      footer_text: values.footer_text,
      tobacco_form_option: values.tobacco_form_option,
      tobacco_text: values.tobacco_text,
      tobacco_affidavit_text: values.tobacco_affidavit_text,
      tobacco_cessation_text: values.tobacco_cessation_text,
      tobacco_para1: values.tobacco_para1,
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
    onSubmit: (values) => handleTobaccoForm(values),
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
        form_type: 'Tobacco',
      }
    );
    if (response?.success === 1) {
      if (response?.data) {
        setEditId(response?.data?.id);
        const tobaccoData = response?.data.Tobacco;
        formik.setFieldValue(
          'header_text',
          tobaccoData?.header_text || EMPTY_STRING
        );
        formik.setFieldValue(
          'patient_health_information',
          tobaccoData?.patient_health_information || EMPTY_STRING
        );
        formik.setFieldValue(
          'patient_data_form',
          tobaccoData?.patient_data_form || EMPTY_STRING
        );
        formik.setFieldValue(
          'fax_text_date',
          tobaccoData?.fax_text_date || EMPTY_STRING
        );
        formik.setFieldValue(
          'footer_text',
          tobaccoData?.footer_text || EMPTY_STRING
        );
        formik.setFieldValue(
          'tobacco_form_option',
          response?.data.tobacco_form_option ||
            healthCheckupProgramCheckList.tobaccoFormOptionsRadio[0]?.value
        );
        formik.setFieldValue('tobacco_text', response?.data.tobacco_text);
        formik.setFieldValue(
          'tobacco_affidavit_text',
          response?.data.tobacco_affidavit_text
        );
        formik.setFieldValue(
          'tobacco_cessation_text',
          response?.data.tobacco_cessation_text
        );
        formik.setFieldValue('tobacco_para1', response?.data.tobacco_para1);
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
          type='Tobacco'
          handlePreview={handleTobaccoForm}
        />
      </Box>
      <FormCustomizationFields
        formik={formik}
        loading={loading}
        type='Tobacco'
        submitLoading={submitLoading}
        goToDashboard={goToDashboard}
      />
    </Box>
  );
};

export default TobaccoAffidavit;
