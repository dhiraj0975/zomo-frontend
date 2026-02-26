'use client';

import { EMPTY_STRING, NULL, UNDEFINED } from '@common/constants/defaults';
import { useFormik } from 'formik';
import React, { useEffect, useState } from 'react';
import { healthCheckupProgramCheckList } from '@common/mocks/healthCheckupProgram';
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
import _map from 'lodash/map';
import WithRole from '@/utils/withRole';
import FormCustomizationField from '@/components/CommonPages/Programs/FormCustomization/Components/FormCustomizationField';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const Dentist = () => {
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
      company_id: user.org_id,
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
    onSubmit: (values) => handleDentistForm(values),
  });

  useEffect(() => {
    setDefaultData();
  }, []);

  const setDefaultData = async () => {
    setLoading(true);
    const res = await getHealthInstructionData(getOneQuery, {
      company_id: user.org_id,
      form_type: 'Dentist',
    });
    if (res?.success === 1) {
      if (res?.data) {
        setEditId(res?.data?.id);
        const dentistData = res?.data.Dentist;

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
            res?.data.submition_option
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
          res?.data?.dentists_text || EMPTY_STRING
        );
        formik.setFieldValue('dentures', res?.data?.dentures || EMPTY_STRING);
        formik.setFieldValue(
          'yearly_opts',
          res?.data.yearly_opts ||
            healthCheckupProgramCheckList.yearlyOpts[0]?.value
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
      pageTitle={'Dentist'}
      plugin='Healthcheckup'
      action={
        <PreviewButton
          formik={formik}
          type={'Dentist'}
          handlePreview={handleDentistForm}
        />
      }
    >
      <FormCustomizationField
        formik={formik}
        loading={loading}
        type='Dentist'
        submitLoading={submitLoading}
      />
    </PageContainer>
  );
};

export default WithRole(Dentist, modulesAccess.programs);
