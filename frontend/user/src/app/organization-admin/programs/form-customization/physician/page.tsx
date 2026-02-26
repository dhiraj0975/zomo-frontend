'use client';

import { useFormik } from 'formik';
import React, { useEffect, useState } from 'react';
import { healthCheckupProgramCheckList } from '@common/mocks/healthCheckupProgram';
import _filter from 'lodash/filter';
import _find from 'lodash/find';
import useAuth from '@/contexts/useAuth';
import {
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  addUpdateHealthInstruction,
  getHealthInstructionData,
} from '@/redux/actions/oragnizationActions/programs';
import {
  getCheckListValuesForArray,
  setCheckListValuesForArray,
} from '@common/helpers/defaults';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import _size from 'lodash/size';
import _includes from 'lodash/includes';
import PageContainer from '@/components/Container/pageContainer';
import { initialValues } from '@/components/CommonPages/Programs/FormCustomization/Components/utils';
import PreviewButton from '@/components/CommonPages/Programs/FormCustomization/Components/PreviewButton';
import { defaultTemplateData } from '@/components/CommonPages/Programs/FormCustomization/Components/utils';
import WithRole from '@/utils/withRole';
import * as Yup from 'yup';
import FormCustomizationFields from '@/components/CommonPages/Programs/FormCustomization/Components/FormCustomizationField';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const Physician = () => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [phyInitialValues, setPhyInitialValues] = useState<any>(initialValues);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [editId, setEditId] = useState<any>(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const handlePhysicianForm = async (values: any, preview?: any) => {
    const payload = {
      form_type: 'Physician',
      id: editId || UNDEFINED,
      company_id: user.org_id,
      patient_information: values.patient_information,
      header_text: values.header_text,
      billing_coding: values.billing_coding,
      privacy_information: values.privacy_information,
      footer_text: values.footer_text,
      phq_text: values.phq_text,
      gad_text: values.gad_text,
      patient_health_information: values.patient_health_information,
      physician_text: values.physician_text,
      before_title: values.before_title,
      before_age_title: values.before_age_title,
      submition_option: getCheckListValuesForArray(values.submition_option),
      optionalpage: getCheckListValuesForArray(values.optionalpage),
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
      optionalsections: JSON.stringify(
        _map(values.optionalpage, (item, index) => {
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
      bio_option: values.bio_option,
      bio_data_field: getCheckListValuesForArray(values.bio_data_field),
      disease_ids: _map(values.disease_ids, 'id').join(','),
      prevent_option: values.prevent_option,
      age_gender_title:
        values?.prevent_option == 1 || values?.prevent_option == 2
          ? values.age_gender_title || EMPTY_STRING
          : UNDEFINED,
      age_gender_text:
        values?.prevent_option == 1 || values?.prevent_option == 2
          ? values.age_gender_text || EMPTY_STRING
          : UNDEFINED,
      aas_form_prog: values.aas_form_prog.join(','),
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
    initialValues: phyInitialValues,
    enableReinitialize: true,
    validationSchema: Yup.object().shape({
      bio_data_field: Yup.array()
        .test('is-checked', 'Please select at least one option.', (value) => {
          const filter = _filter(value, (item) => item.isCheck === 1);
          if (_isEmpty(filter)) {
            return false;
          }
          return true;
        })
        .test(
          'is-weight-height-checked',
          'Please select Height and Weight option.',
          (value: any) => {
            const filter = _filter(value, (item) => item.isCheck === 1);
            if (_size(filter) === 1) {
              return false;
            }
            return true;
          }
        ),
      preventativeCareList: Yup.array().test(
        'is-checked-preventative-care',
        'Please select at least one option from each Age Section.',
        (value, context) => {
          const { aas_form_prog } = context.parent;

          const filter = _map(value, (item) => {
            return _filter(item.activity_list, (subItem) =>
              _includes(aas_form_prog, subItem.age_activity_id)
            );
          });

          const sectionFilter = _filter(filter, (item) => !_isEmpty(item));

          if (_isEmpty(aas_form_prog)) {
            return false;
          }
          if (_size(filter) > _size(sectionFilter)) {
            return false;
          }
          return true;
        }
      ),
    }),
    onSubmit: (values) => handlePhysicianForm(values),
  });

  useEffect(() => {
    setDefaultData();
  }, []);

  const setDefaultData = async () => {
    setLoading(true);
    const res = await getHealthInstructionData(getOneQuery, {
      company_id: user.org_id,
      form_type: 'Physician',
    });
    if (res?.success === 1) {
      if (res?.data) {
        setEditId(res?.data?.id);
        const aas_form_prog = res?.data.aas_form_prog
          ? res?.data.aas_form_prog?.split(',')
          : EMPTY_ARRAY;

        const physicianData = res?.data.Physician;
        setPhyInitialValues({
          ...initialValues,
          aas_form_prog: !_isEmpty(aas_form_prog)
            ? _map(aas_form_prog, (row) => parseInt(row))
            : EMPTY_ARRAY,
          header_text: physicianData?.header_text || EMPTY_STRING,
          patient_information:
            physicianData?.patient_information || EMPTY_STRING,
          billing_coding: physicianData?.billing_coding || EMPTY_STRING,
          privacy_information:
            physicianData?.privacy_information || EMPTY_STRING,
          footer_text: physicianData?.footer_text || EMPTY_STRING,
          phq_text: physicianData?.phq_text || EMPTY_STRING,
          gad_text: physicianData?.gad_text || EMPTY_STRING,
          patient_health_information:
            physicianData?.patient_health_information || EMPTY_STRING,
          physician_text: res?.data?.physician_text || EMPTY_STRING,
          before_title: res?.data?.before_title || EMPTY_STRING,
          before_age_title: res?.data?.before_age_title || EMPTY_STRING,
          submition_option: defaultTemplateData(
            healthCheckupProgramCheckList?.dataTransmissionOptions,
            physicianData?.datatransmission,
            res?.data.submition_option
          ),
          optionalpage: defaultTemplateData(
            healthCheckupProgramCheckList.optionalSectionsOptions,
            physicianData?.optionalsections,
            res?.data.optionalpage
          ),
          bio_option:
            res?.data?.bio_option ||
            healthCheckupProgramCheckList.biometricsRadio[0]?.value,
          bio_data_field: setCheckListValuesForArray(
            healthCheckupProgramCheckList.biometricsOptions,
            res?.data.bio_data_field
          ),
          disease_ids:
            res?.data.diseases_list && !_isEmpty(res?.data.diseases_list)
              ? _filter(res?.data.diseases_list, (item) => item.selected === 1)
              : EMPTY_ARRAY,
          prevent_option:
            res?.data.prevent_option ||
            healthCheckupProgramCheckList.preventOptionsRadio[1]?.value,
          age_gender_title: res?.data.age_gender_title || EMPTY_STRING,
          age_gender_text: res?.data.age_gender_text || EMPTY_STRING,
          diseaseList: res?.data.diseases_list || EMPTY_ARRAY,
          preventativeCareList: res?.data.preventative_care_list || EMPTY_ARRAY,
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
      pageTitle={'Physician'}
      action={
        <PreviewButton
          formik={formik}
          type='Physician'
          handlePreview={handlePhysicianForm}
        />
      }
      plugin='Healthcheckup'
    >
      <FormCustomizationFields
        formik={formik}
        loading={loading}
        type='Physician'
        submitLoading={submitLoading}
      />
    </PageContainer>
  );
};

export default WithRole(Physician, modulesAccess.programs);
