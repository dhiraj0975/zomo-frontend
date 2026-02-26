'use client';

// Libraries
import * as Yup from 'yup';
import { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import { useSearchParams, useRouter, useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import styled from '@emotion/styled';
import Grid from '@mui/material/Grid';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepButton from '@mui/material/StepButton';
import Box from '@mui/material/Box';
import moment from 'moment';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _set from 'lodash/set';
import _includes from 'lodash/includes';
import _find from 'lodash/find';
import _filter from 'lodash/filter';

// Common Components
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import LoadingScreen from '@/components/Loader';
import IdStep from '@/components/Forms/idStep';
import EnterStep from '@/components/Forms/enterStep';
import AgeGender from '@/components/Forms/ageGender';
import PhysicianVerification from '@/components/Forms/physicianVerification';
import Dental from '@/components/Forms/dental';
import Optometrist from '@/components/Forms/optometrist';
import Tobacco from '@/components/Forms/tobacco';
import DoneStep from '@/components/Forms/doneStep';
import EnterStepConfirmationModal from '@/components/Forms/enterStepConfirmationModal';
import useFormSession from '@/components/Forms/useFormSession';
import ThanksYouModal from '@/components/Forms/thanksYouModal';
import { Form, StatusSectionStyled } from '@/styles/common';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  validEmail,
  BUTTON_VARIANT_TYPE,
  DATE_FORMATE,
  BUTTON_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import {
  DATA_MANAGER_FORM_SUBMITTED_STEP,
  DATA_MANAGER_FORM_STEP_TYPE,
  DATA_MANAGER_FORM_ID,
  TEST_TYPE,
} from '@common/constants/form';
import Meta from '@/utils/meta';
import { dataManagerForm } from '@/utils/breadcrumbList';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { formCustomizationTypeList } from '@common/mocks/defaults';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setUsersListRefetch } from '@/redux/slices/DataManager/usersSlice';
import { setOrgWiseUsersListRefetch } from '@/redux/slices/DataManager/organizationsSlice';
import { setSubmittedFormsListRefetch } from '@/redux/slices/DataManager/submittedFormsSlice';

// API
import { useApiQueries } from '@/api';

const BoxStyled: any = styled(Box)`
  .MuiSvgIcon-root.MuiStepIcon-root.Mui-completed,
  .MuiSvgIcon-root.MuiStepIcon-root.Mui-active,
  .MuiStepLabel-label.Mui-completed,
  .MuiStepLabel-label.Mui-active {
    color: var(--color-common-icon);
    font-weight: 500;
  }

  button {
    font-family: unset;
  }

  .MuiStepConnector-line {
    border-color: var(--color-input-text-border);
  }

  .MuiSvgIcon-root.MuiStepIcon-root {
    color: var(--color-stepper-icon);
  }

  .MuiStepLabel-label {
    color: var(--color-stepper-text);
    font-size: 16px;
    font-weight: 400;
    line-height: 24px;
    font-family: unset;
  }

  a {
    text-decoration: none;
    color: var(--color-common-icon);
  }
`;

const EnterData = () => {
  const params = useParams<{ formId: string }>();
  const formId = params?.formId ? parseInt(params?.formId) : NULL;

  const { getOneQuery, addUpdateQuery } = useApiQueries();
  const dispatch = useDispatch();
  const searchParams = useSearchParams();

  useBreadcrumb('Form', dataManagerForm);
  const organizationId: any = searchParams.get('organizationId');

  // Browser Back Button Logic
  const step: any = searchParams.get('step');
  const subStep: any = searchParams.get('subStep');
  const currentStep = step === NULL ? 0 : parseInt(step);
  const currentSubStep = subStep === NULL ? 0 : parseInt(subStep);

  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [completed, setCompleted] = useState<any>(EMPTY_ARRAY);
  const [thanksYouModal, setThanksYouModal] = useState(false);
  const [initialValues] = useState<any>({
    patientMemberID: EMPTY_STRING,
    providerType: NULL,
    firstName: EMPTY_STRING,
    lastName: EMPTY_STRING,
    physicianDate: moment(),
    officePhone: EMPTY_STRING,
    email: EMPTY_STRING,
    heightFoot: NULL,
    heightInch: NULL,
    weight: EMPTY_STRING,
    systolic: EMPTY_STRING,
    diastolic: EMPTY_STRING,
    bloodGlucose: EMPTY_STRING,
    testType: TEST_TYPE[0],
    a1c: EMPTY_STRING,
    hdl: EMPTY_STRING,
    ldl: EMPTY_STRING,
    totalCholesterol: EMPTY_STRING,
    triglycerides: EMPTY_STRING,
    waistCircumference: EMPTY_STRING,
    dentistName: EMPTY_STRING,
    confirmDateOfVisitFirstTime: NULL,
    confirmDateOfVisitSecondTime: NULL,
    confirmDateOfVisit: NULL,
    optometristName: EMPTY_STRING,
    ageGenderList: EMPTY_ARRAY,
    physicianVerification: NULL,
  });

  // Form Related Details
  const [userDetails, setUserDetails] = useState<any>(NULL);
  const [completedStepDetails, setCompletedStepDetails] = useState<any>(NULL);
  const [stepType, setStepType] = useState<any>(DATA_MANAGER_FORM_STEP_TYPE[0]);

  // For Current & Previous Form Type
  const [currentFormType, setCurrentFormType] = useState<any>(NULL);
  const [previousFormType, setPreviousFormType] = useState<null | number>(NULL);

  // For Physician Visit Form Second Step Check List Content With Modals
  const [secondStepCheckListContent, setSecondStepCheckListContent] =
    useState<any>(NULL);
  const [enterStepConfirmationModal, setEnterStepConfirmationModal] =
    useState(false);
  const [enterStepCheckList, setEnterStepCheckList] = useState({
    1: false,
    2: false,
  });

  // For Age Gender Step Content
  const [ageGenderActivitiesContent, setAgeGenderActivitiesContent] =
    useState<any>(NULL);

  // For dentist Verification Step
  const [dentistVerification, setDentistVerification] = useState<any>(NULL);

  // For Physician Verification Step
  const [tobaccoContent, setTobaccoContent] = useState<any>(NULL);
  const [tobaccoList, setTobaccoList] = useState(EMPTY_ARRAY);

  // For Physician Visit Form Second Step Show Required Fields And Validation
  const [physicianFormShowFields, setPhysicianFormShowFields] =
    useState<any>(EMPTY_ARRAY);
  const [physicianFormRequiredFields, setPhysicianFormRequiredFields] =
    useState(false);

  // For Physician Visit Form Sub Steps
  const [physicianFormSecondSubStep, setPhysicianFormSecondSubStep] = useState({
    1: false,
    2: false,
  });

  // Verify User Code
  const [showVerifyCheckList, setShowVerifyCheckList] = useState({
    1: false,
    2: false,
  });
  const [verifyCheckList, setVerifyCheckList] = useState({
    1: false,
    2: false,
  });
  const [showDates, setShowDates] = useState({
    startDate: EMPTY_STRING,
    endDate: EMPTY_STRING,
  });

  const clearValidation = () => {
    formik.setErrors({}); // Clear all errors
    formik.setTouched({}); // Clear all touched fields
  };

  const clearPreviousStep = () => {
    formik.setFieldValue('heightFoot', NULL);
    formik.setFieldValue('heightInch', NULL);
    formik.setFieldValue('weight', EMPTY_STRING);
    formik.setFieldValue('systolic', EMPTY_STRING);
    formik.setFieldValue('diastolic', EMPTY_STRING);
    formik.setFieldValue('bloodGlucose', EMPTY_STRING);
    formik.setFieldValue('testType', TEST_TYPE[0]);
    formik.setFieldValue('a1c', EMPTY_STRING);
    formik.setFieldValue('hdl', EMPTY_STRING);
    formik.setFieldValue('ldl', EMPTY_STRING);
    formik.setFieldValue('totalCholesterol', EMPTY_STRING);
    formik.setFieldValue('triglycerides', EMPTY_STRING);
    formik.setFieldValue('waistCircumference', EMPTY_STRING);
    formik.setFieldValue('dentistName', EMPTY_STRING);
    formik.setFieldValue('confirmDateOfVisitFirstTime', NULL);
    formik.setFieldValue('confirmDateOfVisitSecondTime', NULL);
    formik.setFieldValue('confirmDateOfVisit', NULL);
    formik.setFieldValue('optometristName', EMPTY_STRING);
    formik.setFieldValue('ageGenderList', EMPTY_ARRAY);
    formik.setFieldValue('physicianVerification', NULL);
    setPhysicianFormShowFields(EMPTY_ARRAY);
    setPhysicianFormRequiredFields(false);
    setEnterStepCheckList({ 1: false, 2: false });
    setPhysicianFormSecondSubStep({ 1: false, 2: false });

    // For Remove Content
    setSecondStepCheckListContent(NULL);
    setAgeGenderActivitiesContent(NULL);
    setDentistVerification(NULL);
    setTobaccoContent(NULL);
    setTobaccoList(EMPTY_ARRAY);
  };

  const validUserCodes = async (userCode: string, formType: number) => {
    clearValidation();
    try {
      const response: any = await getOneQuery('/form/login-validUserCode', {
        user_code: userCode,
        form_type: formType,
      });
      if (response?.data?.data) {
        const type = response?.data?.data?.type;
        setShowVerifyCheckList({
          1: type === 0 || type === 1,
          2: type === 0,
        });
        setVerifyCheckList({
          1: type === 0 || type === 1,
          2: type === 0,
        });
        setShowDates({
          startDate: response?.data?.data?.start_date,
          endDate: response?.data?.data?.end_date,
        });
        return;
      }
      serverErrorToast(response);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  const getUserDetails = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/health-checkup/user-forms/get-one',
        {
          id: formId,
        }
      );
      if (response?.data?.success) {
        if (
          response?.data?.data?.form_id !==
          DATA_MANAGER_FORM_ID.TOBACCO_AFFIDAVIT_FORM
        ) {
          validUserCodes(
            response?.data?.data?.user?.code,
            response?.data?.data?.form_id
          );
        }
        setCurrentFormType(response?.data?.data?.form_id);
        formik.setFieldValue(
          'patientMemberID',
          response?.data?.data?.user?.code
        );
        formik.setFieldValue(
          'providerType',
          _find(formCustomizationTypeList, {
            id: response?.data?.data?.form_id,
          }) || NULL
        );
        setUserDetails(response.data.data);
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  // Browser Back Button Logic
  const handleTabChange = (step: number, subStep?: number) => {
    const query: Record<string, string> = {};
    if (step > 0) query.step = String(step);
    if (subStep !== undefined) query.subStep = String(subStep);
    const queryString = new URLSearchParams(query).toString();
    const url = `/data-manager-dashboard/${formId}${
      queryString ? `?${queryString}` : EMPTY_STRING
    }`;
    router.push(url);
  };

  useEffect(() => {
    if (currentStep !== activeStep || currentSubStep) {
      if (currentSubStep === 1)
        return setPhysicianFormSecondSubStep({ 1: true, 2: false });
      if (currentSubStep === 2)
        return setPhysicianFormSecondSubStep({ 1: false, 2: true });
      if (currentSubStep === 0)
        setPhysicianFormSecondSubStep({ 1: false, 2: false });
      setActiveStep(currentStep);
    }
  }, [currentStep, currentSubStep]);
  // Browser Back Button Logic End

  useEffect(() => {
    if (!formId) {
      setLoading(true);
      return errorToast('Form id is required.');
    }
    getUserDetails();
  }, []);

  const setModalContent = () => {
    const { 1: isEnterStepCheck1, 2: isEnterStepCheck2 } = enterStepCheckList;
    const messages = {
      both: 'You selected that the individual only completed the age/gender preventive screening as well as physician tobacco use verification and not the physician visit and biometric screening. If this is accurate you can proceed. If not, please uncheck the checkbox.',
      enterStepCheck1:
        'You selected that the individual only completed the age/gender preventive screening and not the physician visit and biometric screening. If this is accurate you can proceed. If not, please uncheck the checkbox.',
      enterStepCheck2:
        'You selected that the individual only completed the physician tobacco use verification and not the physician visit and biometric screening. If this is accurate you can proceed. If not, please uncheck the checkbox.',
    };
    if (isEnterStepCheck1 && isEnterStepCheck2) return messages.both;
    if (isEnterStepCheck1) return messages.enterStepCheck1;
    if (isEnterStepCheck2) return messages.enterStepCheck2;
    return EMPTY_STRING;
  };

  const isFieldRequired = (providerType: number, fieldId: number) =>
    activeStep === 1 &&
    _includes(
      [
        DATA_MANAGER_FORM_ID.PHYSICIAN_VISIT_FORM,
        DATA_MANAGER_FORM_ID.BIOMETRIC_SCREENING_FORM,
      ],
      providerType
    ) &&
    _includes(physicianFormShowFields, fieldId) &&
    physicianFormRequiredFields;

  const isFieldRequiredDfOf = (list: any[], providerType: number) =>
    activeStep === 1 && _includes(list, providerType);

  const validationSchema = Yup.object().shape({
    providerType: Yup.object().required('Provider type is required.'),
    firstName: Yup.string().required('Provider first name is required.'),
    lastName: Yup.string().required('Provider last name is required.'),
    physicianDate: Yup.date().required('Physician date is required.'),
    email: Yup.string()
      .matches(validEmail, 'Please enter a valid email address.')
      .required('Email is required.'),
    heightFoot: Yup.object().when('providerType', (condition, schema) =>
      isFieldRequired(condition[0]?.id, 1)
        ? schema.required('Foot is required.')
        : schema.notRequired()
    ),
    heightInch: Yup.object().when('providerType', (condition, schema) =>
      isFieldRequired(condition[0]?.id, 1)
        ? schema.required('Inch is required.')
        : schema.notRequired()
    ),
    weight: Yup.number()
      .min(0, 'Weight range is between 0 to 999.')
      .max(999, 'Weight range is between 0 to 999.')
      .when('providerType', (condition, schema) =>
        isFieldRequired(condition[0]?.id, 2)
          ? schema.required('Weight is required.')
          : schema.notRequired()
      ),
    systolic: Yup.number()
      .min(10, 'BP systolic range is between 10 to 300.')
      .max(300, 'BP systolic range is between 10 and 300.')
      .when('providerType', (condition, schema) =>
        isFieldRequired(condition[0]?.id, 3)
          ? schema.required('Systolic is required.')
          : schema.notRequired()
      ),
    diastolic: Yup.number()
      .min(10, 'BP diastolic range is between 10 to 300.')
      .max(300, 'BP diastolic range is between 10 and 300.')
      .when('providerType', (condition, schema) =>
        isFieldRequired(condition[0]?.id, 3)
          ? schema.required('Diastolic is required.')
          : schema.notRequired()
      ),
    bloodGlucose: Yup.number()
      .min(10, 'Blood Glucose range is between 10 to 2500.')
      .max(2500, 'Blood Glucose range is between 10 and 2500.')
      .when('providerType', (condition, schema) =>
        isFieldRequired(condition[0]?.id, 6)
          ? schema.required('Blood glucose is required.')
          : schema.notRequired()
      ),
    a1c: Yup.number()
      .min(1, 'A1C range is between 1 to 15.')
      .max(15, 'A1C range is between 1 and 15.')
      .when('providerType', (condition, schema) =>
        isFieldRequired(condition[0]?.id, 6)
          ? schema.required('A1c is required.')
          : schema.notRequired()
      ),
    hdl: Yup.number()
      .min(10, 'HDL Cholesterol range is between 10 to 500.')
      .max(500, 'HDL Cholesterol range is between 10 and 500.')
      .when('providerType', (condition, schema) =>
        isFieldRequired(condition[0]?.id, 5)
          ? schema.required('HDL is required.')
          : schema.notRequired()
      ),
    ldl: Yup.number()
      .min(10, 'LDL Cholesterol range is between 10 to 500.')
      .max(500, 'LDL Cholesterol range is between 10 and 500.')
      .when('providerType', (condition, schema) =>
        isFieldRequired(condition[0]?.id, 7)
          ? schema.required('LDL is required.')
          : schema.notRequired()
      ),
    totalCholesterol: Yup.number()
      .min(10, 'Total Cholesterol range is between 10 to 1000.')
      .max(1000, 'Total Cholesterol range is between 10 and 1000.')
      .when('providerType', (condition, schema) =>
        isFieldRequired(condition[0]?.id, 4)
          ? schema.required('Total cholesterol is required.')
          : schema.notRequired()
      ),
    triglycerides: Yup.number()
      .min(10, 'Triglycerides range is between 10 to 1000.')
      .max(1000, 'Triglycerides range is between 10 and 1000.')
      .when('providerType', (condition, schema) =>
        isFieldRequired(condition[0]?.id, 8)
          ? schema.required('Triglycerides is required.')
          : schema.notRequired()
      ),
    waistCircumference: Yup.number()
      .min(10, 'Waist range is between 10 to 100.')
      .max(100, 'Waist range is between 10 and 100.')
      .when('providerType', (condition, schema) =>
        isFieldRequired(condition[0]?.id, 10)
          ? schema.required('Waist circumference is required.')
          : schema.notRequired()
      ),
    confirmDateOfVisitFirstTime: Yup.date().when(
      'providerType',
      (condition, schema) =>
        isFieldRequiredDfOf([2], condition[0]?.id) &&
        !dentistVerification?.fieldOne[0]?.disabled
          ? schema.required('Confirm date of visit first time is required.')
          : schema.notRequired()
    ),
    confirmDateOfVisitSecondTime: Yup.date().when(
      'providerType',
      (condition, schema) =>
        isFieldRequiredDfOf([2], condition[0]?.id) &&
        !dentistVerification?.fieldTwo[0]?.disabled
          ? schema.required('Confirm date of visit second time is required.')
          : schema.notRequired()
    ),
    confirmDateOfVisit: Yup.date().when('providerType', (condition, schema) =>
      isFieldRequiredDfOf([3], condition[0]?.id)
        ? schema.required('Confirm date of visit is required.')
        : schema.notRequired()
    ),
  });

  const updateCompletedStep = (stepKey: string, stepValue: any) => {
    setCompletedStepDetails({
      ...completedStepDetails,
      [stepKey]: stepValue,
    });
  };

  const setBioDataFields = (data: any) => {
    setSecondStepCheckListContent(data?.nextStepsDatas);
    setPhysicianFormShowFields(
      _map(data?.nextStepsDatas?.bio_data_field, (item) => Number(item.id))
    );
    setPhysicianFormRequiredFields(data?.nextStepsDatas?.fieldRequired === 0);
  };

  const handleAgeGenderList = (data: any) => {
    const ageGenderIds = _map(
      _filter(formik?.values?.ageGenderList, { isCheck: 1 }),
      'id'
    );
    if (_size(formik?.values?.ageGenderList) === 0) {
      formik.setFieldValue(
        'ageGenderList',
        _map(data?.nextStepsDatas?.ageActivitys, (item: any) => ({
          ...item,
          date: NULL,
          physicianName: EMPTY_STRING,
          physicianSignature: EMPTY_STRING,
          isCheck: _includes(ageGenderIds, item?.id) ? 1 : 0,
        }))
      );
    }
  };

  // Function to set form type wise data
  const formTypeWiseDataSet = (data: any, activeStep: number | string) => {
    const filled = data?.filledData;
    const next = data?.nextStepsDatas;
    switch (currentFormType) {
      case DATA_MANAGER_FORM_ID.PHYSICIAN_VISIT_FORM:
        if (activeStep === 0) {
          updateCompletedStep('signatureStep', filled?.signatureStep);
          setBioDataFields(data);
        } else if (activeStep === 1) {
          updateCompletedStep('biometricStep', filled?.biometricStep);
          setAgeGenderActivitiesContent(next);
          handleAgeGenderList(data);
        } else if (activeStep === 2) {
          updateCompletedStep('ageStep', filled?.ageStep);
          setTobaccoContent(next);
          setTobaccoList(next?.tobaccoOption);
        } else if (activeStep === 3) {
          updateCompletedStep('tobaccoStep', filled?.tobaccoStep);
        }
        break;
      case DATA_MANAGER_FORM_ID.DENTAL_VISIT_FORM:
        if (activeStep === 0) {
          setDentistVerification(next);
          updateCompletedStep('signatureStep', filled?.signatureStep);
        } else {
          updateCompletedStep('dentalStep', filled?.dentalStep);
        }
        break;
      case DATA_MANAGER_FORM_ID.OPTOMETRY_OPHTHALMOLOGY_VISIT_FORM:
        if (activeStep === 0) {
          updateCompletedStep('signatureStep', filled?.signatureStep);
        } else {
          updateCompletedStep('optometristsStep', filled?.optometristsStep);
        }
        break;
      case DATA_MANAGER_FORM_ID.BIOMETRIC_SCREENING_FORM:
        if (activeStep === 0) {
          updateCompletedStep('signatureStep', filled?.signatureStep);
          setBioDataFields(data);
        } else {
          updateCompletedStep('biometricStep', filled?.biometricStep);
        }
        break;
      default:
        if (activeStep === 0) {
          updateCompletedStep('signatureStep', filled?.signatureStep);
          setAgeGenderActivitiesContent(next);
          handleAgeGenderList(data);
        } else {
          updateCompletedStep('ageStep', filled?.ageStep);
        }
        break;
    }
  };

  const getDateFormateAgeGender = (list: any) => {
    return _map(_filter(list?.ageGenderList, { isCheck: 1 }), (item) => ({
      id: item?.id,
      title: item?.title,
      physician_name: item?.physicianName || UNDEFINED,
      physician_signature: item?.physicianSignature || UNDEFINED,
      date: item.date
        ? moment(item.date).format(DATE_FORMATE.MM_DD_YYYY)
        : UNDEFINED,
    }));
  };

  const formatDate = (date: any) =>
    date ? moment(date).format(DATE_FORMATE.MM_DD_YYYY) : '';

  const stringifyIfPresent = (value: any) =>
    value ? JSON.stringify(value) : EMPTY_STRING;

  const getStep0CommonFields = (values: any) => ({
    formId,
    user_code: values?.patientMemberID,
    form_type: values?.providerType?.id,
    first_name: values?.firstName,
    last_name: values?.lastName,
    physician_date: formatDate(values?.physicianDate),
    office_phone: values?.officePhone,
    email: values?.email,
  });

  // Function to set request type wise data
  const requestTypeWiseSet = (values: any, activeStep: number | string) => {
    const baseRequest: any = {
      stepType,
      user_id: userDetails?.user_id,
      getType: 2,
    };

    const { 1: isVerifyCheck1, 2: isVerifyCheck2 } = verifyCheckList;
    const { 1: isShowVerifyCheck1, 2: isShowVerifyCheck2 } =
      showVerifyCheckList;
    const { 1: isEnterStepCheck1, 2: isEnterStepCheck2 } = enterStepCheckList;

    const signatureStep = stringifyIfPresent(
      completedStepDetails?.signatureStep
    );
    const biometricStep = stringifyIfPresent(
      completedStepDetails?.biometricStep
    );
    const ageStep = stringifyIfPresent(completedStepDetails?.ageStep);
    const tobaccoStep = stringifyIfPresent(completedStepDetails?.tobaccoStep);
    const optometristsStep = stringifyIfPresent(
      completedStepDetails?.optometristsStep
    );
    const dentalStep = stringifyIfPresent(completedStepDetails?.dentalStep);

    const baseFormFields = getStep0CommonFields(values);

    let requestData = { ...baseRequest };

    switch (currentFormType) {
      case DATA_MANAGER_FORM_ID.PHYSICIAN_VISIT_FORM:
        switch (activeStep) {
          case 0:
            requestData = {
              ...requestData,
              ...baseFormFields,
              confirm: isShowVerifyCheck1
                ? isVerifyCheck1
                  ? 1
                  : 0
                : UNDEFINED,
              is_signed: isShowVerifyCheck2
                ? isVerifyCheck2
                  ? 1
                  : 0
                : UNDEFINED,
            };
            break;
          case 1:
            requestData = {
              ...requestData,
              signatureStep,
              age_gender_setting: isEnterStepCheck1 ? 1 : UNDEFINED,
              tobacco_setting: isEnterStepCheck2 ? 1 : UNDEFINED,
              height_ft: values?.heightFoot?.id || EMPTY_ARRAY,
              height_in: values?.heightInch?.id || EMPTY_ARRAY,
              weight: values?.weight,
              systolic: values?.systolic,
              diastolic: values?.diastolic,
              blood_glucose: values?.bloodGlucose,
              test_type: values?.testType?.id,
              alc: values?.a1c,
              hdl: values?.hdl,
              ldl: values?.ldl,
              total_cholesterol: values?.totalCholesterol,
              triglycerides: values?.triglycerides,
              waist: values?.waistCircumference,
            };
            break;
          case 2:
            requestData = {
              ...requestData,
              signatureStep,
              biometricStep,
              selected_age_option: JSON.stringify(
                getDateFormateAgeGender(values)
              ),
            };
            break;
          case 3:
            requestData = {
              ...requestData,
              ageStep,
              tobacco_option: values?.physicianVerification,
            };
            break;
          default:
            requestData = {
              ...requestData,
              signatureStep,
              biometricStep,
              ageStep,
              tobaccoStep,
            };
            break;
        }
        break;
      case DATA_MANAGER_FORM_ID.DENTAL_VISIT_FORM:
        if (activeStep === 0) {
          requestData = { ...requestData, ...baseFormFields };
        } else if (activeStep === 1) {
          requestData = {
            ...requestData,
            signatureStep,
            visit_date: formatDate(values.confirmDateOfVisitFirstTime),
            second_visit_date: formatDate(values.confirmDateOfVisitSecondTime),
          };
        } else {
          requestData = { ...requestData, signatureStep, dentalStep };
        }
        break;
      case DATA_MANAGER_FORM_ID.OPTOMETRY_OPHTHALMOLOGY_VISIT_FORM:
        if (activeStep === 0) {
          requestData = { ...requestData, ...baseFormFields };
        } else if (activeStep === 1) {
          requestData = {
            ...requestData,
            signatureStep,
            visit_date: formatDate(values.confirmDateOfVisit),
          };
        } else {
          requestData = { ...requestData, signatureStep, optometristsStep };
        }
        break;
      case DATA_MANAGER_FORM_ID.BIOMETRIC_SCREENING_FORM:
        if (activeStep === 0) {
          requestData = { ...requestData, ...baseFormFields };
        } else if (activeStep === 1) {
          requestData = {
            ...requestData,
            signatureStep,
            age_gender_setting: isEnterStepCheck1 ? 1 : UNDEFINED,
            tobacco_setting: isEnterStepCheck2 ? 1 : UNDEFINED,
            height_ft: values?.heightFoot?.id || EMPTY_ARRAY,
            height_in: values?.heightInch?.id || EMPTY_ARRAY,
            weight: values?.weight,
            systolic: values?.systolic,
            diastolic: values?.diastolic,
            blood_glucose: values?.bloodGlucose,
            test_type: values?.testType?.id,
            alc: values?.a1c,
            hdl: values?.hdl,
            ldl: values?.ldl,
            total_cholesterol: values?.totalCholesterol,
            triglycerides: values?.triglycerides,
            waist: values?.waistCircumference,
          };
        } else {
          requestData = { ...requestData, signatureStep, biometricStep };
        }
        break;
      default:
        if (activeStep === 0) {
          requestData = { ...requestData, ...baseFormFields };
        } else if (activeStep === 1) {
          requestData = {
            ...requestData,
            signatureStep,
            selected_age_option: JSON.stringify(
              getDateFormateAgeGender(values)
            ),
          };
        } else {
          requestData = { ...requestData, signatureStep, ageStep };
        }
        break;
    }
    return requestData;
  };

  // Function to handle step completion
  const completedSteps = () => {
    clearValidation();
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setCompleted([...completed, activeStep]);
    handleTabChange(activeStep + 1);
  };

  const redirectToFormListing = () => {
    router.push(
      organizationId
        ? `/data-management/data-manager-assignments/${organizationId}/users`
        : `/data-manager-dashboard${tableFilter?.users || EMPTY_STRING}`
    );
  };

  // Function to submit first step
  const submitStepByStep = async (
    values: any,
    activeStep: number | string,
    moveNextStep?: boolean
  ) => {
    const requestData = requestTypeWiseSet(values, activeStep);
    setButtonLoading(true);
    try {
      const response: any = await addUpdateQuery(
        '/form/login-form-steps',
        requestData
      );
      if (response?.data?.success) {
        formTypeWiseDataSet(response?.data?.data, activeStep);
        setButtonLoading(false);
        if (moveNextStep) {
          completedSteps();
          return true;
        }
        if (activeStep === 5) {
          dispatch(setUsersListRefetch(true));
          dispatch(setOrgWiseUsersListRefetch(true));
          dispatch(setSubmittedFormsListRefetch(true));
          return setThanksYouModal(!thanksYouModal);
        }
        return true;
      }
      if (response?.data?.redirect === 1) redirectToFormListing();
      setButtonLoading(false);
      serverErrorToast(response);
      return false;
    } catch (error) {
      setButtonLoading(false);
      serverErrorToast(error);
      return false;
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      const isPhysicianVisitForm =
        currentFormType === DATA_MANAGER_FORM_ID.PHYSICIAN_VISIT_FORM;
      const isBiometricScreeningForm =
        currentFormType === DATA_MANAGER_FORM_ID.BIOMETRIC_SCREENING_FORM;
      const { 1: isEnterStepCheck1, 2: isEnterStepCheck2 } = enterStepCheckList;
      const { 1: isPhysicianFormSubStep1, 2: isPhysicianFormSubStep2 } =
        physicianFormSecondSubStep;

      // Reset previous form type & clear step
      if (
        activeStep === 0 &&
        previousFormType &&
        currentFormType !== previousFormType
      ) {
        setPreviousFormType(NULL);
        clearPreviousStep();
      }

      // Handle enter step confirmation modal
      if (
        (isPhysicianVisitForm || isBiometricScreeningForm) &&
        activeStep === 1 &&
        (isEnterStepCheck1 || isEnterStepCheck2) &&
        !isPhysicianFormSubStep1 &&
        !isPhysicianFormSubStep2
      ) {
        return setEnterStepConfirmationModal(!enterStepConfirmationModal);
      }

      // Handle Physician Visit Form Sub Steps
      if (
        isPhysicianVisitForm &&
        activeStep === 1 &&
        !isPhysicianFormSubStep2
      ) {
        if (!isPhysicianFormSubStep1) {
          const success = await submitStepByStep(values, 1);
          if (success) {
            setPhysicianFormSecondSubStep((prev) => ({ ...prev, 1: true }));
            handleTabChange(activeStep, 1);
          }
        }
        if (isPhysicianFormSubStep1) {
          const success = await submitStepByStep(values, 2);
          if (success) {
            setPhysicianFormSecondSubStep({ 1: false, 2: true });
            handleTabChange(activeStep, 2);
          }
        }
        return;
      }

      // Proceed with step 3 submission
      if (isPhysicianFormSubStep2) {
        const success = await submitStepByStep(values, 3, true);
        if (success) {
          setPhysicianFormSecondSubStep((prev) => ({ ...prev, 2: false }));
          handleTabChange(2);
        }
        return;
      }

      // Active step 5 means confirm step
      if (activeStep === 2) return submitStepByStep(values, 5);

      submitStepByStep(values, activeStep, true);
    },
  });

  // State setters object for the custom hook
  const stateSettersValue = {
    activeStep,
    completed,
    userDetails,
    completedStepDetails,
    stepType,
    currentFormType,
    previousFormType,
    secondStepCheckListContent,
    enterStepCheckList,
    ageGenderActivitiesContent,
    dentistVerification,
    tobaccoContent,
    tobaccoList,
    physicianFormShowFields,
    physicianFormRequiredFields,
    physicianFormSecondSubStep,
  };

  // State setters object for the custom hook
  const stateSetters = {
    activeStep: setActiveStep,
    completed: setCompleted,
    userDetails: setUserDetails,
    completedStepDetails: setCompletedStepDetails,
    stepType: setStepType,
    currentFormType: setCurrentFormType,
    previousFormType: setPreviousFormType,
    secondStepCheckListContent: setSecondStepCheckListContent,
    enterStepCheckList: setEnterStepCheckList,
    ageGenderActivitiesContent: setAgeGenderActivitiesContent,
    dentistVerification: setDentistVerification,
    tobaccoContent: setTobaccoContent,
    tobaccoList: setTobaccoList,
    physicianFormShowFields: setPhysicianFormShowFields,
    physicianFormRequiredFields: setPhysicianFormRequiredFields,
    physicianFormSecondSubStep: setPhysicianFormSecondSubStep,
  };

  // Use custom hook
  useFormSession(formik, stateSettersValue, stateSetters);

  const formPanel = () => {
    if (currentFormType === DATA_MANAGER_FORM_ID.DENTAL_VISIT_FORM)
      return (
        <Dental
          formik={formik}
          setStepType={setStepType}
          dentistVerification={dentistVerification}
        />
      );
    if (
      currentFormType ===
      DATA_MANAGER_FORM_ID.OPTOMETRY_OPHTHALMOLOGY_VISIT_FORM
    )
      return <Optometrist formik={formik} setStepType={setStepType} />;
    if (
      currentFormType ===
      DATA_MANAGER_FORM_ID.AGE_GENDER_PREVENTIVE_SCREENING_FORM
    )
      return (
        <AgeGender
          formik={formik}
          setStepType={setStepType}
          ageGenderActivitiesContent={ageGenderActivitiesContent}
        />
      );
    return (
      <EnterStep
        formik={formik}
        setStepType={setStepType}
        secondStepCheckListContent={secondStepCheckListContent}
        enterStepCheckList={enterStepCheckList}
        setEnterStepCheckList={setEnterStepCheckList}
        physicianFormShowFields={physicianFormShowFields}
        physicianFormRequiredFields={physicianFormRequiredFields}
      />
    );
  };

  const StepPanel: any = (() => {
    const { 1: isPhysicianFormSubStep1, 2: isPhysicianFormSubStep2 } =
      physicianFormSecondSubStep;
    if (isPhysicianFormSubStep1)
      return (
        <AgeGender
          formik={formik}
          setStepType={setStepType}
          ageGenderActivitiesContent={ageGenderActivitiesContent}
        />
      );
    if (isPhysicianFormSubStep2)
      return (
        <PhysicianVerification
          formik={formik}
          setStepType={setStepType}
          tobaccoContent={tobaccoContent}
          tobaccoList={tobaccoList}
        />
      );
    switch (activeStep) {
      case 1:
        return formPanel();
      case 2:
        return (
          <DoneStep
            formik={formik}
            physicianFormShowFields={physicianFormShowFields}
            setStepType={setStepType}
            currentFormType={currentFormType}
            tobaccoList={tobaccoList}
          />
        );
      default:
        return (
          <IdStep
            formik={formik}
            setStepType={setStepType}
            setCurrentFormType={setCurrentFormType}
            showVerifyCheckList={showVerifyCheckList}
            verifyCheckList={verifyCheckList}
            setVerifyCheckList={setVerifyCheckList}
            showDates={showDates}
          />
        );
    }
  })();

  const previousButtonOnClick = () => {
    const { 1: isPhysicianFormSubStep1, 2: isPhysicianFormSubStep2 } =
      physicianFormSecondSubStep;
    if (activeStep === 1) setPreviousFormType(currentFormType);
    if (
      currentFormType === DATA_MANAGER_FORM_ID.PHYSICIAN_VISIT_FORM &&
      activeStep === 1 &&
      (isPhysicianFormSubStep1 || isPhysicianFormSubStep2)
    ) {
      if (isPhysicianFormSubStep2) {
        setPhysicianFormSecondSubStep({
          1: true,
          2: false,
        });
        handleTabChange(activeStep, 1);
      } else {
        setPhysicianFormSecondSubStep((prev) => ({
          ...prev,
          1: false,
        }));
        handleTabChange(1);
      }
      return;
    }
    if (
      currentFormType === DATA_MANAGER_FORM_ID.PHYSICIAN_VISIT_FORM &&
      activeStep === 2
    ) {
      setPhysicianFormSecondSubStep((prev) => ({ ...prev, 2: true }));
      setActiveStep(activeStep - 1);
      return handleTabChange(activeStep - 1, 2);
    }
    setActiveStep(activeStep - 1);
    handleTabChange(activeStep - 1);
  };

  const getCurrentFormName = () => {
    return (
      _find(formCustomizationTypeList, { id: currentFormType })?.title || 'Form'
    );
  };

  const formTextMap = {
    [DATA_MANAGER_FORM_ID.DENTAL_VISIT_FORM]: 'dentists',
    [DATA_MANAGER_FORM_ID.OPTOMETRY_OPHTHALMOLOGY_VISIT_FORM]: 'optometrists',
  };

  const submittedFormText = () => formTextMap[currentFormType] || 'biometrics';

  if (loading) return <LoadingScreen />;

  return (
    <BoxStyled>
      <Meta title='Form' description='' />
      <ThanksYouModal
        openModal={thanksYouModal}
        toggle={() => setThanksYouModal(!thanksYouModal)}
        confirm={() => {
          setThanksYouModal(!thanksYouModal);
          successToast(
            `You have successfully entered ${submittedFormText()} data.`
          );
          router.push(
            `/data-management/submitted-forms/${userDetails?.user_id}`
          );
        }}
      />
      {currentFormType === DATA_MANAGER_FORM_ID.TOBACCO_AFFIDAVIT_FORM ? (
        <Tobacco formId={formId} userDetails={userDetails} />
      ) : (
        <Box>
          <EnterStepConfirmationModal
            openModal={enterStepConfirmationModal}
            toggle={() =>
              setEnterStepConfirmationModal(!enterStepConfirmationModal)
            }
            continues={async () => {
              setEnterStepConfirmationModal(!enterStepConfirmationModal);
              const success = await submitStepByStep(formik.values, activeStep);
              if (success) {
                if (
                  currentFormType === DATA_MANAGER_FORM_ID.PHYSICIAN_VISIT_FORM
                ) {
                  setPhysicianFormSecondSubStep((prev) => ({
                    ...prev,
                    1: !prev[1],
                  }));
                  handleTabChange(activeStep, 1);
                } else {
                  completedSteps();
                }
              }
            }}
            content={setModalContent()}
          />
          <Stepper nonLinear activeStep={activeStep}>
            {_map(DATA_MANAGER_FORM_SUBMITTED_STEP, (label, index) => (
              <Step key={label} completed={_includes(completed, index)}>
                <StepButton color='inherit'>{label}</StepButton>
              </Step>
            ))}
          </Stepper>
          <Form onSubmit={formik.handleSubmit} noValidate>
            <FocusError formik={formik} />
            <Grid container alignItems='center' spacing={2} marginTop={3.8}>
              <Grid
                size={{
                  xs: 12,
                  sm: 12,
                  md: 4,
                  lg: 4,
                }}
              >
                <Typography variant='h2'>{getCurrentFormName()}</Typography>
              </Grid>
              <Grid
                size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
                gap={1.3}
                sx={StatusSectionStyled}
              >
                {activeStep > 0 && (
                  <Box>
                    <Button
                      variant={BUTTON_VARIANT_TYPE.CONTAINED}
                      text='Previous'
                      backgroundColor='var(--color-button-background-primary-opacity)'
                      borderColor='var(--color-button-background-primary-opacity)'
                      textColor='var(--color-icon-file-check)'
                      onClick={previousButtonOnClick}
                      width={100}
                    />
                  </Box>
                )}
                <Box>
                  <Button
                    type={BUTTON_TYPE.SUBMIT}
                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                    text={activeStep === 2 ? 'Submit' : 'Continue'}
                    backgroundColor='var(--color-button-background-alt)'
                    borderColor='var(--color-button-background-alt)'
                    loading={buttonLoading}
                    width={100}
                  />
                </Box>
                <Box>
                  <Button
                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                    text='Cancel'
                    backgroundColor='var(--color-button-background-secondary)'
                    textColor='var(--color-button-text-secondary)'
                    borderColor='var(--color-button-background-secondary)'
                    onClick={redirectToFormListing}
                    width={100}
                  />
                </Box>
              </Grid>
            </Grid>
            <Box maxWidth={{ lg: '90%', xl: '80%' }} marginTop={3.8}>
              {StepPanel}
            </Box>
          </Form>
        </Box>
      )}
    </BoxStyled>
  );
};

export default withRole(
  EnterData,
  modulesAccess?.globalDataManagerAndDataManager?.dataManagerDashboard
    ?.enterForm
);
