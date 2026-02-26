'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect, useRef } from 'react';
import { useFormik } from 'formik';
import { useRouter, useSearchParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import moment from 'moment';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _includes from 'lodash/includes';
import _filter from 'lodash/filter';
import _debounce from 'lodash/debounce';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import IdStep from '@/components/Forms/idStep';
import EnterStep from '@/components/Forms/enterStep';
import AgeGender from '@/components/Forms/ageGender';
import PhysicianVerification from '@/components/Forms/physicianVerification';
import DoneStep from '@/components/Forms/doneStep';
import EnterStepConfirmationModal from '@/components/Forms/enterStepConfirmationModal';
import useFormSession from '@/components/Forms/useFormSession';
import { Form, StatusSectionStyled } from '@/styles/common';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_VARIANT_TYPE,
  DATE_FORMATE,
  BUTTON_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import {
  DATA_MANAGER_FORM_STEP_TYPE,
  DATA_MANAGER_FORM_ID,
  TEST_TYPE,
} from '@common/constants/form';
import Meta from '@/utils/meta';
import { biometricAllPatientsForm } from '@/utils/breadcrumbList';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// Redux
import { useDispatch } from '@/redux/store';
import {
  setBiometricsListRefetch,
  setUserBiometricsListRefetch,
} from '@/redux/slices/physicianSlice';

// Hook
import useAuth from '@/contexts/useAuth';

// API
import { useApiQueries } from '@/api';

const AddBiometricsForm = () => {
  const { user } = useAuth();
  const { getOneQuery, addUpdateQuery } = useApiQueries();
  const dispatch = useDispatch();

  useBreadcrumb('Biometrics', biometricAllPatientsForm);

  const router = useRouter();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  // Browser Back Button Logic
  const step: any = searchParams.get('step');
  const subStep: any = searchParams.get('subStep');
  const currentStep = step === NULL ? 0 : parseInt(step);
  const currentSubStep = subStep === NULL ? 0 : parseInt(subStep);

  const [buttonLoading, setButtonLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [completed, setCompleted] = useState<any>(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    patientMemberID: EMPTY_STRING,
    firstName: EMPTY_STRING,
    lastName: EMPTY_STRING,
    officePhone: EMPTY_STRING,
    email: EMPTY_STRING,
    signature: EMPTY_STRING,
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
    ageGenderList: EMPTY_ARRAY,
    physicianVerification: NULL,
  });

  // Form Related Details
  const [completedStepDetails, setCompletedStepDetails] = useState<any>(NULL);
  const [stepType, setStepType] = useState<any>(DATA_MANAGER_FORM_STEP_TYPE[0]);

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
  const [userCodeVerify, setUserCodeVerify] = useState(false);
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

  useEffect(() => {
    if (user) {
      formik.setFieldValue('firstName', user?.first_name);
      formik.setFieldValue('lastName', user?.last_name);
      formik.setFieldValue('officePhone', user?.wphone);
      formik.setFieldValue('email', user?.email);
    }
  }, []);

  // Browser Back Button Logic
  const handleTabChange = (step: number, subStep?: number) => {
    const query: Record<string, string> = {};
    if (step > 0) query.step = String(step);
    if (subStep !== undefined) query.subStep = String(subStep);
    const queryString = new URLSearchParams(query).toString();
    const url = `/biometrics/add-biometrics${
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

  const isFieldRequired = (fieldId: number) =>
    activeStep === 1 &&
    _includes(physicianFormShowFields, fieldId) &&
    physicianFormRequiredFields;

  const validationSchema = Yup.object().shape({
    patientMemberID: Yup.string().test(
      'patient-member-ID',
      'Please enter valid Patient Member ID / User ID.',
      () => {
        return userCodeVerify;
      }
    ),
    heightFoot: Yup.object().when('$condition', (condition, schema) =>
      isFieldRequired(1)
        ? schema.required('Foot is required.')
        : schema.notRequired()
    ),
    heightInch: Yup.object().when('$condition', (condition, schema) =>
      isFieldRequired(1)
        ? schema.required('Inch is required.')
        : schema.notRequired()
    ),
    weight: Yup.number()
      .min(1, 'Weight range is between 1 to 300.')
      .max(300, 'Weight range is between 1 to 300.')
      .when('$condition', (condition, schema) =>
        isFieldRequired(2)
          ? schema.required('Weight is required.')
          : schema.notRequired()
      ),
    systolic: Yup.number()
      .min(10, 'Systolic range is between 10 to 300.')
      .max(300, 'Systolic range between 10 and 300.')
      .when('$condition', (condition, schema) =>
        isFieldRequired(3)
          ? schema.required('Systolic is required.')
          : schema.notRequired()
      ),
    diastolic: Yup.number()
      .min(10, 'Diastolic range is between 10 to 300.')
      .max(300, 'Diastolic range between 10 and 300.')
      .when('$condition', (condition, schema) =>
        isFieldRequired(3)
          ? schema.required('Diastolic is required.')
          : schema.notRequired()
      ),
    bloodGlucose: Yup.number()
      .min(10, 'Blood glucose range is between 10 to 2500.')
      .max(2500, 'Blood glucose range between 10 and 2500.')
      .when('$condition', (condition, schema) =>
        isFieldRequired(6)
          ? schema.required('Blood glucose is required.')
          : schema.notRequired()
      ),
    a1c: Yup.number()
      .min(1, 'A1c range is between 1 to 15.')
      .max(15, 'A1c range between 1 and 15.')
      .when('$condition', (condition, schema) =>
        isFieldRequired(6)
          ? schema.required('A1c is required.')
          : schema.notRequired()
      ),
    hdl: Yup.number()
      .min(10, 'HDL range is between 10 to 500.')
      .max(500, 'A1c range between 10 and 500.')
      .when('$condition', (condition, schema) =>
        isFieldRequired(5)
          ? schema.required('HDL is required.')
          : schema.notRequired()
      ),
    ldl: Yup.number()
      .min(10, 'LDL range is between 10 to 500.')
      .max(500, 'LDL range between 10 and 500.')
      .when('$condition', (condition, schema) =>
        isFieldRequired(7)
          ? schema.required('LDL is required.')
          : schema.notRequired()
      ),
    totalCholesterol: Yup.number()
      .min(10, 'Total cholesterol range is between 10 to 1000.')
      .max(1000, 'Total cholesterol range between 10 and 1000.')
      .when('$condition', (condition, schema) =>
        isFieldRequired(4)
          ? schema.required('Total cholesterol is required.')
          : schema.notRequired()
      ),
    triglycerides: Yup.number()
      .min(10, 'Triglycerides range is between 10 to 1000.')
      .max(1000, 'Triglycerides range between 10 and 1000.')
      .when('$condition', (condition, schema) =>
        isFieldRequired(8)
          ? schema.required('Triglycerides is required.')
          : schema.notRequired()
      ),
    waistCircumference: Yup.number()
      .min(0, 'Waist circumference range is between 0 to 999.')
      .max(999, 'Waist circumference range between 0 and 999.')
      .when('$condition', (condition, schema) =>
        isFieldRequired(10)
          ? schema.required('Waist circumference is required.')
          : schema.notRequired()
      ),
  });

  // Function to set form type wise data
  const setStepDetails = (data: any, activeStep: number | string) => {
    const filledData = data?.filledData;
    const nextSteps = data?.nextStepsDatas;
    const updatedDetails = { ...completedStepDetails };
    switch (activeStep) {
      case 0:
        updatedDetails.signatureStep = filledData?.signatureStep;
        setSecondStepCheckListContent(nextSteps);
        setPhysicianFormShowFields(
          _map(nextSteps?.bio_data_field, (item) => Number(item.id))
        );
        setPhysicianFormRequiredFields(nextSteps?.fieldRequired === 0);
        break;
      case 1:
        updatedDetails.biometricStep = filledData?.biometricStep;
        setAgeGenderActivitiesContent(nextSteps);
        const ageGenderList = formik?.values?.ageGenderList || [];
        const checkedIds = _map(_filter(ageGenderList, { isCheck: 1 }), 'id');
        if (_isEmpty(ageGenderList)) {
          const updatedList = _map(nextSteps?.ageActivitys, (item: any) => ({
            ...item,
            date: NULL,
            physicianName: EMPTY_STRING,
            physicianSignature: EMPTY_STRING,
            isCheck: _includes(checkedIds, item?.id) ? 1 : 0,
          }));
          formik.setFieldValue('ageGenderList', updatedList);
        }
        break;
      case 2:
        updatedDetails.ageStep = filledData?.ageStep;
        setTobaccoContent(nextSteps);
        setTobaccoList(nextSteps?.tobaccoOption);
        break;
      case 3:
        updatedDetails.tobaccoStep = filledData?.tobaccoStep;
        break;
      default:
        break;
    }

    setCompletedStepDetails(updatedDetails);
  };

  const getDateFormateAgeGender = (list: any) => {
    return _map(_filter(list?.ageGenderList, { isCheck: 1 }), (item) => ({
      id: item?.id,
      title: item?.title,
      physician_name: item?.physicianName || UNDEFINED,
      physician_signature: item?.physicianSignature || UNDEFINED,
      date: item?.date
        ? moment(item?.date).format(DATE_FORMATE.MM_DD_YYYY)
        : UNDEFINED,
    }));
  };

  // Function to set request type wise data
  const requestBody = (values: any, activeStep: number | string) => {
    const signatureData = completedStepDetails?.signatureStep
      ? JSON.parse(completedStepDetails.signatureStep)
      : undefined;

    const baseData = {
      stepType,
      user_id: signatureData?.user_id,
      getType: 2,
      fillType: 5,
    };

    const jsonStep = (stepKey: keyof typeof completedStepDetails) =>
      completedStepDetails?.[stepKey]
        ? JSON.stringify(completedStepDetails[stepKey])
        : EMPTY_STRING;

    const { 1: isVerifyCheck1, 2: isVerifyCheck2 } = verifyCheckList;
    const { 1: isShowVerifyCheck1, 2: isShowVerifyCheck2 } =
      showVerifyCheckList;

    switch (activeStep) {
      case 0:
        return {
          ...baseData,
          user_code: values?.patientMemberID,
          signature: values?.signature,
          confirm: isShowVerifyCheck1 ? (isVerifyCheck1 ? 1 : 0) : undefined,
          is_signed: isShowVerifyCheck2 ? (isVerifyCheck2 ? 1 : 0) : undefined,
        };
      case 1: {
        const { 1: isEnterStepCheck1, 2: isEnterStepCheck2 } =
          enterStepCheckList;
        return {
          ...baseData,
          signatureStep: jsonStep('signatureStep'),
          age_gender_setting: isEnterStepCheck1 ? 1 : undefined,
          tobacco_setting: isEnterStepCheck2 ? 1 : undefined,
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
      }
      case 2:
        return {
          ...baseData,
          signatureStep: jsonStep('signatureStep'),
          biometricStep: jsonStep('biometricStep'),
          selected_age_option: JSON.stringify(getDateFormateAgeGender(values)),
        };
      case 3:
        return {
          ...baseData,
          ageStep: jsonStep('ageStep'),
          tobacco_option: values?.physicianVerification,
        };
      default:
        return {
          ...baseData,
          signatureStep: jsonStep('signatureStep'),
          biometricStep: jsonStep('biometricStep'),
          ageStep: jsonStep('ageStep'),
          tobaccoStep: jsonStep('tobaccoStep'),
        };
    }
  };

  // Function to handle step completion
  const completedSteps = () => {
    clearValidation();
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setCompleted([...completed, activeStep]);
    handleTabChange(activeStep + 1);
  };

  const redirectToBiometrics = () => {
    router.push('/biometrics/all-patients');
  };

  // Function to submit first step
  const submitStepByStep = async (
    values: any,
    activeStep: number | string,
    moveNextStep?: boolean
  ) => {
    if (!userCodeVerify) return;
    const requestData = requestBody(values, activeStep);
    setButtonLoading(true);
    try {
      const response: any = await addUpdateQuery(
        '/form/login-form-steps',
        requestData
      );
      if (response?.data?.success) {
        setStepDetails(response?.data?.data, activeStep);
        setButtonLoading(false);
        if (moveNextStep) {
          completedSteps();
          return true;
        }
        if (activeStep === 5) {
          successToast('Biometrics form data has been saved successfully.');
          dispatch(setBiometricsListRefetch(true));
          dispatch(setUserBiometricsListRefetch(true));
          return redirectToBiometrics();
        }
        return true;
      }
      if (response?.data?.redirect === 1) redirectToBiometrics();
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
      const { 1: isEnterStepCheck1, 2: isEnterStepCheck2 } = enterStepCheckList;
      const { 1: isPhysicianFormSubStep1, 2: isPhysicianFormSubStep2 } =
        physicianFormSecondSubStep;

      // Handle enter step confirmation modal
      if (
        activeStep === 1 &&
        (isEnterStepCheck1 || isEnterStepCheck2) &&
        !isPhysicianFormSubStep1 &&
        !isPhysicianFormSubStep2
      ) {
        return setEnterStepConfirmationModal(!enterStepConfirmationModal);
      }

      // Handle Physician Visit Form Sub Steps
      if (activeStep === 1 && !isPhysicianFormSubStep2) {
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
    completedStepDetails,
    stepType,
    secondStepCheckListContent,
    enterStepCheckList,
    ageGenderActivitiesContent,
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
    completedStepDetails: setCompletedStepDetails,
    stepType: setStepType,
    secondStepCheckListContent: setSecondStepCheckListContent,
    enterStepCheckList: setEnterStepCheckList,
    ageGenderActivitiesContent: setAgeGenderActivitiesContent,
    tobaccoContent: setTobaccoContent,
    tobaccoList: setTobaccoList,
    physicianFormShowFields: setPhysicianFormShowFields,
    physicianFormRequiredFields: setPhysicianFormRequiredFields,
    physicianFormSecondSubStep: setPhysicianFormSecondSubStep,
  };

  const delayedQuery = useRef(
    _debounce((code: string) => validUserCodes(code), 1000)
  ).current;

  const clearAllStateRelatedToUserCode = () => {
    setUserCodeVerify(false);
    formik.setFieldTouched('patientMemberID', true);
    setShowVerifyCheckList({
      1: false,
      2: false,
    });
    setVerifyCheckList({
      1: false,
      2: false,
    });
    setShowDates({
      startDate: EMPTY_STRING,
      endDate: EMPTY_STRING,
    });
  };

  const validUserCodes = async (userCode: string) => {
    if (!userCode) return clearAllStateRelatedToUserCode();
    try {
      const response: any = await getOneQuery('/form/login-validUserCode', {
        user_code: userCode,
        form_type: 1,
      });
      if (response?.data?.data) {
        setUserCodeVerify(true);
        formik.setFieldTouched('patientMemberID', false);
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
      clearAllStateRelatedToUserCode();
    } catch (error) {
      return clearAllStateRelatedToUserCode();
    }
  };

  // Use custom hook
  useFormSession(formik, stateSettersValue, stateSetters, true, validUserCodes);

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
      case 2:
        return (
          <DoneStep
            formik={formik}
            setStepType={setStepType}
            tobaccoList={tobaccoList}
            currentFormType={DATA_MANAGER_FORM_ID.PHYSICIAN_VISIT_FORM}
            physicianUser
          />
        );
      default:
        return (
          <IdStep
            formik={formik}
            setStepType={setStepType}
            showVerifyCheckList={showVerifyCheckList}
            verifyCheckList={verifyCheckList}
            setVerifyCheckList={setVerifyCheckList}
            showDates={showDates}
            userCodeVerify={userCodeVerify}
            setUserCodeVerify={setUserCodeVerify}
            delayedQuery={delayedQuery}
            validUserCodes={validUserCodes}
            physicianUser
          />
        );
    }
  })();

  const previousButtonOnClick = () => {
    const { 1: isPhysicianFormSubStep1, 2: isPhysicianFormSubStep2 } =
      physicianFormSecondSubStep;
    if (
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
        // Browser Back Button Logic Line
        handleTabChange(1);
      }
      return;
    }
    if (activeStep === 2) {
      setPhysicianFormSecondSubStep((prev) => ({ ...prev, 2: true }));
      setActiveStep(activeStep - 1);
      return handleTabChange(activeStep - 1, 2);
    }
    setActiveStep(activeStep - 1);
    handleTabChange(activeStep - 1);
  };

  return (
    <Box>
      <Meta title={`Add Patient's Biometrics`} description='' />
      <EnterStepConfirmationModal
        openModal={enterStepConfirmationModal}
        toggle={() =>
          setEnterStepConfirmationModal(!enterStepConfirmationModal)
        }
        continues={async () => {
          setEnterStepConfirmationModal(!enterStepConfirmationModal);
          const success = await submitStepByStep(formik.values, activeStep);
          if (success) {
            setPhysicianFormSecondSubStep((prev) => ({
              ...prev,
              1: !prev[1],
            }));
            handleTabChange(activeStep, 1);
          }
        }}
        content={setModalContent()}
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2}>
          <Grid
            size={{
              xs: 12,
              sm: 12,
              md: 4,
              lg: 4,
            }}
          >
            <Typography variant='h2'>Add Patient&apos;s Biometrics</Typography>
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
                onClick={redirectToBiometrics}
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
  );
};

export default withRole(
  AddBiometricsForm,
  modulesAccess?.physician?.biometrics?.addBiometrics,
  [1]
);
