'use client';
// Libraries
import { Fragment, useState } from 'react';

// Third-party Libraries
import { useFormik } from 'formik';
import * as Yup from 'yup';

// Material-UI Components
import Grid from '@mui/material/Grid';
import InfoIcon from '@mui/icons-material/Info';

// Common Components
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';

// Styles
import { Form } from '@/styles/common';

// Utils
import {
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  NULL,
  PAGINATION_TYPE,
} from '@common/constants/defaults';
import { TEST_TYPE, HEIGHT_FOOT, HEIGHT_INCH } from '@common/constants/form';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';

// Contexts
import useAuth from '@/contexts/useAuth';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useTranslation } from '@/contexts/LangContext';

// Next.js
import { useRouter } from 'next/navigation';
import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@/components/Button';
import { SuccessModel } from '../Tabs/common';
import Stack from '@mui/material/Stack';

const Biometrics = ({ handleAssessmentChange }: any) => {
  const { addUpdateQuery } = useApiQueries();
  useLangTranslation({
    menu: ['MyHealth'],
    sub_menu: {
      MyHealth: ['Assessment'],
    },
  });
  const { t } = useTranslation();
  const { user } = useAuth();
  const router = useRouter();
  const [modalopen, setmodalopen] = useState(false);
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);
  const errorToast = useErrorToast('error');
  const successToast = useErrorToast('success');
  const ranges = {
    weight: [0, 999],
    systolic: [10, 300],
    diastolic: [10, 300],
    bloodGlucose: [10, 2500],
    a1c: [1, 15],
    totalCholesterol: [10, 1000],
    hdl: [10, 500],
    ldl: [10, 500],
    triglycerides: [10, 1000],
    bodyFat: [0, 999],
    hip: [0, 999],
    waistCircumference: [0, 999],
    armCircumference: [0, 999],
    legCircumference: [0, 999],
    calveCircumference: [0, 999],
  };

  const validationSchema = Yup.object().shape(
    Object.keys(ranges).reduce(
      (acc: { [key: string]: Yup.NumberSchema }, key) => {
        const [min, max] = ranges[key as keyof typeof ranges];
        let message = `${
          (key.replace(/([A-Z])/g, ' $1')
            ? key.replace(/([A-Z])/g, ' $1')[0]?.toUpperCase() ?? ''
            : '') +
          (key.replace(/([A-Z])/g, ' $1')
            ? key.replace(/([A-Z])/g, ' $1').slice(1)
            : '')
        } range is between ${min} to ${max}.`;

        // Special cases for systolic and hdl
        if (key === 'systolic') {
          message = `BP systolic range is between ${min} to ${max}.`;
        }
        if (key === 'hdl') {
          message = `HDL Cholesterol range is between ${min} to ${max}.`;
        }
        if (key === 'ldl') {
          message = `LDL Cholesterol range is between ${min} to ${max}.`;
        }
        if (key === 'triglycerides') {
          message = `Triglycerides range is between ${min} to ${max}.`;
        }
        if (key === 'waistCircumference') {
          message = `Waist Circumference range is between ${min} to ${max}.`;
        }
        if (key === 'armCircumference') {
          message = `Arm Circumference range is between ${min} to ${max}.`;
        }
        if (key === 'legCircumference') {
          message = `Leg Circumference range is between ${min} to ${max}.`;
        }
        if (key === 'calveCircumference') {
          message = `Calve Circumference range is between ${min} to ${max}.`;
        }
        if (key === 'bloodGlucose') {
          message = `Blood Glucose range is between ${min} to ${max}.`;
        }
        if (key === 'a1c') {
          message = `A1c range is between ${min} to ${max}.`;
        }
        if (key === 'systolic') {
          message = `BP systolic range is between ${min} to ${max}.`;
        }
        if (key === 'diastolic') {
          message = `BP diastolic range is between ${min} to ${max}.`;
        }

        acc[key] = Yup.number()
          .min(min ?? 0, message)
          .max(max ?? 9999, message);
        return acc;
      },
      {}
    )
  );

  const formik = useFormik({
    initialValues: {
      weight: EMPTY_STRING,
      heightFoot: NULL,
      heightInch: NULL,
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
    },
    validationSchema,
    onSubmit: async (values: any) => {
      if (values.weight && (!values.heightFoot || !values.heightInch)) {
        errorToast('Please enter both Height and Weight to calculate BMI.');
        return;
      }
      if (values.heightFoot && (!values.heightInch || !values.weight)) {
        errorToast('Please enter both Height and Weight to calculate BMI.');
        return;
      }
      if (values.heightInch && (!values.heightFoot || !values.weight)) {
        errorToast('Please enter both Height and Weight to calculate BMI.');
        return;
      }
      if (values.systolic && !values.diastolic) {
        errorToast('Please enter both Systolic and Diastolic values.');
        return;
      }
      if (values.diastolic && !values.systolic) {
        errorToast('Please enter both Diastolic and Systolic values.');
        return;
      }
      try {
        setLoading(true);
        const response: any = await addUpdateQuery(
          '/health-assessment/hra-biometrics/update',
          {
            user_id: user?.id,
            org_id: user?.org_id,
            weight: parseFloat(values.weight),
            height_ft: parseFloat(values.heightFoot?.id),
            height_in: parseFloat(values.heightInch?.id),
            bp_systolic: parseFloat(values.systolic),
            bp_diastolic: parseFloat(values.diastolic),
            blood_glucose: parseFloat(values.bloodGlucose),
            test_type: parseFloat(values.testType?.id),
            alc: parseFloat(values.a1c),
            total_cholesterol: parseFloat(values.totalCholesterol),
            hdl: parseFloat(values.hdl),
            ldl: parseFloat(values.ldl),
            triglycerides: parseFloat(values.triglycerides),
            body_fat: parseFloat(values.bodyFat),
            hip: parseFloat(values.hip),
            waist: parseFloat(values.waistCircumference),
            arm: parseFloat(values.armCircumference),
            leg: parseFloat(values.legCircumference),
            calve: parseFloat(values.calveCircumference),
          },
          'put'
        );

        if (response?.data?.success === 1) {
          setLoading(false);
          setmodalopen(true);
          successToast(response?.data?.message);
        } else {
          errorToast(response?.data?.message);
          setLoading(false);
        }
      } catch (error) {
        setLoading(false);
        serverErrorToast(error);
      }
    },
  });

  return (
    <Fragment>
      <Box>
        <Stack direction='row' alignItems='center' mb={3} gap={1}>
          <InfoIcon
            sx={{
              fontSize: '1.75rem',
              fill: 'var(--theme-color)',
              marginBottom: '4px',
            }}
          />{' '}
          <Typography fontSize={'1.125rem'} color='var(--theme-color)'>
            {t(
              `Providing your biometric data will help us to further assess your health. The section below is optional for you to enter any personal biometric data and is not intended to replace data provided by your physician`
            )}
          </Typography>
        </Stack>
        <Form noValidate>
          <Grid
            container
            spacing={{
              xs: 2,
              sm: 2,
              md: 3,
            }}
          >
            <Grid size={{ xs: 12, sm: 6 }}>
              <Grid
                container
                spacing={{
                  xs: 1,
                  sm: 1.5,
                }}
              >
                {/* Weight */}
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8 }}>
                  <Typography
                    fontSize='1.375rem'
                    fontWeight={500}
                    color='var(--theme-color)'
                  >
                    {t('Weight')}
                  </Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8 }}>
                  <Input
                    formik={formik}
                    type='number'
                    name='weight'
                    label='Weight'
                    backgroundColor='var(--transparent)'
                    showEndIcon={`(${t('lbs')})`}
                    minValue={1}
                    maxLength={3}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8 }}>
                  <Grid
                    container
                    spacing={{
                      xs: 1,
                      sm: 1.5,
                    }}
                  >
                    <Grid size={{ xs: 6 }}>
                      <SelectBox
                        list={HEIGHT_FOOT.map((item) => ({
                          id: item?.id,
                          title: `${item?.id} ${t('ft')}`,
                        }))}
                        formik={formik}
                        name='heightFoot'
                        label='Height ft'
                        optionKey='title'
                        mb={'0'}
                      />
                    </Grid>
                    <Grid size={{ xs: 6 }}>
                      <SelectBox
                        list={HEIGHT_INCH.map((item: any) => ({
                          id: item?.id,
                          title: `${item?.id} ${t('in')}`,
                        }))}
                        formik={formik}
                        name='heightInch'
                        label='Height in'
                        optionKey='title'
                        mb={'0'}
                      />
                    </Grid>
                  </Grid>
                </Grid>
                {/* Blood Glucose */}
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8 }} mt={2}>
                  <Typography
                    fontSize='1.375rem'
                    fontWeight={500}
                    color='var(--theme-color)'
                  >
                    {t('Blood Glucose')}
                  </Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8 }}>
                  <Input
                    formik={formik}
                    type='number'
                    name='bloodGlucose'
                    label='Blood Glucose'
                    backgroundColor='var(--transparent)'
                    showEndIcon={`(${t('mmHg')})`}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8 }}>
                  <SelectBox
                    list={TEST_TYPE}
                    formik={formik}
                    name='testType'
                    label='Test Type'
                    optionKey='title'
                    disableClearable
                    mb={'0'}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8 }}>
                  <Input
                    formik={formik}
                    type='number'
                    name='a1c'
                    label='A1c'
                    backgroundColor='var(--transparent)'
                    showEndIcon={`(${t('%')})`}
                    minValue={1}
                  />
                </Grid>
                {/* Measurements */}
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8 }} mt={2}>
                  <Typography
                    fontSize='1.375rem'
                    fontWeight={500}
                    color='var(--theme-color)'
                  >
                    {t('Measurements')}
                  </Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8 }}>
                  <Input
                    formik={formik}
                    type='number'
                    name='hip'
                    label='Hip'
                    backgroundColor='var(--transparent)'
                    showEndIcon={`(${t('inches')})`}
                    minValue={1}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8 }}>
                  <Input
                    formik={formik}
                    type='number'
                    name='waistCircumference'
                    label='Waist Circumference'
                    backgroundColor='var(--transparent)'
                    showEndIcon={`(${t('inches')})`}
                    minValue={1}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8 }}>
                  <Input
                    formik={formik}
                    type='number'
                    name='armCircumference'
                    label='Arm Circumference'
                    backgroundColor='var(--transparent)'
                    showEndIcon={`(${t('inches')})`}
                    minValue={1}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8 }}>
                  <Input
                    formik={formik}
                    type='number'
                    name='legCircumference'
                    label='Leg Circumference'
                    backgroundColor='var(--transparent)'
                    showEndIcon={`(${t('inches')})`}
                    minValue={1}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8 }}>
                  <Input
                    formik={formik}
                    type='number'
                    name='calveCircumference'
                    label='Calve Circumference'
                    backgroundColor='var(--transparent)'
                    showEndIcon={`(${t('inches')})`}
                    minValue={1}
                  />
                </Grid>
              </Grid>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Grid
                container
                spacing={{
                  xs: 1,
                  sm: 1.5,
                }}
              >
                {/* Blood Pressure */}
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8 }}>
                  <Typography
                    fontSize='1.375rem'
                    fontWeight={500}
                    color='var(--theme-color)'
                  >
                    {t('Blood Pressure')}
                  </Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8 }}>
                  <Input
                    formik={formik}
                    type='number'
                    name='systolic'
                    label='Systolic'
                    backgroundColor='var(--transparent)'
                    showEndIcon={`(${t('mmHg')})`}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8 }}>
                  <Input
                    formik={formik}
                    type='number'
                    name='diastolic'
                    label='Diastolic'
                    backgroundColor='var(--transparent)'
                    showEndIcon={`(${t('mmHg')})`}
                  />
                </Grid>
                {/* Body Fat */}
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8 }} mt={2}>
                  <Typography
                    fontSize='1.375rem'
                    fontWeight={500}
                    color='var(--theme-color)'
                  >
                    {t('Body Fat')}
                  </Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8 }}>
                  <Input
                    formik={formik}
                    type='number'
                    name='bodyFat'
                    label='Body Fat'
                    backgroundColor='var(--transparent)'
                    showEndIcon='%'
                    minValue={1}
                  />
                </Grid>
                {/* Cholesterol */}
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8 }} mt={2}>
                  <Typography
                    fontSize='1.375rem'
                    fontWeight={500}
                    color='var(--theme-color)'
                  >
                    {t('Cholesterol')}
                  </Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8 }}>
                  <Input
                    formik={formik}
                    type='number'
                    name='totalCholesterol'
                    label='Total Cholesterol'
                    backgroundColor='var(--transparent)'
                    showEndIcon={`(${t('mg/dL')})`}
                    mb={0}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8 }}>
                  <Input
                    formik={formik}
                    type='number'
                    name='hdl'
                    label='HDL'
                    backgroundColor='var(--transparent)'
                    showEndIcon={`(${t('mg/dL')})`}
                    mb={0}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8 }}>
                  <Input
                    formik={formik}
                    type='number'
                    name='ldl'
                    label='LDL'
                    backgroundColor='var(--transparent)'
                    showEndIcon={`(${t('mg/dL')})`}
                    mb={0}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8 }}>
                  <Input
                    formik={formik}
                    type='number'
                    name='triglycerides'
                    label='Triglycerides'
                    backgroundColor='var(--transparent)'
                    showEndIcon={`(${t('mg/dL')})`}
                    mb={0}
                  />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Form>
        <Grid container spacing={2} marginTop={2.5}>
          <Grid
            size={{ xs: 12 }}
            gap={1.3}
            display='flex'
            justifyContent={{ xs: 'center', sm: 'flex-end' }}
            alignItems='center'
            flexWrap='wrap'
          >
            <Button
              text='Previous Step'
              variant={BUTTON_VARIANT_TYPE.OUTLINED}
              className='outline-primary'
              onClick={() => handleAssessmentChange(PAGINATION_TYPE.PREVIOUS)}
              width={100}
            />

            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Submit'
              formik={formik}
              effect='progress'
              onClick={() => {
                handleAssessmentChange(PAGINATION_TYPE.NEXT);
                formik.handleSubmit();
              }}
              loading={loading}
              width={100}
            />
          </Grid>
        </Grid>
      </Box>

      <SuccessModel modalopen={modalopen} setmodalopen={setmodalopen} />
    </Fragment>
  );
};

export default Biometrics;
