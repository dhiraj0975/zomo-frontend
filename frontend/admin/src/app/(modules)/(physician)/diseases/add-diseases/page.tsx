'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import moment from 'moment';
import _map from 'lodash/map';
import _includes from 'lodash/includes';
import _filter from 'lodash/filter';
import _reduce from 'lodash/reduce';

// Common Components
import Button from '@/components/Button';
import IdStep from './idStep';
import Exercise from './exercise';
import DoneStep from './doneStep';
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
import Meta from '@/utils/meta';
import { diseasesAllPatientsForm } from '@/utils/breadcrumbList';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// Redux
import { useDispatch } from '@/redux/store';
import { setDiseasesListRefetch } from '@/redux/slices/physicianSlice';

// Hook
import useAuth from '@/contexts/useAuth';

// API
import { useApiQueries } from '@/api';

const AddDiseases = () => {
  const { user } = useAuth();
  const { getOneQuery } = useApiQueries();
  const dispatch = useDispatch();

  useBreadcrumb('Diseases', diseasesAllPatientsForm);

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [buttonLoading, setButtonLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [completed, setCompleted] = useState<any>(EMPTY_ARRAY);
  const [firstStep, setFirstStep] = useState<any>(NULL);
  const [diseaseFormsTitle, setDiseaseFormsTitle] = useState<any>(NULL);
  const [initialValues] = useState<any>({
    patientMemberID: EMPTY_STRING,
    formID: EMPTY_STRING,
    firstName: EMPTY_STRING,
    lastName: EMPTY_STRING,
    officePhone: EMPTY_STRING,
    email: EMPTY_STRING,
    signature: EMPTY_STRING,
    exercise: EMPTY_ARRAY,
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

  const validationSchema = Yup.object().shape({
    patientMemberID: Yup.string().required('Patient member id is required.'),
    formID: Yup.string().required('Form id is required.'),
    exercise: Yup.array().when('$condition', (condition, schema) =>
      activeStep === 1
        ? Yup.array().of(
            Yup.object().shape({
              completionVerificationDate: Yup.date().required(
                'Completion verification date is required.'
              ),
            })
          )
        : schema.notRequired()
    ),
  });

  // Function to handle step completion
  const completedSteps = () => {
    clearValidation();
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setCompleted([...completed, activeStep]);
  };

  const getSecondStepData = async (data: any) => {
    try {
      const response: any = await getOneQuery(
        '/form/physician-diseases-steps',
        {
          first_step: data ? JSON.stringify(data) : UNDEFINED,
          getType: 2,
        }
      );
      if (response?.data?.success) {
        setDiseaseFormsTitle(response?.data?.data?.forms?.title);
        return formik.setFieldValue(
          'exercise',
          _map(response?.data?.data?.std_desc, (item: any) => ({
            id: item?.id,
            title: item?.title,
            completionVerificationDate: NULL,
            notRecommended: false,
          }))
        );
      }
    } catch (error) {
      serverErrorToast(error);
    }
  };

  // Function to submit first step
  const submitStepByStep = async (values: any) => {
    setButtonLoading(true);
    switch (activeStep) {
      case 0:
        try {
          const response: any = await getOneQuery('/form/login-validUserCode', {
            user_code: values?.patientMemberID,
            form_id: values?.formID,
            type: 1,
          });
          if (response?.data?.data) {
            setFirstStep(response?.data?.data);
            getSecondStepData(response?.data?.data);
            setButtonLoading(false);
            return completedSteps();
          }
          setButtonLoading(false);
          serverErrorToast(response);
        } catch (error) {
          setButtonLoading(false);
          return serverErrorToast(error);
        }
        return;
      case 1:
        setButtonLoading(false);
        return completedSteps();
      default:
        const { standardDates, notRecommended } = _reduce(
          values?.exercise,
          (exe: any, item: any) => {
            if (item?.id) {
              exe.standardDates[item.id] = moment(
                item.completionVerificationDate
              ).format(DATE_FORMATE.YYYY_MM_DD);
              if (item.notRecommended) {
                exe.notRecommended[item.id] = item.id;
              }
            }
            return exe;
          },
          { standardDates: {}, notRecommended: {} }
        );
        try {
          const response: any = await getOneQuery(
            '/form/physician-diseases-steps',
            {
              first_step: firstStep ? JSON.stringify(firstStep) : UNDEFINED,
              standard_dates: JSON.stringify(standardDates),
              not_recommended: JSON.stringify(notRecommended),
              getType: 1,
            }
          );
          if (response?.data?.success) {
            successToast('Diseases form has been saved successfully.');
            dispatch(setDiseasesListRefetch(true));
            return router.push('/diseases/all-patients');
          }
        } catch (error) {
          serverErrorToast(error);
        }
        return;
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      submitStepByStep(values);
    },
  });

  const StepPanel: any = (() => {
    switch (activeStep) {
      case 1:
        return <Exercise formik={formik} />;
      case 2:
        return (
          <DoneStep formik={formik} diseaseFormsTitle={diseaseFormsTitle} />
        );
      default:
        return <IdStep formik={formik} />;
    }
  })();

  const previousButtonOnClick = () => {
    setActiveStep(activeStep - 1);
  };

  return (
    <Box>
      <Meta title={`Add Patient's Diseases`} description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container alignItems='center' spacing={2}>
          <Grid
            size={{
              xs: 12,
              sm: 12,
              md: 4,
              lg: 4,
            }}
          >
            <Typography variant='h2'>Add Patient&apos;s Diseases</Typography>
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
                text={activeStep === 2 ? 'Confirm' : 'Continue'}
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
                onClick={() => router.push('/diseases/all-patients')}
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
  AddDiseases,
  modulesAccess?.physician?.diseases?.addDiseases
);
