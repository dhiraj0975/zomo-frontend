// Libraries
import { useEffect, Fragment } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import _includes from 'lodash/includes';

// Common Components
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import SingleButton from '@/components/CheckBox/singleButton';
import Label from '@/components/Input/label';

// Utils
import {
  HEIGHT_FOOT,
  HEIGHT_INCH,
  TEST_TYPE,
  DATA_MANAGER_FORM_STEP_TYPE,
} from '@common/constants/form';

const EnterStep = ({
  formik,
  setStepType,
  secondStepCheckListContent,
  enterStepCheckList,
  setEnterStepCheckList,
  physicianFormShowFields,
  physicianFormRequiredFields,
}: any) => {
  useEffect(() => {
    setStepType(DATA_MANAGER_FORM_STEP_TYPE[1]);
  }, []);

  const hasField = (id: number) => _includes(physicianFormShowFields, id);

  return (
    <Box>
      <Typography fontSize={18} fontWeight={600} marginBottom={1.25}>
        {secondStepCheckListContent?.checkBoxTitle}
      </Typography>
      {secondStepCheckListContent && (
        <Fragment>
          <SingleButton
            title={secondStepCheckListContent?.ageGenderCheckBox}
            checked={enterStepCheckList[1]}
            onClick={() =>
              setEnterStepCheckList((prev: any) => ({ ...prev, 1: !prev[1] }))
            }
            marginBottom={2}
          />
          <SingleButton
            title={secondStepCheckListContent?.tobaccoCheckbox}
            checked={enterStepCheckList[2]}
            onClick={() =>
              setEnterStepCheckList((prev: any) => ({ ...prev, 2: !prev[2] }))
            }
            marginBottom={2}
          />
        </Fragment>
      )}
      {hasField(1) && (
        <Fragment>
          <Label labelName='Height' required={physicianFormRequiredFields} />
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 12, md: 6 }}>
              <SelectBox
                list={HEIGHT_FOOT}
                formik={formik}
                name='heightFoot'
                placeHolder='-Select ft-'
                optionKey='title'
                marginBottom={15}
                required={physicianFormRequiredFields}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 6 }}>
              <SelectBox
                list={HEIGHT_INCH}
                formik={formik}
                name='heightInch'
                placeHolder='-Select in-'
                optionKey='title'
                marginBottom={15}
                required={physicianFormRequiredFields}
              />
            </Grid>
          </Grid>
        </Fragment>
      )}
      {hasField(2) && (
        <Input
          formik={formik}
          type='number'
          name='weight'
          label='Weight'
          showEndIcon='(Lbs)'
          marginBottom={15}
          required={physicianFormRequiredFields}
        />
      )}
      {hasField(3) && (
        <Fragment>
          <Label
            labelName='Blood Pressure'
            required={physicianFormRequiredFields}
          />
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 12, md: 6 }}>
              <Input
                formik={formik}
                type='number'
                name='systolic'
                placeHolder='Systolic'
                marginBottom={15}
                required={physicianFormRequiredFields}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 6 }}>
              <Input
                formik={formik}
                type='number'
                name='diastolic'
                placeHolder='Diastolic'
                marginBottom={15}
                required={physicianFormRequiredFields}
              />
            </Grid>
          </Grid>
        </Fragment>
      )}
      {hasField(6) && (
        <Fragment>
          <Input
            formik={formik}
            type='number'
            name='bloodGlucose'
            label='Blood Glucose'
            showEndIcon='(Mg/dl)'
            marginBottom={15}
            required={physicianFormRequiredFields}
          />
          <SelectBox
            list={TEST_TYPE}
            formik={formik}
            name='testType'
            label='Test Type'
            optionKey='title'
            marginBottom={15}
          />
          <Input
            formik={formik}
            type='number'
            name='a1c'
            label='A1C'
            showEndIcon='(%)'
            marginBottom={15}
            required={physicianFormRequiredFields}
          />
        </Fragment>
      )}
      {hasField(5) && (
        <Input
          formik={formik}
          type='number'
          name='hdl'
          label='HDL Cholesterol'
          showEndIcon='(Mg/dl)'
          marginBottom={15}
          required={physicianFormRequiredFields}
        />
      )}
      {hasField(7) && (
        <Input
          formik={formik}
          type='number'
          name='ldl'
          label='LDL Cholesterol'
          showEndIcon='(Mg/dl)'
          marginBottom={15}
          required={physicianFormRequiredFields}
        />
      )}
      {hasField(4) && (
        <Input
          formik={formik}
          type='number'
          name='totalCholesterol'
          label='Total Cholesterol'
          showEndIcon='(Mg/dl)'
          marginBottom={15}
          required={physicianFormRequiredFields}
        />
      )}
      {hasField(8) && (
        <Input
          formik={formik}
          type='number'
          name='triglycerides'
          label='Triglycerides'
          showEndIcon='(Mg/dl)'
          marginBottom={15}
          required={physicianFormRequiredFields}
        />
      )}
      {hasField(10) && (
        <Input
          formik={formik}
          type='number'
          name='waistCircumference'
          label='Waist Circumference'
          showEndIcon='(Inches)'
          marginBottom={15}
          required={physicianFormRequiredFields}
        />
      )}
    </Box>
  );
};

export default EnterStep;
