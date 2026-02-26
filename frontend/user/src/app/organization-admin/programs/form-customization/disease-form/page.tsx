'use client';

import { useFormik } from 'formik';
import React, { useEffect, useState } from 'react';

import { healthCheckupProgramCheckList } from '@common/mocks/healthCheckupProgram';
import {
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import {
  addUpdateHealthInstruction,
  getHealthInstructionData,
} from '@/redux/actions/oragnizationActions/programs';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import PageContainer from '@/components/Container/pageContainer';
import * as Yup from 'yup';
import { initialValues } from '@/components/CommonPages/Programs/FormCustomization/Components/utils';
import PreviewButton from '@/components/CommonPages/Programs/FormCustomization/Components/PreviewButton';

import WithRole from '@/utils/withRole';
import FormCustomizationFields from '@/components/CommonPages/Programs/FormCustomization/Components/FormCustomizationField';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const DiseaseForm = () => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [diseaseInitialValues, setDiseaseInitialValues] =
    useState<any>(initialValues);
  const [editId, setEditId] = useState<any>(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const handleDiseaseForm = async (values: any, preview?: any) => {
    const payload = {
      form_type: 'Disease',
      id: editId || UNDEFINED,
      company_id: user.org_id,
      header_text: values.header_text,
      billing_coding: values.billing_coding,
      privacy_information: values.privacy_information,
      footer_text: values.footer_text,
      disease_coverpage_options: values.disease_coverpage_options,
      disease_text: values.disease_text,
      form_id: values.form_id?.id || UNDEFINED,
      disease_text_org: values.disease_text_org || UNDEFINED,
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
    initialValues: diseaseInitialValues,
    enableReinitialize: true,
    validationSchema: Yup.object().shape({
      form_id: Yup.object().when(
        'disease_coverpage_options',
        (condition, schema) =>
          condition[0] === 1
            ? schema.required('Form is required')
            : schema.notRequired()
      ),
    }),
    onSubmit: (values) => handleDiseaseForm(values),
  });

  useEffect(() => {
    setDefaultData();
  }, []);

  const setDefaultData = async () => {
    setLoading(true);
    const res = await getHealthInstructionData(getOneQuery, {
      company_id: user.org_id,
      form_type: 'Disease',
    });
    if (res?.success === 1) {
      if (res?.data) {
        setEditId(res?.data?.id);
        const diseaseData = res?.data.Disease;
        setDiseaseInitialValues({
          ...initialValues,
          header_text: diseaseData?.header_text || EMPTY_STRING,
          billing_coding: diseaseData?.billing_coding || EMPTY_STRING,
          privacy_information: diseaseData?.privacy_information || EMPTY_STRING,
          footer_text: diseaseData?.footer_text || EMPTY_STRING,
          disease_text: res?.data.disease_text || EMPTY_STRING,
          disease_text_org: res?.data.disease_text_org || EMPTY_STRING,
          form_id: res?.data.form || NULL,
          disease_coverpage_options:
            res?.data.disease_coverpage_options ||
            healthCheckupProgramCheckList.diseaseCoverOptionsRadio[0]?.value,
          formList: res?.data.diseases_form_list || EMPTY_ARRAY,
        });
      }
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <PageContainer
      moduleTitle='Form Customization'
      pageTitle={'Disease Form'}
      plugin='Healthcheckup'
    >
      <FormCustomizationFields
        formik={formik}
        loading={loading}
        type='Disease'
        submitLoading={submitLoading}
      />
    </PageContainer>
  );
};

export default WithRole(DiseaseForm, modulesAccess.programs);
