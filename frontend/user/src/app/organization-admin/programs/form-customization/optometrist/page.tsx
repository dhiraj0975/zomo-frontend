'use client';
import { EMPTY_STRING, NULL, UNDEFINED } from '@common/constants/defaults';
import { useFormik } from 'formik';
import React, { useEffect, useState } from 'react';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  addUpdateHealthInstruction,
  getHealthInstructionData,
} from '@/redux/actions/oragnizationActions/programs';
import useAuth from '@/contexts/useAuth';
import PageContainer from '@/components/Container/pageContainer';
import { initialValues } from '@/components/CommonPages/Programs/FormCustomization/Components/utils';
import PreviewButton from '@/components/CommonPages/Programs/FormCustomization/Components/PreviewButton';
import { defaultTemplateData } from '@/components/CommonPages/Programs/FormCustomization/Components/utils';
import { healthCheckupProgramCheckList } from '@common/mocks/healthCheckupProgram';
import _map from 'lodash/map';
import WithRole from '@/utils/withRole';
import FormCustomizationFields from '@/components/CommonPages/Programs/FormCustomization/Components/FormCustomizationField';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const Optometrist = () => {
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
      company_id: user.org_id,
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
    onSubmit: (values) => handleOptometrist(values),
  });

  useEffect(() => {
    setDefaultData();
  }, []);

  const setDefaultData = async () => {
    setLoading(true);
    const res = await getHealthInstructionData(getOneQuery, {
      company_id: user.org_id,
      form_type: 'Optometrist',
    });
    if (res?.success === 1) {
      if (res?.data) {
        setEditId(res?.data?.id);
        const optometristData = res?.data.Optometrist;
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
            res?.data.submition_option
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
          res?.data?.optometrists_text || EMPTY_STRING
        );
      }
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <PageContainer
      moduleTitle='Form Customization'
      pageTitle={'Optometrist'}
      plugin='Healthcheckup'
      action={
        <PreviewButton
          formik={formik}
          type='Optometrist'
          handlePreview={handleOptometrist}
        />
      }
    >
      <FormCustomizationFields
        formik={formik}
        loading={loading}
        type='Optometrist'
        submitLoading={submitLoading}
      />
    </PageContainer>
  );
};

export default WithRole(Optometrist, modulesAccess.programs);
