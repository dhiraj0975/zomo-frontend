// Utils
import { ReactNode } from 'react';
import { FormikProps } from 'formik';
import {
  ApiPaginateResponse,
  ApiGetOneResponse,
  Paginate,
} from '@common/types/defaults';

export interface Tab {
  label: string;
  hasDropdown?: boolean;
  dropDownOpen?: (event: React.MouseEvent<HTMLDivElement>) => void;
  child?: { label: string }[];
}

export interface ProgramDateRangeProps {
  formik: FormikProps<any>;
  label?: string;
  s_name: string;
  e_name: string;
  f_name: string;
  r_name?: string;
  f_label?: string;
}

export interface DepartmentItem {
  id: number;
  code: string;
  dept_name: string;
}

export interface LocationItem {
  id: number;
  code: string;
  location_name: string;
}

export interface DepartmentsFromLocationItem {
  department: DepartmentItem[];
  location: LocationItem[];
}

export interface DepartmentsFromLocationData extends ApiGetOneResponse {
  data: DepartmentsFromLocationItem;
}

export interface HealthInstructionsItem {
  id: number;
  company_id: number;

  // Program dates
  pf_start_date: string;
  pf_end_date: string;
  pf_fax_date: string;
  ta_start_date: string;
  ta_end_date: string;
  ta_fax_date: string;
  dvf_start_date: string;
  dvf_end_date: string;
  dvf_fax_date: string;
  ovf_start_date: string;
  ovf_end_date: string;
  ovf_fax_date: string;

  start_date: string;
  end_date: string;
  fax_date: string;

  // Feature-related dates
  feature_hra_date: string;
  reset_date_range: number | null;
  current_tab: number;
  reset_date: string;
  feature_fax_date: string;
  feature_end_date: string;
  feature_start_date: string;

  // TA feature dates
  ta_reset_date: string;
  feture_ta_fax_date: string;
  feture_ta_end_date: string;
  feture_ta_start_date: string;

  // OVF feature dates
  ovf_reset_date: string;
  feture_ovf_fax_date: string;
  feture_ovf_end_date: string;
  feture_ovf_start_date: string;

  // DVF feature dates
  dvf_reset_date: string;
  feture_dvf_faxt_date: string;
  feture_dvf_end_date: string;
  feture_dvf_start_date: string;

  // PF feature dates
  pf_reset_date: string;
  feture_pf_fax_date: string;
  feture_pf_end_date: string;
  feture_pf_start_date: string;

  fax_number: string;

  // JSON string, might want to parse into { [key: string]: string }
  program_custom_name: string;
  program_selection: string;

  date_range: number;
  forms_year: number;
  yearly_opts: number;
  dentures: number;

  // Text fields
  cover_page: string;
  physician_text: string;
  before_title: string | null;
  before_age_title: string | null;
  dentists_text: string;
  optometrists_text: string;
  tobacco_text: string;
  tobacco_cessation_text: string;
  tobacco_para1: string;

  tobacco_form_option: number;
  optionalpage: string;

  // Disease fields
  disease_ids: string;
  assign_disease_ids: string;
  disease_text: string;
  disease_instruction_text: string;
  disease_coverpage_options: number;

  // Options
  bio_option: number;
  prevent_option: number;
  bio_data_field: string;

  age_gender_title: string;
  age_gender_text: string;
  aas_form_prog: string;

  is_logo: number;
  submition_option: string;

  created: string;
  updated: string;
  status: number;

  // Copy fields (with datetime format)
  created_copy: string;
  updated_copy: string;
  start_date_copy: string;
  end_date_copy: string;
  fax_date_copy: string;

  pf_start_date_copy: string;
  pf_end_date_copy: string;
  pf_fax_date_copy: string;

  ta_start_date_copy: string;
  ta_end_date_copy: string;
  ta_fax_date_copy: string;

  dvf_start_date_copy: string;
  dvf_end_date_copy: string;
  dvf_fax_date_copy: string;

  ovf_start_date_copy: string;
  ovf_end_date_copy: string;
  ovf_fax_date_copy: string;
  company: {
    id: number;
    company_name: string;
  };

  Physician: {
    header_text: string;
    patient_information: string;
    physician_one_text: string;
    physician_two_text: string;
    submition_option: string;
    billing_coding: string;
    privacy_information: string;
    footer_text: string;
    patient_health_information: string;
    patient_data_form: string;
    phq_text: string;
    gad_text: number;
    datatransmission: {
      id: number;
      org_id: number;
      form_type: number;
      main_option: number;
      type: number;
      text: string;
      status: number;
      order: number;
      created: string;
      updated: string;
      selected: number;
    };
    optionalsections: {
      id: number;
      org_id: number;
      form_type: number;
      main_option: number;
      type: number;
      text: string;
      status: number;
      order: number;
      created: string;
      updated: string;
      selected: number;
    };
  };
  Dentist: {
    header_text: string;
    patient_information: string;
    dentist_one_text: string;
    dentist_two_text: string;
    submition_option: string;
    billing_coding: string;
    privacy_information: string;
    footer_text: string;
    patient_health_information: string;
    patient_data_form: string;
    datatransmission: string;
  };
  Optometrist: {
    header_text: string;
    patient_information: string;
    submition_option: string;
    billing_coding: string;
    privacy_information: string;
    footer_text: string;
    patient_health_information: string;
    patient_data_form: string;
    datatransmission: string;
  };
  Tobacco: {
    header_text: string;
    patient_health_information: string;
    patient_data_form: string;
    fax_text_date: string;
    footer_text: string;
  };
  diseases_list: any[] | any;
  preventative_care_list: any[] | any;
  tobacco_affidavit_text: string;
}

export interface HealthInstructionData extends ApiGetOneResponse {
  data: HealthInstructionsItem;
}

export interface FormSendItem {
  id: number;
  code: string;
  role_id: number;
  first_name: string;
  last_name: string;
  full_name: string;
  code_full_name: string;
  username: string;
  email: string;
  on_insurance_plan: string;
  insurance_plan_name: string;
  status: number;
  profile_image: string;
  last_login: string | null;
  location_id: number;
  created: string;
  updated: string;
  company: {
    id: number;
    name: string;
    code: string;
    company_logo: string;
  };
  company_type: string | null;
  company_setting: string | null;

  department: {
    id: number;
    name: string;
  };
  settings: unknown | null;
  location: {
    id: number;
    location_name: string;
  };
  role: {
    id: number;
    title: string;
  };
  spouse: {
    id: number;
    code: string;
    user_name: string;
    first_name: string;
    last_name: string;
    full_name: string;
    profile_image: string;
  } | null;
  created_copy: string;
  updated_copy: string;
}

export interface FormSendData extends Paginate {
  list: FormSendItem[];
}

export interface FormSendPaginateResponse extends ApiPaginateResponse {
  data: FormSendData;
}

export interface ManagerProgramsProps {
  organizationId?: number;
  healthInstructionLoading: boolean;
  healthInstructionData: HealthInstructionsItem;
  setHealthInstructionLoading: (loading: boolean) => void;
  refreshHealthInstructionData: () => Promise<void>;
}

export interface FormDownloadProps {
  organizationId?: number;
  handleTabsChange: (newValue: number) => void;
  healthInstructionLoading: boolean;
  healthInstructionData: HealthInstructionsItem;
  setHealthInstructionLoading: (loading: boolean) => void;
}

export interface FormSendProps {
  organizationId?: number;
  pagePath: string;
  handleTabsChange: (newValue: number) => void;
  healthInstructionLoading: boolean;
  healthInstructionData: HealthInstructionsItem;
  setHealthInstructionLoading: (loading: boolean) => void;
}

export interface PhysicianProps {
  organizationId?: number;
  goToDashboard: () => void;
}

export interface DentistProps {
  organizationId?: number;
  goToDashboard: () => void;
}

export interface OptometristProps {
  organizationId?: number;
  goToDashboard: () => void;
}

export interface TobaccoAffidavitFormProps {
  organizationId?: number;
  goToDashboard: () => void;
}
