// Libraries
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';
import * as Yup from 'yup';
import _filter from 'lodash/filter';
import _find from 'lodash/find';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import _size from 'lodash/size';
import _includes from 'lodash/includes';

// Common Components
import { initialValues } from './Components/utils';
import { defaultTemplateData } from './Components/utils';
import FormCustomizationFields from './Components/FormCustomizationField';
import PreviewButton from './Components/PreviewButton';

// Contexts
import useAuth from '@/contexts/useAuth';

// Utils
import { healthCheckupProgramCheckList } from '@common/mocks/healthCheckupProgram';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import {
  getCheckListValuesForArray,
  setCheckListValuesForArray,
} from '@common/helpers/defaults';
import { ApiCrudResponse } from '@common/types/defaults';
import { PhysicianProps, HealthInstructionData } from '../types';

// Redux
import {
  addUpdateHealthInstruction,
  getHealthInstructionData,
} from '@/redux/actions/oragnizationActions/programs';

// API
import { useApiQueries } from '@/api';

const Physician = ({ organizationId, goToDashboard }: PhysicianProps) => {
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
      company_id: organizationId || user.org_id,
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
    const response: HealthInstructionData = await getHealthInstructionData(
      getOneQuery,
      {
        company_id: organizationId || user.org_id,
        form_type: 'Physician',
      }
    );
    if (response?.success === 1) {
      if (response?.data) {
        setEditId(response?.data?.id);
        const aas_form_prog = response?.data.aas_form_prog
          ? response?.data.aas_form_prog?.split(',')
          : EMPTY_ARRAY;

        const physicianData = response?.data.Physician;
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
          physician_text: response?.data?.physician_text || EMPTY_STRING,
          before_title: response?.data?.before_title || EMPTY_STRING,
          before_age_title: response?.data?.before_age_title || EMPTY_STRING,
          submition_option: defaultTemplateData(
            healthCheckupProgramCheckList?.dataTransmissionOptions,
            physicianData?.datatransmission,
            response?.data.submition_option
          ),
          optionalpage: defaultTemplateData(
            healthCheckupProgramCheckList.optionalSectionsOptions,
            physicianData?.optionalsections,
            response?.data.optionalpage
          ),
          bio_option:
            response?.data?.bio_option ||
            healthCheckupProgramCheckList.biometricsRadio[0]?.value,
          bio_data_field: setCheckListValuesForArray(
            healthCheckupProgramCheckList.biometricsOptions,
            response?.data.bio_data_field
          ),
          disease_ids:
            response?.data.diseases_list &&
            !_isEmpty(response?.data.diseases_list)
              ? _filter(
                  response?.data.diseases_list,
                  (item) => item.selected === 1
                )
              : EMPTY_ARRAY,
          prevent_option:
            response?.data.prevent_option ||
            healthCheckupProgramCheckList.preventOptionsRadio[1]?.value,
          age_gender_title: response?.data.age_gender_title || EMPTY_STRING,
          age_gender_text: response?.data.age_gender_text || EMPTY_STRING,
          diseaseList: response?.data.diseases_list || EMPTY_ARRAY,
          preventativeCareList:
            response?.data.preventative_care_list || EMPTY_ARRAY,
        });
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
          type='Physician'
          handlePreview={handlePhysicianForm}
        />
      </Box>
      <FormCustomizationFields
        formik={formik}
        loading={loading}
        type='Physician'
        submitLoading={submitLoading}
        goToDashboard={goToDashboard}
      />
    </Box>
  );
};

export default Physician;
