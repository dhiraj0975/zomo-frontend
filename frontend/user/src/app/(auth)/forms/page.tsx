'use client';

// React & Next.js
import { useState, useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';

// MUI Components
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import StepConnector from '@mui/material/StepConnector';

// Form & Validation
import { useFormik } from 'formik';
import * as Yup from 'yup';

// Utility Libraries
import moment from 'moment';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _forEach from 'lodash/forEach';
import _filter from 'lodash/filter';
import _flatMap from 'lodash/flatMap';
import _join from 'lodash/join';
import _find from 'lodash/find';
import _has from 'lodash/has';
import _get from 'lodash/get';
import _set from 'lodash/set';
import _includes from 'lodash/includes';
import _toPairs from 'lodash/toPairs';
import _isEmpty from 'lodash/isEmpty';
import _debounce from 'lodash/debounce';
import _some from 'lodash/some';
import _last from 'lodash/last';
import _values from 'lodash/values';
import _indexOf from 'lodash/indexOf';
import _slice from 'lodash/slice';

// API & State Management
import { useApiQueries } from '@/api';

import { dispatch, RootState, useSelector } from '@/redux/store';
import {
  setnextPageUrl,
  setUserId,
  setFormData,
  setFilledData,
  setformType,
  getFormList,
  addStepToHistory,
  setStepsHistory,
  setBioMetricData,
  setDiseaseData,
  setDentalData,
  setOptometristData,
  setAgeGenderData,
  setTobaccoData,
  setConfirmationData,
  setFormList,
  setOrgId,
  setContinue,
  setSteps,
} from '@/redux/slices/WithoutloginFormSlice';

// Utility Functions
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  DATE_FORMATE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
  SCREEN_SOLUTION,
  validEmail,
  validPhoneNumber,
} from '@common/constants/defaults';
import { TEST_TYPE } from '@common/constants/form';
import {
  getFormDataSession,
  removeFormDataSession,
  setFormDataSession,
} from '@/utils/localStorage';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// styles
import styled from '@emotion/styled';
import { Form } from '@/styles/common';

// Components
import CardStyled from '@/components/Card';
import Button from '@/components/Button';

// Custom Forms & Components
import Id from './Component/id';
import Done from './Component/done';
import Optional from './Component/optional';
import FormModal from './Component/FormModal';
import DentalForm from './Component/DentalForm';
import OptometryForm from './Component/OptometryForm';
import BiometricsForm from './Component/BiometricsForm';
import DiseaseForm from './Component/DiseaseForm';
import AgeGender from './Component/AgeGender';
import TobaccoForm from './Component/TobaccoForm';
import DentalConfirm from './Component/DentalConfirm';
import OptometristsConfirm from './Component/OptometristsConfirm';
import Finish from './Component/Finish';
import {
  filterBioData,
  getBioDataFields,
  isFormikKeyEmpty,
  setDataBeforeRefresh,
  ThankYouPopUp,
} from './Component/common';

// SVG & Images
import {
  DentistFormsSVG,
  HealthCheckupSVG,
  OptometristSVG,
  PhysicianFormsSVG,
} from '@/images/WithoutLogin';
import Link from 'next/link';

const CustomStepLabel = styled(StepLabel)`
  .MuiStepIcon-root {
    fill: rgba(0, 0, 0, 0.12);
    font-weight: 500;

    &.Mui-active {
      fill: var(--primary-button-background-color) !important;
    }
    &.Mui-completed {
      fill: var(--primary-button-background-color) !important;
    }
  }

  .MuiStepLabel-label {
    font-size: 1rem;
    font-weight: 400;
    color: #000000de;

    &.Mui-disabled {
      color: #00000061;
    }
  }

  .MuiSvgIcon-root {
    fill: rgba(0, 0, 0, 0.12);

    &.Mui-completed {
      fill: var(--primary-button-background-color) !important;
    }
    &.Mui-active {
      fill: var(--primary-button-background-color) !important;
    }
  }

  .MuiStepIcon-text {
    fill: #fff !important;
  }
`;

const Forms = () => {
  const { getListQuery, addUpdateQuery } = useApiQueries();
  const router = useRouter();
  const searchParams = useSearchParams();
  const Currentstep = searchParams.get('step');
  const cardRef = useRef<HTMLDivElement | null>(null);
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const serverErrorToast = useServerToast();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const isDesktop = useMediaQuery(SCREEN_SOLUTION.DESKTOP);
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [showModel, setShowModel] = useState(false);
  const [popupDisplay, setPopupDisplay] = useState(true);
  const [userVerified, setuserVerified] = useState(false);
  const [disableContinue, setDisableContinue] = useState(false);
  const [zipPostalCodeVerify, setZipPostalCodeVerify] = useState(false);

  const {
    formListLoading,
    formList,
    formData,
    nextPageUrl,
    userId,
    orgId,
    formType,
    filledData,
    stepsHistory,
    // -------
    bioMetricData,
    diseaseData,
    dentalData,
    optometristData,
    ageGenderData,
    tobaccoData,
    signatureData,
    confirmationData,
    iscontinue,
    steps,
  } = useSelector((state: RootState) => state.WithoutloginFormSlice);

  const transformedList = _map(_toPairs(formList), ([key, value]) => ({
    id: key,
    activity_name: value,
  }));

  useEffect(() => {
    if (_isEmpty(formList) && !formListLoading) {
      dispatch(getFormList(getListQuery));
    }
  }, []);

  useEffect(() => {
    if (!_isEmpty(formList) && formik.values.form_type === NULL) {
      formik.setFieldValue('form_type', transformedList[0] || NULL);
    }
  }, [formList]);

  useEffect(() => {
    if (Currentstep === null) {
      router.push(`/forms?step=signature`);
    } else if (Currentstep === 'signature') {
      setActiveStep(0);
    } else if (
      Currentstep === 'dental' ||
      Currentstep === 'optometrists' ||
      Currentstep === 'disease' ||
      Currentstep === 'age' ||
      Currentstep === 'tobacco' ||
      Currentstep === 'biometric'
    ) {
      setActiveStep(1);
    } else if (
      Currentstep === 'dental-confirm' ||
      Currentstep === 'optometrists-confirm' ||
      Currentstep === 'confirm'
    ) {
      setActiveStep(2);
    } else if (Currentstep === 'physician-register') {
      setActiveStep(3);
    } else if (Currentstep === 'thanks') {
      setActiveStep(4);
    }
    if (Currentstep && Currentstep !== nextPageUrl) {
      if (userId === null && Currentstep !== 'thanks') {
        dispatch(setnextPageUrl('signature'));
        setActiveStep(0);
      } else {
        dispatch(setnextPageUrl(Currentstep));
      }
      const index = _indexOf(stepsHistory, Currentstep);
      if (userId === null && Currentstep !== 'thanks') {
        dispatch(setStepsHistory(['signature']));
        setActiveStep(0);
      } else {
        if (index !== -1) {
          // If navigating back, remove steps after the current one
          dispatch(setStepsHistory(_slice(stepsHistory, 0, index + 1)));
        } else {
          // If navigating forward, add new step
          dispatch(setStepsHistory([...stepsHistory, Currentstep]));
        }
      }
    }
  }, [Currentstep]);

  useEffect(() => {
    if (nextPageUrl) router.push(`/forms?step=${nextPageUrl}`);
  }, [nextPageUrl]);

  const handleResetData = () => {
    formik.resetForm();
    dispatch(setUserId(NULL));
    dispatch(setformType(NULL));
    dispatch(setFilledData(NULL));
    dispatch(setStepsHistory(EMPTY_ARRAY));

    dispatch(setBioMetricData(NULL));
    dispatch(setDiseaseData(NULL));
    dispatch(setDentalData(NULL));
    dispatch(setOptometristData(NULL));
    dispatch(setAgeGenderData(NULL));
    dispatch(setTobaccoData(NULL));
    // dispatch(setsignatureStep(savedData?.signatureData || {}));
    dispatch(setConfirmationData(NULL));
  };

  const submitForm = async (stepType: any, getType: any, values: any) => {
    setLoading(true);
    try {
      const response = await addUpdateQuery('/form/form-steps', {
        stepType,
        getType,
        user_id: userId,
        fillType: 1,
        ...values,
      });

      if (response?.data?.success === 1) {
        clearValidation();
        setPopupDisplay(true);
        const signatureStep = response?.data?.data?.filledData?.signatureStep
          ? JSON.parse(response?.data?.data?.filledData.signatureStep)
          : null;

        if (signatureStep?.user_id) {
          dispatch(setUserId(signatureStep?.user_id));
        }

        if (signatureStep?.company_id) {
          dispatch(setOrgId(signatureStep?.company_id));
        }

        if (signatureStep?.physiciantype_id) {
          dispatch(setformType(signatureStep?.physiciantype_id));
        }
        if (response?.data?.data?.nestSteps === 'biometric') {
          dispatch(setBioMetricData(response?.data?.data?.nextStepsDatas));
        } else if (response?.data?.data?.nestSteps === 'disease') {
          dispatch(setDiseaseData(response?.data?.data?.nextStepsDatas));
        } else if (response?.data?.data?.nestSteps === 'dental') {
          dispatch(setDentalData(response?.data?.data?.nextStepsDatas));
        } else if (response?.data?.data?.nestSteps === 'optometrists') {
          dispatch(setOptometristData(response?.data?.data?.nextStepsDatas));
        } else if (response?.data?.data?.nestSteps === 'age') {
          dispatch(setAgeGenderData(response?.data?.data?.nextStepsDatas));
        } else if (response?.data?.data?.nestSteps === 'tobacco') {
          dispatch(setTobaccoData(response?.data?.data?.nextStepsDatas));
        } else if (
          response?.data?.data?.nestSteps === 'confirm' ||
          response?.data?.data?.nestSteps === 'dental-confirm' ||
          response?.data?.data?.nestSteps === 'optometrists-confirm'
        ) {
          dispatch(setConfirmationData(response?.data?.data?.nextStepsDatas));
        }
        // Add the current step to the history
        if (response?.data?.data?.nestSteps === 'thanks' && iscontinue) {
          dispatch(addStepToHistory('physician-register'));
          dispatch(setnextPageUrl('physician-register'));
          router.push(`/forms?step=physician-register`);
        } else {
          dispatch(addStepToHistory(response?.data?.data?.nestSteps));
          dispatch(setnextPageUrl(response?.data?.data?.nestSteps));
          router.push(`/forms?step=${response?.data?.data?.nestSteps}`);
        }
        dispatch(setFilledData({ ...response?.data?.data?.filledData }));
        dispatch(setFormData(response?.data?.data?.nextStepsDatas));
        if (response?.data?.data?.nestSteps === 'thanks' && !iscontinue) {
          setOpenModal(true);
        }
      } else {
        errorToast(response?.data.message);
      }
    } catch (error) {
      serverErrorToast(error);
    } finally {
      setLoading(false);
    }
  };

  const clearValidation = () => {
    formik.setErrors({});
    formik.setTouched({});
  };

  const handleSubmit = (values: any) => {
    const currentStepUrl = Currentstep || 'signature';

    const biometricFielsList = (providerType: any, fieldId: any): boolean =>
      activeStep === 1 &&
      providerType == '1' &&
      Currentstep === 'biometric' &&
      _includes(getRequiredFieldsIds, fieldId);
    const stepMapping = {
      biometric: {
        stepType: 'biometric',
        getType: 2,
        values: {
          signatureStep: filledData?.signatureStep
            ? JSON.stringify(filledData.signatureStep)
            : EMPTY_STRING,
          age_gender_setting: values?.age_gender_setting,
          tobacco_setting: values?.tobacco_setting,
          ...(biometricFielsList('1', '1') && {
            height_ft: values?.height_ft?.id,
            height_in: values?.height_in?.id,
          }),
          ...(biometricFielsList('1', '2') && { weight: values?.weight }),
          ...(biometricFielsList('1', '3') && {
            systolic: values?.systolic,
            diastolic: values?.diastolic,
          }),
          ...(biometricFielsList('1', '4') && {
            total_cholesterol: values?.total_cholesterol,
          }),
          ...(biometricFielsList('1', '5') && { hdl: values?.hdl }),
          ...(biometricFielsList('1', '6') && {
            blood_glucose: values?.blood_glucose,
            alc: values?.alc,
          }),
          ...(biometricFielsList('1', '7') && { ldl: values?.ldl }),
          ...(biometricFielsList('1', '8') && {
            triglycerides: values?.triglycerides,
          }),
          ...(biometricFielsList('1', '9') && {
            date: moment(values?.date).format(DATE_FORMATE.MM_DD_YYYY),
            co_qualitative_results: values?.co_qualitative_results,
            co_qualitative_results_check_one:
              values?.co_qualitative_results_check_one?.id,
            co_testing_method: values?.co_testing_method?.id,
          }),
          ...(biometricFielsList('1', '10') && { waist: values?.waist }),
        },
      },
      age: {
        stepType: 'age',
        getType: 2,
        values: {
          signatureStep: filledData?.signatureStep
            ? JSON.stringify(filledData?.signatureStep)
            : EMPTY_STRING,
          selected_age_option: JSON.stringify(values?.selected_age_options),
        },
      },
      disease: {
        stepType: 'disease',
        getType: 2,
        values: {
          selected_disease:
            values?.selected_disease !== NULL
              ? values?.selected_disease.join(',')
              : '',
        },
      },
      dental: {
        stepType: 'dental',
        getType: 2,
        values: {
          visit_date:
            values?.visit_date &&
            moment(values?.visit_date).format(DATE_FORMATE.MM_DD_YYYY),
          first_visit_date:
            values?.first_visit_date &&
            moment(values?.first_visit_date).format(DATE_FORMATE.MM_DD_YYYY),
          second_visit_date:
            values?.second_visit_date &&
            moment(values?.second_visit_date).format(DATE_FORMATE.MM_DD_YYYY),
        },
      },
      optometrists: {
        stepType: 'optometrists',
        getType: 2,
        values: {
          visit_date: moment(values?.visit_date_optometrist).format(
            DATE_FORMATE.MM_DD_YYYY
          ),
        },
      },
      tobacco: {
        stepType: 'tobacco',
        getType: 2,
        values: {
          tobacco_option: values?.tobacco_option,
        },
      },
      signature: {
        stepType: 'signature',
        getType: 2,
        values: {
          form_type: values?.form_type?.id,
          user_code: values?.user_code,
          physician_date: moment(values?.physician_date).format(
            DATE_FORMATE.MM_DD_YYYY
          ),
          signature: values?.signature,
          hippa_relese_confirm: values?.hippa_relese_confirm,
          confirm_healthcare_provider: values?.confirm_healthcare_provider,
          first_name: values?.first_name,
          last_name: values?.last_name,
          office_phone: values?.office_phone,
          email: values?.email,
        },
      },
      confirm: {
        stepType: 'confirm',
        getType: 2,
        values: {
          signatureStep: filledData?.signatureStep
            ? JSON.stringify(filledData?.signatureStep)
            : EMPTY_STRING,
          biometricStep: filledData?.biometricStep
            ? JSON.stringify(filledData?.biometricStep)
            : EMPTY_STRING,
          diseaseStep: filledData?.diseaseStep
            ? JSON.stringify(filledData?.diseaseStep)
            : EMPTY_STRING,
          ageStep: filledData?.ageStep
            ? JSON.stringify(filledData?.ageStep)
            : EMPTY_STRING,
          tobaccoStep: filledData?.tobaccoStep
            ? JSON.stringify(filledData?.tobaccoStep)
            : EMPTY_STRING,
        },
      },
      'dental-confirm': {
        stepType: 'dental-confirm',
        getType: 2,
        values: {
          signatureStep: filledData?.signatureStep
            ? JSON.stringify(filledData?.signatureStep)
            : EMPTY_STRING,
          dentalStep: filledData?.dentalStep
            ? JSON.stringify(filledData?.dentalStep)
            : EMPTY_STRING,
        },
      },
      'optometrists-confirm': {
        stepType: 'optometrists-confirm',
        getType: 2,
        values: {
          signatureStep: filledData?.signatureStep
            ? JSON.stringify(filledData?.signatureStep)
            : EMPTY_STRING,
          optometristsStep: filledData?.optometristsStep
            ? JSON.stringify(filledData?.optometristsStep)
            : EMPTY_STRING,
        },
      },
      'physician-register': {
        stepType: 'physician-register',
        getType: 2,
        values: {
          pname: values?.pname,
          wphone: Number(values?.wphone),
          fax: values?.fax,
          address: values?.address,
          address2: values?.address2,
          country: values?.country?.id,
          state: values?.state,
          city: values?.city,
          zip: values?.zip,
          username: values?.username,
          password: values?.password,
          confpassword: values?.confpassword,
          signatureStep: filledData?.signatureStep
            ? JSON.stringify(filledData?.signatureStep)
            : EMPTY_STRING,
        },
      },
    };

    const currentStep = stepMapping[currentStepUrl as keyof typeof stepMapping];

    if (
      (formik?.values?.tobacco_setting === 1 ||
        formik?.values?.age_gender_setting === 1) &&
      Currentstep === 'biometric' &&
      activeStep === 1 &&
      popupDisplay
    ) {
      setShowModel(true);
    } else {
      if (currentStep && userVerified) {
        if (iscontinue) {
          // If the user is continuing, submit the form and go to the Optional page
          submitForm(
            currentStep?.stepType,
            currentStep?.getType,
            currentStep?.values
          );
          setActiveStep(3); // Set to Optional step
        } else {
          if (
            (activeStep === 2 || activeStep === 3) &&
            (Currentstep === 'confirm' ||
              Currentstep === 'dental-confirm' ||
              Currentstep === 'optometrists-confirm' ||
              Currentstep === 'register-physician')
          ) {
            dispatch(setSteps(['ID', 'Enter', 'Done', 'Optional', 'Finish']));
          }
          // If the user is submitting, submit the form and go to Finish page
          submitForm(
            currentStep?.stepType,
            currentStep?.getType,
            currentStep?.values
          );
        }
      }
    }
  };

  const [initialValues] = useState<any>({
    form_type: NULL,
    user_code: EMPTY_STRING,
    first_name: EMPTY_STRING,
    last_name: EMPTY_STRING,
    physician_date: moment(),
    office_phone: EMPTY_STRING,
    email: EMPTY_STRING,
    signature: EMPTY_STRING,
    hippa_relese_confirm: 0,
    confirm_healthcare_provider: 1,
    age_gender_setting: 0,
    tobacco_setting: 0,
    height_ft: NULL,
    height_in: NULL,
    weight: NULL,
    systolic: NULL,
    diastolic: NULL,
    total_cholesterol: NULL,
    hdl: NULL,
    blood_glucose: NULL,
    test_type: TEST_TYPE[0],
    alc: NULL,
    ldl: NULL,
    triglycerides: NULL,
    waist: NULL,
    visit_date: NULL,
    first_visit_date: NULL,
    second_visit_date: NULL,
    visit_date_optometrist: NULL,
    selected_age_options: [],
    selected_disease: NULL,
    tobacco_option: NULL,
    pname: EMPTY_STRING,
    wphone: EMPTY_STRING,
    fax: EMPTY_STRING,
    address: EMPTY_STRING,
    address2: EMPTY_STRING,
    country: NULL,
    state: EMPTY_STRING,
    city: EMPTY_STRING,
    zip: EMPTY_STRING,
    username: EMPTY_STRING,
    password: EMPTY_STRING,
    confpassword: EMPTY_STRING,
    practice_contact: 1,
  });

  const getRequiredFieldsIds = _map(bioMetricData?.bio_data_field, 'id') || [];

  const isFieldRequired = (providerType: any, fieldId: any): boolean =>
    activeStep === 1 &&
    providerType == '1' &&
    Currentstep === 'biometric' &&
    formik?.values?.age_gender_setting !== 1 &&
    _includes(getRequiredFieldsIds, fieldId) &&
    !bioMetricData?.fieldRequired;

  const validationSchema = Yup.object().shape({
    form_type: Yup.object().required('This field is required'),
    user_code: Yup.string().required('Member ID is required'),
    first_name: Yup.string().required('First Name is required'),
    last_name: Yup.string().required('Last Name is required'),
    physician_date: Yup.string().required('Required'),
    office_phone: Yup.string().matches(
      validPhoneNumber,
      'Please enter valid phone number.'
    ),
    email: Yup.string()
      .matches(validEmail, 'Invalid email address')
      .required('Email is required'),
    signature: Yup.string().required('Signature is required'),

    visit_date: Yup.object().when('$condition', (condition: any, schema: any) =>
      activeStep === 1 &&
      Currentstep === 'dental' &&
      dentalData?.showNumberOfFields === 1
        ? schema.required(
            dentalData?.showNumberOfFields === 1
              ? 'Visit Date is required'
              : 'Patient First Visit Date is required'
          )
        : schema.notRequired()
    ),

    first_visit_date: Yup.object().when(
      '$condition',
      (condition: any, schema: any) =>
        activeStep === 1 &&
        Currentstep === 'dental' &&
        dentalData?.showNumberOfFields === 2
          ? schema.required('Patient First Visit Date is required')
          : schema.notRequired()
    ),

    second_visit_date: Yup.object().when(
      '$condition',
      (condition: any, schema: any) =>
        activeStep === 1 &&
        Currentstep === 'dental' &&
        dentalData?.showNumberOfFields === 2
          ? schema.required('Patient Second Visit Date is required')
          : schema.notRequired()
    ),

    visit_date_optometrist:
      activeStep === 1 && Currentstep === 'optometrists'
        ? Yup.object().required('Visit Date is required')
        : Yup.object().notRequired(),

    height_ft: Yup.object().when('$condition', (condition: any, schema) =>
      isFieldRequired('1', '1')
        ? schema.required('Foot is required.')
        : schema.notRequired()
    ),

    weight: Yup.number()
      .min(1, 'Weight range is between 0 to 999.')
      .max(999, 'Weight range is between 0 to 999.')
      .when('$condition', (condition: any, schema: any) =>
        isFieldRequired('1', '2')
          ? schema.required('Weight is required.')
          : schema.notRequired()
      ),
    systolic: Yup.number()
      .min(10, 'BP systolic range is between 10 to 300.')
      .max(300, 'BP systolic range is between 10 to 300.')
      .when('$condition', (condition: any, schema: any) =>
        isFieldRequired('1', '3')
          ? schema.required('Systolic is required.')
          : schema.notRequired()
      ),

    diastolic: Yup.number()
      .min(10, 'BP diastolic range is between 10 to 300.')
      .max(300, 'BP diastolic range is between 10 to 300.')
      .when('$condition', (condition: any, schema: any) =>
        isFieldRequired('1', '3')
          ? schema.required('Diastolic is required.')
          : schema.notRequired()
      ),

    total_cholesterol: Yup.number()
      .min(10, 'Total Cholesterol range is between 10 to 1000.')
      .max(1000, 'Total Cholesterol range is between 10 to 1000.')
      .when('$condition', (condition: any, schema: any) =>
        isFieldRequired('1', '4')
          ? schema.required('Total Cholesterol is required.')
          : schema.notRequired()
      ),

    hdl: Yup.number()
      .min(10, 'HDL Cholesterol range is between 10 to 500.')
      .max(500, 'HDL Cholesterol range is between 10 to 500.')
      .when('$condition', (condition: any, schema: any) =>
        isFieldRequired('1', '5')
          ? schema.required('HDL is required.')
          : schema.notRequired()
      ),

    blood_glucose: Yup.number()
      .min(10, 'Blood Glucose range is between 10 to 2500.')
      .max(2500, 'Blood Glucose range is between 10 to 2500.')
      .when('$condition', (condition: any, schema: any) =>
        isFieldRequired('1', '6')
          ? schema.required('Blood glucose is required.')
          : schema.notRequired()
      ),
    alc: Yup.number()
      .min(1, 'A1C range is between 1 to 15.')
      .max(15, 'A1C range is between 1 to 15.')
      .when('$condition', (condition: any, schema: any) =>
        isFieldRequired('1', '6')
          ? schema.required('A1c is required.')
          : schema.notRequired()
      ),

    ldl: Yup.number()
      .min(10, 'LDL Cholesterol range is between 10 to 500.')
      .max(500, 'LDL Cholesterol range is between 10 to 500.')
      .when('$condition', (condition: any, schema: any) =>
        isFieldRequired('1', '7')
          ? schema.required('LDL is required.')
          : schema.notRequired()
      ),

    triglycerides: Yup.number()
      .min(10, 'Triglycerides range is between 10 to 1000.')
      .max(1000, 'Triglycerides range is between 10 to 1000.')
      .when('$condition', (condition: any, schema: any) =>
        isFieldRequired('1', '8')
          ? schema.required('Triglycerides is required.')
          : schema.notRequired()
      ),
    waist: Yup.number()
      .min(0, 'Waist range is between 10 to 100.')
      .max(100, 'Waist range is between 10 to 100.')
      .when('$condition', (condition: any, schema: any) =>
        isFieldRequired('1', '10')
          ? schema.required('Waist circumference is required.')
          : schema.notRequired()
      ),

    pname:
      activeStep === 3 && Currentstep === 'physician-register'
        ? Yup.string().required('Practice Name is required')
        : Yup.string().notRequired(),
    wphone:
      activeStep === 3 && Currentstep === 'physician-register'
        ? Yup.string().required('Office Phone is required')
        : Yup.string().notRequired(),

    address:
      activeStep === 3 && Currentstep === 'physician-register'
        ? Yup.string().required('Office Address is required')
        : Yup.string().notRequired(),

    country:
      activeStep === 3 && Currentstep === 'physician-register'
        ? Yup.object().required('Country is required')
        : Yup.object().notRequired(),

    state:
      activeStep === 3 && Currentstep === 'physician-register'
        ? Yup.string().required('State is required')
        : Yup.string().notRequired(),

    city:
      activeStep === 3 && Currentstep === 'physician-register'
        ? Yup.string().required('City is required')
        : Yup.string().notRequired(),

    zip:
      activeStep === 3 && Currentstep === 'physician-register'
        ? Yup.string().test(
            'zip-postal-code',
            'Please verify zip/postal code.',
            () => {
              return zipPostalCodeVerify;
            }
          )
        : Yup.string().notRequired(),
    password: Yup.string()
      .min(8, 'Passwords must be at least 8 characters long.')
      .max(255, 'Passwords must be at most 255 characters long')
      .when('$condition', (condition: any, schema: any) =>
        activeStep === 3 && Currentstep === 'physician-register'
          ? schema.required('Please enter your new password')
          : schema.notRequired()
      ),
    confpassword: Yup.string()
      .min(
        8,
        'Password and Re-enter Password must be at least 8 characters long.'
      )
      .max(
        255,
        'Password and Re-enter Password must be at most 255 characters long.'
      )
      .when('$condition', (condition: any, schema: any) =>
        activeStep === 3 && Currentstep === 'physician-register'
          ? schema
              .required('Please retype your new password')
              .oneOf([Yup.ref('password')], 'Passwords must match')
          : schema.notRequired()
      ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: handleSubmit,
  });

  const handleBack = () => {
    if (stepsHistory.length > 1) {
      const updatedHistory = [...stepsHistory];
      updatedHistory.pop();
      const previousStep = _last(updatedHistory);
      dispatch(setStepsHistory(updatedHistory));

      dispatch(setnextPageUrl(previousStep));
      router.push(`/forms?step=${previousStep}`);
    }
  };

  const formPanel = () => {
    switch (Currentstep) {
      case 'dental':
        return (
          <DentalForm
            dentalData={dentalData}
            formik={formik}
            setDisableContinue={setDisableContinue}
          />
        );
      case 'optometrists':
        return (
          <OptometryForm optometristData={optometristData} formik={formik} />
        );
      case 'disease':
        return <DiseaseForm diseaseData={diseaseData} formik={formik} />;
      case 'age':
        return <AgeGender ageData={ageGenderData} formik={formik} />;
      case 'tobacco':
        return <TobaccoForm tobaccoData={tobaccoData} formik={formik} />;
      case 'biometric':
        return (
          <BiometricsForm formik={formik} biomatricsData={bioMetricData} />
        );
      default:
        return NULL;
    }
  };
  const ConfirmPanel = () => {
    switch (Currentstep) {
      case 'dental-confirm':
        return (
          <DentalConfirm
            dentalData={confirmationData}
            formik={formik}
            filledData={filledData}
          />
        );
      case 'optometrists-confirm':
        return (
          <OptometristsConfirm
            optometristData={confirmationData}
            formik={formik}
            filledData={filledData}
          />
        );
      case 'confirm':
        return (
          <Done
            formik={formik}
            nextStepsDatas={confirmationData}
            bioMetricData={bioMetricData}
          />
        );
      default:
        return NULL;
    }
  };

  const StepPanal: any = (() => {
    switch (activeStep) {
      case 1:
        return formPanel();
      case 2:
        return ConfirmPanel();
      case 3:
        return (
          <Optional
            formik={formik}
            orgId={orgId}
            userId={userId}
            zipPostalCodeVerify={zipPostalCodeVerify}
            setZipPostalCodeVerify={setZipPostalCodeVerify}
          />
        );
      case 4:
        return (
          <Finish nextStepsDatas={formData} handleResetData={handleResetData} />
        );
      case 0:
      default:
        return (
          <Id
            transformedList={transformedList}
            formik={formik}
            setuserVerified={setuserVerified}
            setDisableContinue={setDisableContinue}
          />
        );
    }
  })();

  useEffect(() => {
    const handleBeforeUnload = () => {
      const stateToSave = {
        formList,
        activeStep,
        userVerified,
        nextPageUrl,
        formData,
        userId,
        steps,
        formType,
        filledData,
        stepsHistory,
        bioMetricData,
        diseaseData,
        dentalData,
        optometristData,
        ageGenderData,
        tobaccoData,
        zipPostalCodeVerify,
        confirmationData,
        formikValues: formik.values, // Save formik values
      };
      if (userId !== null) {
        setFormDataSession(setDataBeforeRefresh(stateToSave));
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [
    formList,
    activeStep,
    userVerified,
    formData,
    nextPageUrl,
    userId,
    steps,
    formType,
    filledData,
    stepsHistory,
    bioMetricData,
    diseaseData,
    dentalData,
    optometristData,
    ageGenderData,
    tobaccoData,
    zipPostalCodeVerify,
    confirmationData,
    formik.values, // Track formik values as well
  ]);

  useEffect(() => {
    const savedData = getFormDataSession();

    if (savedData) {
      // Restore Formik values
      formik.setValues(setDataBeforeRefresh(savedData?.formikValues, true));

      // Restore Redux state
      dispatch(setFormList(savedData?.formList || {}));
      setuserVerified(savedData?.userVerified || false);
      setActiveStep(savedData?.activeStep || 0);
      dispatch(setnextPageUrl(savedData?.nextPageUrl || ''));
      dispatch(setFormData(savedData?.formData || {}));
      dispatch(setUserId(savedData?.userId || null));
      dispatch(setSteps(savedData?.steps || []));
      dispatch(setformType(savedData?.formType || null));
      dispatch(setFilledData(savedData?.filledData || {}));
      dispatch(setStepsHistory(savedData?.stepsHistory || []));

      dispatch(setBioMetricData(savedData?.bioMetricData || {}));
      dispatch(setDiseaseData(savedData?.diseaseData || {}));
      dispatch(setDentalData(savedData?.dentalData || {}));
      dispatch(setOptometristData(savedData?.optometristData || {}));
      dispatch(setAgeGenderData(savedData?.ageGenderData || {}));
      dispatch(setTobaccoData(savedData?.tobaccoData || {}));
      setZipPostalCodeVerify(savedData?.zipPostalCodeVerify || false);
      dispatch(setConfirmationData(savedData?.confirmationData || {}));

      removeFormDataSession(); // Clear session after restoring
    }
  }, []);

  const bio_data_field = getBioDataFields(formik?.values);

  const shouldCheck =
    activeStep === 1 &&
    Currentstep === 'biometric' &&
    formik.values?.age_gender_setting !== 1 &&
    !bioMetricData?.fieldRequired;

  const emptyFields = _map(
    _filter(
      filterBioData(bio_data_field, bioMetricData?.bio_data_field),
      isFormikKeyEmpty
    ),
    'name'
  );

  const checkHeightWeight =
    shouldCheck &&
    (_size(emptyFields) === 2 || _size(emptyFields) === 1) &&
    (_includes(emptyFields, 'Height') || _includes(emptyFields, 'Weight'));

  const allFormikKeysEmpty =
    shouldCheck && !checkHeightWeight && emptyFields?.length > 0;
  return (
    <>
      <Grid
        container
        padding={4.5}
        pr={{ xs: 2, sm: 2, md: 4.5, lg: 8 }}
        pl={{ xs: 2, sm: 2, md: 4.5, lg: 8 }}
        pb='20px'
      >
        <Grid size={{ xs: 12, sm: 12, md: 12, lg: 6 }}>
          <CardStyled
            ref={cardRef}
            mb='0'
            maxHeight={isMobile ? 'calc(100vh - 7rem)' : 'calc(100vh -  6rem)'}
            minHeight={isMobile ? 'calc(100vh - 7rem)' : 'calc(100vh -  6rem)'}
          >
            <Box display='flex' mb={isMobile ? 2 : 0}>
              <Image
                src={`/images/auth/logo.svg`}
                width={isMobile ? 144 : 191}
                height={isMobile ? 27 : 41}
                alt='Zomo health logo'
              />
            </Box>
            <CardStyled
              marginTop={isMobile ? '0' : '24'}
              mb={isMobile ? '0' : '24'}
              pl={isMobile ? '0' : '1.5rem'}
              pr={isMobile ? '0' : '1.5rem'}
              boxShadow='none'
            >
              <Stepper
                activeStep={activeStep}
                connector={
                  <StepConnector
                    sx={{
                      [`& .MuiStepConnector-line`]: {
                        display: { xs: 'none', sm: 'block', md: 'block' },
                      },
                    }}
                  />
                }
              >
                {_map(steps, (label, index) => {
                  const stepProps: { completed?: boolean } = {};
                  const labelProps: {
                    optional?: React.ReactNode;
                  } = {};

                  return (
                    <Step
                      key={label}
                      {...stepProps}
                      sx={{
                        pl: { xs: 0, sm: 0, md: 1 },
                        pr: { xs: 0, sm: 0, md: 1 },
                      }}
                    >
                      <CustomStepLabel {...labelProps}>{label}</CustomStepLabel>
                    </Step>
                  );
                })}
              </Stepper>
            </CardStyled>

            <Box
              maxHeight={
                isMobile ? 'calc(100vh - 18rem)' : 'calc(100vh -  19rem)'
              }
              overflow='auto'
            >
              <Form onSubmit={formik.handleSubmit} noValidate>
                <Box id='scroll-container'></Box>
                {StepPanal}
                {(activeStep === steps.length - 1 &&
                  Currentstep === 'thanks') ||
                Currentstep === 'thanks' ? (
                  <></>
                ) : (
                  <Stack justifyContent='center' alignItems='center'>
                    <Box
                      display='flex'
                      flexDirection='row'
                      gap={{ xs: 1.75 }}
                      pt={{ xs: 1, sm: 1, md: 2 }}
                      mb={{ xs: 0, sm: 0, md: 1, lg: 1 }}
                    >
                      {activeStep !== 0 && (
                        <Button
                          variant={BUTTON_VARIANT_TYPE.OUTLINED}
                          className='outline-primary'
                          width={66}
                          fontSize={16}
                          weight={500}
                          text='Back'
                          onClick={handleBack}
                        />
                      )}
                      {activeStep === 2 && (
                        <Button
                          variant={BUTTON_VARIANT_TYPE.CONTAINED}
                          width={66}
                          fontSize={16}
                          weight={500}
                          text='Continue'
                          formik={formik}
                          effect='progress'
                          onClick={() => {
                            dispatch(setContinue(true));
                            formik.handleSubmit();
                            const scrollContainer =
                              document.getElementById('scroll-container');
                            if (scrollContainer) {
                              scrollContainer.scrollIntoView({
                                behavior: 'smooth',
                                block: 'start',
                              });
                            }
                          }}
                        />
                      )}
                      {(formik.values.confirm_healthcare_provider === 1 ||
                        formik.values.hippa_relese_confirm === 1) && (
                        <Button
                          variant={BUTTON_VARIANT_TYPE.CONTAINED}
                          type={BUTTON_TYPE.SUBMIT}
                          disabled={
                            disableContinue &&
                            Currentstep === 'dental' &&
                            activeStep === 1
                          }
                          width={94}
                          fontSize={16}
                          weight={500}
                          loading={loading}
                          text={
                            activeStep === 2 || activeStep === 3
                              ? 'Submit'
                              : 'Continue'
                          }
                          formik={formik}
                          effect='progress'
                          onClick={() => {
                            if (allFormikKeysEmpty) {
                              errorToast(
                                'You have some form errors. Please check below.'
                              );
                              setLoading(false);
                            } else if (checkHeightWeight) {
                              errorToast(
                                'Please enter both Height and Weight to calculate BMI.'
                              );
                              setLoading(false);
                            } else if (
                              activeStep === 0 &&
                              formik?.values?.user_code !== EMPTY_STRING &&
                              !userVerified
                            ) {
                              errorToast(
                                'You have some form errors. Please check below.'
                              );
                            } else {
                              formik.handleSubmit();
                              const scrollContainer =
                                document.getElementById('scroll-container');
                              if (scrollContainer) {
                                scrollContainer.scrollIntoView({
                                  behavior: 'smooth',
                                  block: 'start',
                                });
                              }
                            }
                            dispatch(setContinue(false));
                          }}
                        />
                      )}
                    </Box>
                  </Stack>
                )}
              </Form>
              {activeStep === 0 && (
                <Typography
                  color='#757575'
                  fontSize='1rem'
                  fontWeight={500}
                  textAlign='center'
                  mt={{
                    xs: 1,
                    sm: 1,
                    md: 2.5,
                  }}
                  mb={{
                    xs: 1,
                    sm: 1,
                    md: 3,
                  }}
                  display={{ xs: 'flex' }}
                  alignItems='center'
                  justifyContent='center'
                >
                  If you are an existing user,&nbsp;
                  <Link
                    href='/login'
                    color='var(--primary-button-background-color)'
                  >
                    Click here
                  </Link>
                  &nbsp;to Login
                </Typography>
              )}
            </Box>
          </CardStyled>
          <Typography
            color='#757575'
            fontSize='1rem'
            fontWeight={500}
            textAlign='center'
            mt={1.5}
            // mb={3}
            display={{ xs: 'flex' }}
            alignItems='center'
            justifyContent='center'
          >
            {moment().format('YYYY')}© ZomoHealth.com | Privacy Policy
          </Typography>
        </Grid>
        <Grid
          size={{
            xs: 12,
            sm: 12,
            md: 12,
            lg: 6,
          }}
          display={{ xs: 'none', sm: 'none', md: 'none', lg: 'flex' }}
          justifyContent='center'
          alignItems='center'
        >
          <Box
            display='block'
            textAlign='center'
            width='35vw'
            maxHeight='660px'
            height='auto'
          >
            {formType === '1' ? (
              <PhysicianFormsSVG />
            ) : formType === '4' ? (
              <DentistFormsSVG />
            ) : formType === '24' ? (
              <OptometristSVG />
            ) : (
              <HealthCheckupSVG />
            )}
          </Box>
        </Grid>
      </Grid>
      <ThankYouPopUp
        openModal={openModal}
        setOpenModal={setOpenModal}
        setActiveStep={setActiveStep}
        activeStep={activeStep}
        loading={loading}
      />
      <FormModal
        showModel={showModel}
        setShowModel={setShowModel}
        setPopupDisplay={setPopupDisplay}
        formik={formik}
      />
    </>
  );
};

export default Forms;
