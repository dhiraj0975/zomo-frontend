import { Fragment } from 'react';
import Button from '@/components/Button';
import CardStyled from '@/components/Card';
import ControlledCheckbox from '@/components/CheckBox';
import TextFieldStyled from '@/components/DatePicker';
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';
import { BUTTON_VARIANT_TYPE } from '@common/constants/defaults';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

export const mainHeading = (text: any) => (
  <Typography
    color='var(--primary-button-background-color)'
    variant='body2'
    fontWeight={600}
    mb={1.75}
  >
    {text}
  </Typography>
);

export const renderCheckbox = (
  name: string,
  formik: any,
  label: string,
  mb?: any
) => (
  <Box sx={{ marginBottom: mb || '10px' }}>
    <ControlledCheckbox
      formik={formik}
      name={name}
      label={label}
      tooltip={false}
      labelColor='#6B7280'
    />
  </Box>
);

export const renderCard = (heading: string, children: React.ReactNode) => (
  <CardStyled backgroundColor='#fff' mb={16}>
    {mainHeading(heading)}
    <Grid container spacing={1.8}>
      {children}
    </Grid>
  </CardStyled>
);

export const renderSelectBox = (
  list: any[],
  formik: any,
  name: string,
  placeHolder: string,
  optionKey: string,
  required?: boolean,
  onChange?: Function,
  height?: number,
  mb?: string,
  backgroundColor?: string,
  textColor?: string,
  borderColor?: string,
  iconColor?: string
) => (
  <SelectBox
    list={list}
    formik={formik}
    name={name}
    placeHolder={placeHolder}
    optionKey={optionKey}
    height={height || 56}
    lable={placeHolder}
    required={required || false}
    mb={mb || '0px'}
    onChange={onChange}
    backgroundColor={backgroundColor || '#fff'}
    textColor={textColor || '#757575'}
    borderColor={borderColor || '#959CA9'}
    iconColor={iconColor || '#757575'}
    slotProps={{
      paper: {
        sx: {
          borderRadius: '8px',
          boxShadow: ' 0px 4px 4px 0px rgba(0, 0, 0, 0.10)',
          backgroundColor: '#fff',
          '& .MuiAutocomplete-listbox': {
            '& .MuiAutocomplete-option': {
              fontSize: '16px',
              color: '#757575',
              backgroundColor: '#fff !important',
              '&:hover': {
                backgroundColor: '#f5f5f5 !important',
              },
            },
          },
        },
      },
    }}
    disableClearable
  />
);

export const renderInput = (
  label: string,
  type: string,
  name: string,
  required: boolean,
  formik: any,
  showEndIcon?: string,
  mb?: number,
  backgroundColor?: string,
  borderColor?: string,
  textColor?: string
) => (
  <Input
    formik={formik}
    label={label}
    type={type}
    name={name}
    required={required}
    mb={mb || 2.5}
    backgroundColor={backgroundColor || '#fff'}
    borderColor={borderColor || '#959CA9'}
    textColor={textColor || '#757575'}
    showEndIcon={showEndIcon}
    isPassword={type === 'password' ? true : false}
  />
);

export const renderTextFieldStyled = (
  name: string,
  formik: any,
  label?: string,
  maxDate?: any
) => (
  <TextFieldStyled
    label={label || 'Select Date'}
    disableFuture={true}
    name={name}
    formik={formik}
    backgroundColor='#fff'
    borderColor='#959CA9'
    textColor='#757575'
    iconColor='#6B7280'
    required
    maxDate={maxDate}
  />
);

export const renderControlledCheckbox = (
  name: string,
  formik: any,
  label: string
) => (
  <ControlledCheckbox
    formik={formik}
    name={name}
    label={label}
    tooltip={false}
    labelColor='#6B7280'
  />
);

export const renderbutton = ({
  activeStep,
  handleBack,
  handleNext,
  setOpen,
}: {
  activeStep: number;
  handleBack: Function;
  handleNext: Function;
  setOpen?: Function;
}) => {
  const steps = ['Id', 'Enter', 'Done', 'Optional'];
  return (
    <Fragment>
      <Stack justifyContent='center' alignItems='center'>
        <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
          <Button
            variant={BUTTON_VARIANT_TYPE.OUTLINED}
            backgroundColor='transparent'
            width={66}
            mb={8}
            mr={14}
            fontSize={16}
            weight={500}
            text='Back'
            onClick={handleBack}
          />

          <Button
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            width={94}
            mb={8}
            mr={activeStep === steps.length - 2 ? 14 : 0}
            fontSize={16}
            weight={500}
            onClick={handleNext}
            text={activeStep === steps.length - 1 ? 'Finish' : 'Continue'}
          />
          {activeStep === steps.length - 2 ? (
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              width={81}
              mb={8}
              fontSize={16}
              weight={500}
              onClick={() => {
                if (setOpen) {
                  setOpen(true);
                }
              }}
              text='Submit'
            />
          ) : null}
        </Box>
      </Stack>
    </Fragment>
  );
};

export const resultdata = [
  {
    name: 'Healthcare Provider Name',
    values: 'Riddhi ABC',
  },
  {
    name: 'Office Phone',
    values: '6565656565',
  },
  {
    name: 'Email',
    values: 'dsff@gmail.com',
  },
  {
    name: 'Signature',
    values: 'XYZ',
  },
  {
    name: 'Height',
    values: '5:4.50',
  },
  {
    name: 'Weight',
    values: '46',
  },
  {
    name: 'Blood Pressure',
    values: 'Systolic: 44 Diastolic: 25',
  },
  {
    name: 'Blood Glucose',
    values: '41',
  },
  {
    name: 'Test Type',
    values: 'Fasting',
  },
  {
    name: 'HDL Cholesterol',
    values: '41',
  },
  {
    name: 'Total Cholesterol',
    values: '25',
  },
  {
    name: 'Waist Circumference',
    values: '14',
  },
  {
    name: 'A1C',
    values: '12',
  },
  {
    name: 'LDL Cholesterol',
    values: '41',
  },
  {
    name: 'Triglycerides',
    values: '147',
  },
];

export const ageGenderData = [
  {
    key: 1,
    name: 'Breast Cancer Screen (Female-Clinical Exam by Health Care provider every 1-3 years)',
  },
  {
    key: 2,
    name: 'Cervical Cancer Screen (Female-Pap Smear for sexually active females over 21)',
  },
  { key: 3, name: 'Dental Exam' },
  { key: 4, name: 'Flu Vaccine (annually)' },
];
