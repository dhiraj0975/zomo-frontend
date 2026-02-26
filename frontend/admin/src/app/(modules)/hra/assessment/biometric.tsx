// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import styled from '@emotion/styled';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import moment from 'moment';
import _map from 'lodash/map';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import Button from '@/components/Button';
import { Form } from '@/styles/common';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  NO_CHANGES_FOUND,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { HEIGHT_FOOT, HEIGHT_INCH, TEST_TYPE } from '@common/constants/form';
import {
  getUpdatedFields,
  weightValidation,
  systolicValidation,
  diastolicValidation,
  bloodGlucoseValidation,
  a1cValidation,
  totalCholesterolValidation,
  hdlValidation,
  ldlValidation,
  triglyceridesValidation,
  bodyFatValidation,
  hipValidation,
  waistCircumferenceValidation,
  armCircumferenceValidation,
  legCircumferenceValidation,
  calveCircumferenceValidation,
} from '@common/helpers/defaults';
import { setDateFormat } from '@common/helpers/date';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// Icons
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

// API
import { useApiQueries } from '@/api';

const AccordionStyled = styled(Accordion)`
  &&.MuiPaper-root.MuiAccordion-root:nth-of-type(odd) {
    background-color: var(--color-transparent);
  }

  &&.MuiPaper-root.MuiAccordion-root.Mui-expanded {
    margin: 0;
  }

  &&.MuiPaper-root.MuiAccordion-root {
    margin-bottom: 0;
    box-shadow: none;
    border-radius: 0;

    &::before {
      background-color: var(--color-transparent);
    }

    .MuiButtonBase-root.MuiAccordionSummary-root {
      font-family: unset;
    }

    .MuiButtonBase-root.MuiAccordionSummary-root {
      padding: 20px 32px;
      padding-right: 20px;
    }

    .MuiAccordionDetails-root {
      padding: 0 32px;
      padding-bottom: 24px;
    }

    .MuiAccordionSummary-content {
      margin: 0;
    }
  }
`;

const addBiometricList = [
  { id: 1, title: 'Weight & Height' },
  { id: 2, title: 'Blood Pressure' },
  { id: 3, title: 'Blood Glucose' },
  { id: 4, title: 'Cholesterol' },
  { id: 5, title: 'Body Fat' },
  { id: 6, title: 'Measurements' },
];

const Biometric = ({ userId, type, selectedDate }: any) => {
  const { getOneQuery, addUpdateQuery } = useApiQueries();

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [userDetails, setUserDetails] = useState<any>(NULL);
  const [activeBlock, setActiveBlock] = useState(0);
  const [clickedButton, setClickedButton] = useState(0);
  const [expanded, setExpanded] = useState<string | boolean | number>(1);
  const [initialValues, setInitialValues] = useState<any>({
    weight: EMPTY_STRING,
    heightFoot: HEIGHT_FOOT[5],
    heightInch: HEIGHT_INCH[0],
    systolic: EMPTY_STRING,
    diastolic: EMPTY_STRING,
    bloodGlucose: EMPTY_STRING,
    testType: TEST_TYPE[0],
    a1c: EMPTY_STRING,
    totalCholesterol: EMPTY_STRING,
    hdl: EMPTY_STRING,
    ldl: EMPTY_STRING,
    triglycerides: EMPTY_STRING,
    bodyFat: EMPTY_STRING,
    hip: EMPTY_STRING,
    waistCircumference: EMPTY_STRING,
    armCircumference: EMPTY_STRING,
    legCircumference: EMPTY_STRING,
    calveCircumference: EMPTY_STRING,
  });

  const setDefaultValue = async (selectedDate: any) => {
    try {
      const response: any = await getOneQuery(
        '/health-assessment/hra-biometrics/get-one',
        {
          user_id: userId,
          date: selectedDate,
        }
      );
      if (response?.data?.success) {
        const newInitialValues = {
          weight: response?.data?.data?.weight,
          heightFoot:
            _find(HEIGHT_FOOT, { id: response?.data?.data?.height_ft }) ||
            HEIGHT_FOOT[5],
          heightInch:
            _find(HEIGHT_INCH, { id: response?.data?.data?.height_in }) ||
            HEIGHT_INCH[0],
          systolic: response?.data?.data?.bp_systolic,
          diastolic: response?.data?.data?.bp_diastolic,
          bloodGlucose: response?.data?.data?.blood_glucose,
          testType:
            _find(HEIGHT_INCH, { id: response?.data?.data?.test_type }) ||
            TEST_TYPE[0],
          a1c: response?.data?.data?.alc,
          totalCholesterol: response?.data?.data?.total_cholesterol,
          hdl: response?.data?.data?.hdl,
          ldl: response?.data?.data?.ldl,
          triglycerides: response?.data?.data?.triglycerides,
          bodyFat: response?.data?.data?.body_fat,
          hip: response?.data?.data?.hip,
          waistCircumference: response?.data?.data?.waist,
          armCircumference: response?.data?.data?.arm,
          legCircumference: response?.data?.data?.leg,
          calveCircumference: response?.data?.data?.calve,
        };
        setInitialValues(newInitialValues);
        setUserDetails(response?.data?.data?.user);
        return;
      }
      serverErrorToast(response);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    setDefaultValue(setDateFormat(moment()));
  }, []);

  useEffect(() => {
    if (selectedDate) {
      setDefaultValue(selectedDate?.title);
    }
  }, [selectedDate]);

  const validationSchema = Yup.object().shape({
    weight: activeBlock === 1 ? weightValidation : Yup.number().notRequired(),
    systolic:
      activeBlock === 2 ? systolicValidation : Yup.number().notRequired(),
    diastolic:
      activeBlock === 2 ? diastolicValidation : Yup.number().notRequired(),
    bloodGlucose:
      activeBlock === 3 ? bloodGlucoseValidation : Yup.number().notRequired(),
    a1c: activeBlock === 3 ? a1cValidation : Yup.number().notRequired(),
    totalCholesterol:
      activeBlock === 4
        ? totalCholesterolValidation
        : Yup.number().notRequired(),
    hdl: activeBlock === 4 ? hdlValidation : Yup.number().notRequired(),
    ldl: activeBlock === 4 ? ldlValidation : Yup.number().notRequired(),
    triglycerides:
      activeBlock === 4 ? triglyceridesValidation : Yup.number().notRequired(),
    bodyFat: activeBlock === 5 ? bodyFatValidation : Yup.number().notRequired(),
    hip: activeBlock === 6 ? hipValidation : Yup.number().notRequired(),
    waistCircumference:
      activeBlock === 6
        ? waistCircumferenceValidation
        : Yup.number().notRequired(),
    armCircumference:
      activeBlock === 6
        ? armCircumferenceValidation
        : Yup.number().notRequired(),
    legCircumference:
      activeBlock === 6
        ? legCircumferenceValidation
        : Yup.number().notRequired(),
    calveCircumference:
      activeBlock === 6
        ? calveCircumferenceValidation
        : Yup.number().notRequired(),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      if (_isEmpty(updatedFields)) {
        setClickedButton(0);
        return errorToast(NO_CHANGES_FOUND);
      }
      try {
        const response: any = await addUpdateQuery(
          '/health-assessment/hra-biometrics/update',
          {
            user_id: userId,
            weight: clickedButton === 1 ? updatedFields?.weight : UNDEFINED,
            height_ft:
              clickedButton === 1 ? updatedFields?.heightFoot?.id : UNDEFINED,
            height_in:
              clickedButton === 1 ? updatedFields?.heightInch?.id : UNDEFINED,
            bp_systolic:
              clickedButton === 2 ? updatedFields?.systolic : UNDEFINED,
            bp_diastolic:
              clickedButton === 2 ? updatedFields?.diastolic : UNDEFINED,
            blood_glucose:
              clickedButton === 3 ? updatedFields?.bloodGlucose : UNDEFINED,
            test_type:
              clickedButton === 3 ? updatedFields?.testType?.id : UNDEFINED,
            alc: clickedButton === 3 ? updatedFields?.a1c : UNDEFINED,
            total_cholesterol:
              clickedButton === 4 ? updatedFields?.totalCholesterol : UNDEFINED,
            hdl: clickedButton === 4 ? updatedFields?.hdl : UNDEFINED,
            ldl: clickedButton === 4 ? updatedFields?.ldl : UNDEFINED,
            triglycerides:
              clickedButton === 4 ? updatedFields?.triglycerides : UNDEFINED,
            body_fat: clickedButton === 5 ? updatedFields?.bodyFat : UNDEFINED,
            hip: clickedButton === 6 ? updatedFields?.hip : UNDEFINED,
            waist:
              clickedButton === 6
                ? updatedFields?.waistCircumference
                : UNDEFINED,
            arm:
              clickedButton === 6 ? updatedFields?.armCircumference : UNDEFINED,
            leg:
              clickedButton === 6 ? updatedFields?.legCircumference : UNDEFINED,
            calve:
              clickedButton === 6
                ? updatedFields?.calveCircumference
                : UNDEFINED,
          },
          'put'
        );
        if (response?.data?.success) {
          setClickedButton(0);
          return successToast(response?.data?.message);
        }
        setClickedButton(0);
        serverErrorToast(response);
      } catch (error) {
        setClickedButton(0);
        return serverErrorToast(error);
      }
    },
  });

  useEffect(() => {
    if (formik?.errors && clickedButton !== 0) {
      setClickedButton(0);
    }
  }, [formik?.errors]);

  const handleChange = (panel: string) => (event: any, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  const TabPanel: any = (() => {
    switch (expanded) {
      case 1:
        return (
          <Box>
            <Input
              formik={formik}
              type='number'
              name='weight'
              label='Weight'
              backgroundColor='var(--color-transparent)'
              showEndIcon='(lbs)'
              marginBottom={15}
              required
            />
            <Typography marginBottom={1.25}>Height</Typography>
            <Grid container spacing={1.3}>
              <Grid size={{ xs: 12, sm: 12, md: 6 }}>
                <SelectBox
                  list={HEIGHT_FOOT}
                  formik={formik}
                  name='heightFoot'
                  backgroundColor='var(--color-transparent)'
                  optionKey='title'
                  marginBottom={15}
                  disableClearable
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 12, md: 6 }}>
                <SelectBox
                  list={HEIGHT_INCH}
                  formik={formik}
                  name='heightInch'
                  backgroundColor='var(--color-transparent)'
                  optionKey='title'
                  marginBottom={15}
                  disableClearable
                />
              </Grid>
            </Grid>
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Update'
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              onClick={() => {
                setActiveBlock(1);
                setClickedButton(1);
              }}
              loading={_isEmpty(formik?.errors) && clickedButton === 1}
              width={88}
              skipLoadingCheck
            />
          </Box>
        );
      case 2:
        return (
          <Box>
            <Input
              formik={formik}
              type='number'
              name='systolic'
              label='Systolic'
              backgroundColor='var(--color-transparent)'
              showEndIcon='(mmHg)'
              marginBottom={15}
              required
            />
            <Input
              formik={formik}
              type='number'
              name='diastolic'
              label='Diastolic'
              backgroundColor='var(--color-transparent)'
              showEndIcon='(mmHg)'
              marginBottom={15}
              required
            />
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Update'
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              onClick={() => {
                setActiveBlock(2);
                setClickedButton(2);
              }}
              loading={_isEmpty(formik?.errors) && clickedButton === 2}
              width={88}
              skipLoadingCheck
            />
          </Box>
        );
      case 3:
        return (
          <Box>
            <Input
              formik={formik}
              type='number'
              name='bloodGlucose'
              label='Blood Glucose'
              backgroundColor='var(--color-transparent)'
              showEndIcon='(mmHg)'
              marginBottom={15}
              required
            />
            <SelectBox
              list={TEST_TYPE}
              formik={formik}
              name='testType'
              label='Test Type'
              backgroundColor='var(--color-transparent)'
              optionKey='title'
              marginBottom={15}
            />
            <Input
              formik={formik}
              type='number'
              name='a1c'
              label='A1c'
              backgroundColor='var(--color-transparent)'
              showEndIcon='(%)'
              marginBottom={15}
              required
            />
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Update'
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              onClick={() => {
                setActiveBlock(3);
                setClickedButton(3);
              }}
              loading={_isEmpty(formik?.errors) && clickedButton === 3}
              width={88}
              skipLoadingCheck
            />
          </Box>
        );
      case 4:
        return (
          <Box>
            <Input
              formik={formik}
              type='number'
              name='totalCholesterol'
              label='Total Cholesterol'
              backgroundColor='var(--color-transparent)'
              showEndIcon='(mg/dL)'
              marginBottom={15}
              required
            />
            <Input
              formik={formik}
              type='number'
              name='hdl'
              label='HDL'
              backgroundColor='var(--color-transparent)'
              showEndIcon='(mg/dL)'
              marginBottom={15}
              required
            />
            <Input
              formik={formik}
              type='number'
              name='ldl'
              label='LDL'
              backgroundColor='var(--color-transparent)'
              showEndIcon='(mg/dL)'
              marginBottom={15}
              required
            />
            <Input
              formik={formik}
              type='number'
              name='triglycerides'
              label='Triglycerides'
              backgroundColor='var(--color-transparent)'
              showEndIcon='(mg/dL)'
              marginBottom={15}
              required
            />
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Update'
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              onClick={() => {
                setActiveBlock(4);
                setClickedButton(4);
              }}
              loading={_isEmpty(formik?.errors) && clickedButton === 4}
              width={88}
              skipLoadingCheck
            />
          </Box>
        );
      case 5:
        return (
          <Box>
            <Input
              formik={formik}
              type='number'
              name='bodyFat'
              label='Body Fat'
              backgroundColor='var(--color-transparent)'
              showEndIcon='%'
              marginBottom={15}
              required
            />
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Update'
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              onClick={() => {
                setActiveBlock(5);
                setClickedButton(5);
              }}
              loading={_isEmpty(formik?.errors) && clickedButton === 5}
              width={88}
              skipLoadingCheck
            />
          </Box>
        );
      default:
        return (
          <Box>
            <Input
              formik={formik}
              type='number'
              name='hip'
              label='Hip'
              backgroundColor='var(--color-transparent)'
              showEndIcon='(inches)'
              marginBottom={15}
              required
            />
            <Input
              formik={formik}
              type='number'
              name='waistCircumference'
              label='Waist Circumference'
              backgroundColor='var(--color-transparent)'
              showEndIcon='(inches)'
              marginBottom={15}
              required
            />
            <Input
              formik={formik}
              type='number'
              name='armCircumference'
              label='Arm Circumference'
              backgroundColor='var(--color-transparent)'
              showEndIcon='(inches)'
              marginBottom={15}
              required
            />
            <Input
              formik={formik}
              type='number'
              name='legCircumference'
              label='Leg Circumference'
              backgroundColor='var(--color-transparent)'
              showEndIcon='(inches)'
              marginBottom={15}
              required
            />
            <Input
              formik={formik}
              type='number'
              name='calveCircumference'
              label='Calve Circumference'
              backgroundColor='var(--color-transparent)'
              showEndIcon='(inches)'
              marginBottom={15}
              required
            />
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Update'
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              onClick={() => {
                setActiveBlock(6);
                setClickedButton(6);
              }}
              loading={_isEmpty(formik?.errors) && clickedButton === 6}
              width={88}
              skipLoadingCheck
            />
          </Box>
        );
    }
  })();

  return (
    <Box>
      {type === 2 && (
        <Box marginBottom={3.7}>
          <Typography marginBottom={1.25}>
            Name: 
            <Typography variant='caption'>{userDetails?.first_name}</Typography>
          </Typography>
          <Typography marginBottom={1.25}>
            Report Date: 
            <Typography variant='caption'>
              {selectedDate?.title || setDateFormat(moment())}
            </Typography>
          </Typography>
        </Box>
      )}
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Box
          maxWidth={{ lg: '90%', xl: '80%' }}
          border='1px solid var(--color-table-border)'
        >
          {_map(addBiometricList, (item: any, index: number) => {
            return (
              <AccordionStyled
                key={item.id}
                expanded={expanded === item.id}
                onChange={handleChange(item.id)}
              >
                <AccordionSummary
                  aria-controls='panel-content'
                  id={item.id}
                  expandIcon={
                    <IconButton aria-label='collapse' className='expand-icon'>
                      <KeyboardArrowDownIcon />
                    </IconButton>
                  }
                >
                  <Typography
                    fontSize={16}
                    color={
                      expanded === item.id
                        ? 'var(--color-button-background-alt)'
                        : 'var(--color-button-text-secondary)'
                    }
                  >
                    {item.title}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails id={item.id}>{TabPanel}</AccordionDetails>
              </AccordionStyled>
            );
          })}
        </Box>
      </Form>
    </Box>
  );
};

export default Biometric;
