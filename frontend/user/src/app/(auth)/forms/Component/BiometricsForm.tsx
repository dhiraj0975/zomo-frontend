import CheckBox from '@/components/CheckBox/CheckBoxButton';
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';
import _map from 'lodash/map';
import { HEIGHT_FOOT, HEIGHT_INCH } from '@common/constants/form';
import { TEST_TYPE } from '@common/constants/form';
import Grid from '@mui/material/Grid';
import { Fragment } from 'react';
import { renderCard } from './common';
import Box from '@mui/material/Box';
import clsx from 'clsx';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const BiometricsForm = ({ formik, biomatricsData }: any) => {
  const renderBiometricFields = (field: any) => {
    switch (field?.value) {
      case 'Height':
        return (
          <Fragment>
            <Grid size={{ xs: 12, sm: 6 }}>
              <SelectBox
                list={HEIGHT_FOOT}
                formik={formik}
                name='height_ft'
                placeHolder='Height ft'
                optionKey='title'
                label='Height ft'
                mb='0px'
                required={biomatricsData?.fieldRequired == 0 ? true : false}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <SelectBox
                list={HEIGHT_INCH}
                formik={formik}
                name='height_in'
                placeHolder='Height in'
                optionKey='title'
                label='Height in'
                mb='0px'
              />
            </Grid>
          </Fragment>
        );

      case 'Weight':
        return (
          <Fragment>
            <Grid size={{ xs: 12 }}>
              <Input
                formik={formik}
                label='Weight'
                type='number'
                name='weight'
                showEndIcon='(lbs)'
                minValue={1}
                maxLength={3}
                mb={2.5}
                required={biomatricsData?.fieldRequired == 0 ? true : false}
              />
            </Grid>
          </Fragment>
        );

      case 'Blood Pressure':
        return (
          <Fragment>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Input
                formik={formik}
                label='Systolic'
                type='number'
                name='systolic'
                showEndIcon='(mmHg)'
                mb={2.5}
                required={biomatricsData?.fieldRequired == 0 ? true : false}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Input
                formik={formik}
                label='Diastolic'
                type='number'
                name='diastolic'
                showEndIcon='(mmHg)'
                mb={2.5}
                required={biomatricsData?.fieldRequired == 0 ? true : false}
              />
            </Grid>
          </Fragment>
        );

      case 'Blood Glucose':
        return (
          <Fragment>
            <Grid size={{ xs: 12 }}>
              <Input
                formik={formik}
                label='Blood Glucose'
                type='number'
                name='blood_glucose'
                showEndIcon='(mg/dL)'
                mb={2.5}
                required={biomatricsData?.fieldRequired == 0 ? true : false}
              />
            </Grid>
          </Fragment>
        );

      case 'Test Type':
        return (
          <Grid size={{ xs: 12 }}>
            <SelectBox
              list={TEST_TYPE}
              formik={formik}
              name='test_type'
              label='Test Type'
              optionKey='title'
              disableClearable
              mb={2.5}
              required={biomatricsData?.fieldRequired == 0 ? true : false}
            />
          </Grid>
        );

      case 'A1C':
        return (
          <Fragment>
            <Grid size={{ xs: 12 }}>
              <Input
                formik={formik}
                label='A1C'
                type='number'
                name='alc'
                showEndIcon='(%)'
                minValue={1}
                mb={2.5}
                required={biomatricsData?.fieldRequired == 0 ? true : false}
              />
            </Grid>
          </Fragment>
        );

      case 'Total Cholesterol':
        return (
          <Fragment>
            <Grid size={{ xs: 12 }}>
              <Input
                formik={formik}
                label='Total Cholesterol'
                type='number'
                name='total_cholesterol'
                showEndIcon='(mg/dL)'
                mb={2.5}
                required={biomatricsData?.fieldRequired == 0 ? true : false}
              />
            </Grid>
          </Fragment>
        );

      case 'H D L Cholesterol':
        return (
          <Fragment>
            <Grid size={{ xs: 12 }}>
              <Input
                formik={formik}
                label='HDL'
                type='number'
                name='hdl'
                showEndIcon='(mg/dL)'
                mb={2.5}
                required={biomatricsData?.fieldRequired == 0 ? true : false}
              />
            </Grid>
          </Fragment>
        );

      case 'LDL Cholesterol':
        return (
          <Fragment>
            <Grid size={{ xs: 12 }}>
              <Input
                formik={formik}
                label='LDL'
                type='number'
                name='ldl'
                showEndIcon='(mg/dL)'
                mb={2.5}
                required={biomatricsData?.fieldRequired == 0 ? true : false}
              />
            </Grid>
          </Fragment>
        );

      case 'Triglycerides':
        return (
          <Fragment>
            <Grid size={{ xs: 12 }}>
              <Input
                formik={formik}
                label='Triglycerides'
                type='number'
                name='triglycerides'
                showEndIcon='(mg/dL)'
                mb={2.5}
                required={biomatricsData?.fieldRequired == 0 ? true : false}
              />
            </Grid>
          </Fragment>
        );

      case 'Waist Circumference':
        return (
          <Fragment>
            <Grid size={{ xs: 12 }}>
              <Input
                formik={formik}
                label='Waist Circumference'
                type='number'
                name='waist'
                showEndIcon='(inches)'
                minValue={1}
                mb={2.5}
                required={biomatricsData?.fieldRequired == 0 ? true : false}
              />
            </Grid>
          </Fragment>
        );

      default:
        return null;
    }
  };

  return (
    <Fragment>
      <Typography
        fontSize='1.125rem'
        fontWeight={400}
        mb={{
          xs: 1.5,
          sm: 2,
          md: 3,
        }}
        color='var(--error-text-color)'
      >
        {biomatricsData?.checkBoxTitle}
      </Typography>
      <Box
        mb={{ xs: 1.5, sm: 2, md: 3 }}
        display='flex'
        flexDirection='column'
        gap={{
          xs: 1.5,
          sm: 2,
          md: 3,
        }}
      >
        {biomatricsData?.ageGenderCheckBox && (
          <Stack
            direction='row'
            alignItems='center'
            spacing={1.3}
            marginBottom={0}
            onClick={() => {
              if (formik?.values?.age_gender_setting === 1) {
                formik.setFieldValue('age_gender_setting', 0);
              } else {
                formik.setFieldValue('age_gender_setting', 1);
              }
            }}
            width='fit-content'
            className={clsx('cursor-pointer user-select')}
          >
            <CheckBox
              disabled={false}
              checked={formik?.values?.age_gender_setting === 1}
            />
            <Typography
              fontSize='1rem'
              lineHeight='inherit'
              fontWeight='500'
              color='var(--error-text-color)'
            >
              {biomatricsData?.ageGenderCheckBox}
            </Typography>
          </Stack>
        )}
        {biomatricsData?.tobaccoCheckbox && (
          <Stack
            direction='row'
            alignItems='center'
            spacing={1.3}
            marginBottom={0}
            onClick={() => {
              if (formik?.values?.tobacco_setting === 1) {
                formik.setFieldValue('tobacco_setting', 0);
              } else {
                formik.setFieldValue('tobacco_setting', 1);
              }
            }}
            width='fit-content'
            className={clsx('cursor-pointer user-select')}
          >
            <CheckBox
              disabled={false}
              checked={formik?.values?.tobacco_setting === 1}
            />
            <Typography
              fontSize='1rem'
              lineHeight='inherit'
              fontWeight='500'
              color='var(--error-text-color)'
            >
              {biomatricsData?.tobaccoCheckbox}
            </Typography>
          </Stack>
        )}
      </Box>
      <Typography
        fontSize='0.875rem'
        fontWeight={400}
        mb={{ xs: 1.5, sm: 2, md: 3 }}
      >
        {biomatricsData?.formText}
      </Typography>
      <Box>
        {_map(biomatricsData?.bio_data_field, (field) => (
          <Fragment key={field?.id}>
            {renderCard(
              field?.value === 'H D L Cholesterol'
                ? 'HDL Cholesterol'
                : field?.value,
              renderBiometricFields(field)
            )}
            {field?.otherField &&
              field?.otherField.length > 0 &&
              _map(field?.otherField, (subField) => (
                <Fragment key={subField?.id}>
                  {renderCard(subField?.value, renderBiometricFields(subField))}
                </Fragment>
              ))}
          </Fragment>
        ))}
      </Box>
    </Fragment>
  );
};

export default BiometricsForm;
