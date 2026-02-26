'use client';

import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import { healthCheckupProgramCheckList } from '@common/mocks/healthCheckupProgram';
import {
  addUpdateHealthInstruction,
  getHealthInstructionData,
} from '@/redux/actions/oragnizationActions/programs';
import { EMPTY_STRING, NULL, UNDEFINED } from '@common/constants/defaults';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import PageContainer from '@/components/Container/pageContainer';
import { initialValues } from '@/components/CommonPages/Programs/FormCustomization/Components/utils';
import PreviewButton from '@/components/CommonPages/Programs/FormCustomization/Components/PreviewButton';
import WithRole from '@/utils/withRole';
import FormCustomizationFields from '@/components/CommonPages/Programs/FormCustomization/Components/FormCustomizationField';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const TobaccoAffidavit = () => {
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
      company_id: user.org_id,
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
    const res = await addUpdateHealthInstruction(
      addUpdateQuery,
      payload,
      editId
    );
    if (res?.success === 1) {
      successToast(res?.message);
    } else {
      serverErrorToast(res);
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
    const res = await getHealthInstructionData(getOneQuery, {
      company_id: user.org_id,
      form_type: 'Tobacco',
    });
    if (res?.success === 1) {
      if (res?.data) {
        setEditId(res?.data?.id);
        const tobaccoData = res?.data.Tobacco;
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
          res?.data.tobacco_form_option ||
            healthCheckupProgramCheckList.tobaccoFormOptionsRadio[0]?.value
        );
        formik.setFieldValue('tobacco_text', res?.data.tobacco_text);
        formik.setFieldValue(
          'tobacco_affidavit_text',
          res?.data.tobacco_affidavit_text
        );
        formik.setFieldValue(
          'tobacco_cessation_text',
          res?.data.tobacco_cessation_text
        );
        formik.setFieldValue('tobacco_para1', res?.data.tobacco_para1);
      }
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <PageContainer
      moduleTitle='Form Customization'
      pageTitle={'Tobacco Affidavit Form'}
      plugin='Healthcheckup'
      action={
        <PreviewButton
          formik={formik}
          type='Tobacco'
          handlePreview={handleTobaccoForm}
        />
      }
    >
      <FormCustomizationFields
        formik={formik}
        loading={loading}
        type='Tobacco'
        submitLoading={submitLoading}
      />
    </PageContainer>
  );
};

export default WithRole(TobaccoAffidavit, modulesAccess.programs);
