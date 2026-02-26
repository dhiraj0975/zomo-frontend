// Libraries
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

// Common Components
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import FocusError from '@/components/FocusError';
import { Form } from '@/styles/common';

// Utils
import { EMPTY_STRING, NULL } from '@common/constants/defaults';
import { HEIGHT_FOOT, HEIGHT_INCH, TEST_TYPE } from '@common/constants/form';
import {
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
import { useServerToast, useErrorToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';

const Biometrics = () => {
  const { addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [buttonLoading, setButtonLoading] = useState(false);
  const [initialValues] = useState<any>({
    weight: EMPTY_STRING,
    heightFoot: NULL,
    heightInch: NULL,
    systolic: EMPTY_STRING,
    diastolic: EMPTY_STRING,
    bloodGlucose: EMPTY_STRING,
    testType: TEST_TYPE[0],
    a1c: EMPTY_STRING,
    bodyFat: EMPTY_STRING,
    hip: EMPTY_STRING,
    waistCircumference: EMPTY_STRING,
    armCircumference: EMPTY_STRING,
    legCircumference: EMPTY_STRING,
    calveCircumference: EMPTY_STRING,
    totalCholesterol: EMPTY_STRING,
    hdl: EMPTY_STRING,
    ldl: EMPTY_STRING,
    triglycerides: EMPTY_STRING,
  });

  const validationSchema = Yup.object().shape({
    weight: weightValidation,
    systolic: systolicValidation,
    diastolic: diastolicValidation,
    bloodGlucose: bloodGlucoseValidation,
    a1c: a1cValidation,
    bodyFat: bodyFatValidation,
    hip: hipValidation,
    waistCircumference: waistCircumferenceValidation,
    armCircumference: armCircumferenceValidation,
    legCircumference: legCircumferenceValidation,
    calveCircumference: calveCircumferenceValidation,
    totalCholesterol: totalCholesterolValidation,
    hdl: hdlValidation,
    ldl: ldlValidation,
    triglycerides: triglyceridesValidation,
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      // Handle form submission
    },
  });

  return (
    <Form onSubmit={formik.handleSubmit} noValidate>
      <FocusError formik={formik} />
      <Typography color='var(--color-title)' fontSize={16} lineHeight={'22px'}>
        Providing your biometric data will help us to further assess your
        health. The section below is optional for you to enter any personal
        biometric data and is not intended to replace data provided by your
        physician.
      </Typography>
      <Grid
        container
        columnSpacing={{ xs: 2, sm: 2.5, md: 5, lg: 7, xl: 20 }}
        marginTop={2.5}
      >
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Box>
            <Typography variant='h2' fontSize={18} marginBottom={2}>
              Weight
            </Typography>
            <Input
              formik={formik}
              type='number'
              name='weight'
              placeHolder='Weight'
              showEndIcon='(lbs)'
              marginBottom={15}
            />
            <Grid container columnSpacing={2}>
              <Grid size={{ xs: 12, sm: 12, md: 6 }}>
                <SelectBox
                  list={HEIGHT_FOOT}
                  formik={formik}
                  name='heightFoot'
                  placeHolder='Select Foot'
                  optionKey='title'
                  marginBottom={15}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 12, md: 6 }}>
                <SelectBox
                  list={HEIGHT_INCH}
                  formik={formik}
                  name='heightInch'
                  placeHolder='Select Inch'
                  optionKey='title'
                  marginBottom={15}
                />
              </Grid>
            </Grid>
          </Box>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Box>
            <Typography variant='h2' fontSize={18} marginBottom={2}>
              Blood Pressure
            </Typography>
            <Input
              formik={formik}
              type='number'
              name='systolic'
              placeHolder='Systolic'
              showEndIcon='(mmHg)'
              marginBottom={15}
            />
            <Input
              formik={formik}
              type='number'
              name='diastolic'
              placeHolder='Diastolic'
              showEndIcon='(mmHg)'
              marginBottom={15}
            />
          </Box>
        </Grid>
      </Grid>
      <Grid
        container
        columnSpacing={{ xs: 2, sm: 2.5, md: 5, lg: 7, xl: 20 }}
        marginTop={2.5}
      >
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Box>
            <Typography variant='h2' fontSize={18} marginBottom={2}>
              Blood Glucose
            </Typography>
            <Input
              formik={formik}
              type='number'
              name='bloodGlucose'
              placeHolder='Blood Glucose'
              showEndIcon='(mg/dL)'
              marginBottom={15}
            />
            <SelectBox
              list={TEST_TYPE}
              formik={formik}
              name='testType'
              optionKey='title'
              marginBottom={15}
              disableClearable
            />
            <Input
              formik={formik}
              type='number'
              name='a1c'
              placeHolder='A1c'
              showEndIcon='(%)'
              marginBottom={15}
            />
          </Box>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Box>
            <Typography variant='h2' fontSize={18} marginBottom={2}>
              Body Fat
            </Typography>
            <Input
              formik={formik}
              type='number'
              name='bodyFat'
              placeHolder='Body Fat'
              showEndIcon='(%)'
              marginBottom={15}
            />
          </Box>
        </Grid>
      </Grid>
      <Grid
        container
        columnSpacing={{ xs: 2, sm: 2.5, md: 5, lg: 7, xl: 20 }}
        marginTop={2.5}
      >
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Box>
            <Typography variant='h2' fontSize={18} marginBottom={2}>
              Measurements
            </Typography>
            <Input
              formik={formik}
              type='number'
              name='hip'
              placeHolder='Hip'
              showEndIcon='(inches)'
              marginBottom={15}
            />
            <Input
              formik={formik}
              type='number'
              name='waistCircumference'
              placeHolder='Waist Circumference'
              showEndIcon='(inches)'
              marginBottom={15}
            />
            <Input
              formik={formik}
              type='number'
              name='armCircumference'
              placeHolder='Arm Circumference'
              showEndIcon='(inches)'
              marginBottom={15}
            />
            <Input
              formik={formik}
              type='number'
              name='legCircumference'
              placeHolder='A1c'
              showEndIcon='(inches)'
              marginBottom={15}
            />
            <Input
              formik={formik}
              type='number'
              name='calveCircumference'
              placeHolder='Calve Circumference'
              showEndIcon='(inches)'
              marginBottom={15}
            />
          </Box>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
          <Box>
            <Typography variant='h2' fontSize={18} marginBottom={2}>
              Cholesterol
            </Typography>
            <Input
              formik={formik}
              type='number'
              name='totalCholesterol'
              placeHolder='Total Cholesterol'
              showEndIcon='(mg/dL)'
              marginBottom={15}
            />
            <Input
              formik={formik}
              type='number'
              name='hdl'
              placeHolder='H D L'
              showEndIcon='(mg/dL)'
              marginBottom={15}
            />
            <Input
              formik={formik}
              type='number'
              name='ldl'
              placeHolder='L D L'
              showEndIcon='(mg/dL)'
              marginBottom={15}
            />
            <Input
              formik={formik}
              type='number'
              name='triglycerides'
              placeHolder='Triglycerides'
              showEndIcon='(mg/dL)'
              marginBottom={15}
            />
          </Box>
        </Grid>
      </Grid>
    </Form>
  );
};

export default Biometrics;
