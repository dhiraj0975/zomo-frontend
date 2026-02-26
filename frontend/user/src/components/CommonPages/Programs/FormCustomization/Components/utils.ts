// Libraries
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import _includes from 'lodash/includes';
import _find from 'lodash/find';

// Utils
import { EMPTY_ARRAY, EMPTY_STRING, NULL } from '@common/constants/defaults';
import { healthCheckupProgramCheckList } from '@common/mocks/healthCheckupProgram';

export const initialValues = {
  header_text: EMPTY_STRING,
  user_submitted_title: EMPTY_STRING,
  physician_submitted_title: EMPTY_STRING,
  billing_coding: EMPTY_STRING,
  privacy_information: EMPTY_STRING,
  footer_text: EMPTY_STRING,
  patient_health_information: EMPTY_STRING,
  patient_information: EMPTY_STRING,
  patient_data_form: EMPTY_STRING,
  fax_text_date: EMPTY_STRING,

  // dentist form
  dentists_text: EMPTY_STRING,
  dentures: 0,
  yearly_opts: healthCheckupProgramCheckList.yearlyOpts[0]?.value,
  disease_text: EMPTY_STRING,
  disease_text_org: EMPTY_STRING,
  form_id: NULL,
  disease_coverpage_options:
    healthCheckupProgramCheckList.diseaseCoverOptionsRadio[0]?.value,
  formList: EMPTY_ARRAY,
  dentist_one_text: EMPTY_STRING,
  dentist_two_text: EMPTY_STRING,

  // optometrist form
  optometrists_text: EMPTY_STRING,

  // physician form
  physician_text: EMPTY_STRING,
  before_title: EMPTY_STRING,
  before_age_title: EMPTY_STRING,
  submition_option: healthCheckupProgramCheckList?.dataTransmissionOptions,
  optionalpage: healthCheckupProgramCheckList.optionalSectionsOptions,
  bio_option: healthCheckupProgramCheckList.biometricsRadio[0]?.value,
  bio_data_field: healthCheckupProgramCheckList.biometricsOptions,
  disease_ids: EMPTY_ARRAY,
  prevent_option: healthCheckupProgramCheckList.preventOptionsRadio[1]?.value,
  age_gender_title: EMPTY_STRING,
  age_gender_text: EMPTY_STRING,
  aas_form_prog: EMPTY_ARRAY,
  diseaseList: EMPTY_ARRAY,
  preventativeCareList: EMPTY_ARRAY,
  phq_text: EMPTY_STRING,
  gad_text: EMPTY_STRING,

  // tobacco form
  tobacco_form_option:
    healthCheckupProgramCheckList.tobaccoFormOptionsRadio[0]?.value,
  tobacco_text: EMPTY_STRING,
  tobacco_affidavit_text: EMPTY_STRING,
  tobacco_cessation_text: EMPTY_STRING,
  tobacco_para1: EMPTY_STRING,
};

export const defaultTemplateData = (
  data: any,
  serverdata: any,
  checklist: any
) => {
  let arr = checklist?.split(',');
  return !_isEmpty(serverdata)
    ? _map(serverdata, (item: any) => {
        const serverItem = { ...item };
        const localItem = _find(data, { type: item.type });
        if (localItem) {
          serverItem.key = localItem.key;
          serverItem.name = localItem.name;
          serverItem.isCheck = _includes(arr, localItem.key) ? 1 : 0;
          serverItem.main_option = localItem.main_option;
          serverItem.type = localItem.type;
        }
        return serverItem;
      })
    : _map(data, (item) => {
        return {
          ...item,
          isCheck: _includes(arr, item.key) ? 1 : 0,
        };
      });
};
