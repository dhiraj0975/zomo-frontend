import CardStyled from '@/components/Card';
import ModalStyled from '@/components/Modal';
import {
  BUTTON_TYPE,
  DATE_FORMATE,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import Grid from '@mui/material/Grid';
import moment from 'moment';
import React, { Fragment } from 'react';
import _every from 'lodash/every';
import _filter from 'lodash/filter';
import _some from 'lodash/some';
import Image from 'next/image';
import MedicalPrescription_bro from '@/images/WithoutLogin/MedicalPrescription_bro';
import Button from '@/components/Button';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';

export const mainHeading = (text: any) => (
  <Typography
    color='var(--primary-button-background-color)'
    variant='body2'
    fontWeight={600}
    mb={{
      xs: 1,
      sm: 1,
      md: 2,
    }}
  >
    {text}
  </Typography>
);
const RenderCard = (heading: string, children: React.ReactNode) => {
  const isDesktop = useMediaQuery(SCREEN_SOLUTION.DESKTOP);
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  return (
    <CardStyled
      backgroundColor={'var(--body-background-color)'}
      mb={16}
      p={isMobile ? '0.8rem' : '1.5rem'}
      radius={isMobile ? 4 : 12}
    >
      {mainHeading(heading)}
      <Grid
        container
        spacing={{
          xs: 1,
          sm: 1,
          md: 2,
        }}
      >
        {children}
      </Grid>
    </CardStyled>
  );
};

export { RenderCard as renderCard };

export const LabelValueItem = ({ label, value }: any) => {
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  return (
    <Fragment>
      {isMobile ? (
        <>
          <Typography
            color='var(--color-icon-button-svg)'
            fontSize='0.875rem'
            fontWeight={400}
          >
            {label} :{' '}
            <Typography
              component={'span'}
              color='var(--color-sidebar-border)'
              fontSize='1rem'
              fontWeight={500}
              lineHeight={isMobile ? '20px' : '24px'}
            >
              {value || '-'}
            </Typography>
          </Typography>
        </>
      ) : (
        <>
          <Typography
            color='var(--color-icon-button-svg)'
            fontSize='0.875rem'
            fontWeight={400}
          >
            {label}
          </Typography>
          <Typography
            color='var(--color-sidebar-border)'
            fontSize='1rem'
            fontWeight={500}
            lineHeight={isMobile ? '20px' : '24px'}
          >
            {value || '-'}
          </Typography>
        </>
      )}
    </Fragment>
  );
};

export const bioData = [
  {
    name: 'Healthcare Provider Name',
    FormikKey: 'first_name',
  },
  {
    name: 'Office Phone',
    FormikKey: 'office_phone',
  },
  {
    name: 'Email',
    FormikKey: 'email',
  },
  {
    name: 'Signature',
    FormikKey: 'signature',
  },
  {
    name: 'Height',
    FormikKey: 'height_ft', // Assuming height is stored in feet & inches
  },
  {
    name: 'Weight',
    FormikKey: 'weight',
  },
  {
    name: 'Blood Pressure',
    FormikKey: 'systolic', // Assuming you store systolic & diastolic separately
  },
  {
    name: 'Blood Glucose',
    FormikKey: 'blood_glucose',
  },
  {
    name: 'A1C',
    FormikKey: 'alc',
  },
  {
    name: 'HDL Cholesterol',
    FormikKey: 'hdl',
  },
  {
    name: 'LDL Cholesterol',
    FormikKey: 'ldl',
  },
  {
    name: 'Total Cholesterol',
    FormikKey: 'total_cholesterol',
  },
  {
    name: 'Triglycerides',
    FormikKey: 'triglycerides',
  },
  {
    name: 'Waist Circumference',
    FormikKey: 'waist',
  },
];

export const DentalData = [
  { name: 'Healthcare Provider Name', FormikKey: 'first_name' },
  { name: 'Office Phone', FormikKey: 'office_phone' },
  { name: 'Email', FormikKey: 'email' },
  { name: 'Signature', FormikKey: 'signature' },
  {
    name: 'Patient was seen on',
    FormikKeys: ['visit_date', 'first_visit_date'], // Ensure these keys exist in formik.values
  },
  {
    name: 'Patient second visit date',
    FormikKeys: ['second_visit_date', 'visit_date'],
  },
  {
    name: 'Patient first visit date',
    FormikKeys: ['first_visit_date', 'visit_date'],
  },
];

export const getBioDataFields = (formikValues: any) => {
  return [
    {
      name: 'Height',
      FormikKey: formikValues?.height_ft || formikValues?.height_in,
    },
    {
      name: 'Weight',
      FormikKey: formikValues?.weight,
    },
    {
      name: 'Blood Pressure',
      FormikKey: formikValues?.systolic,
    },
    {
      name: 'Blood Pressure',
      FormikKey: formikValues?.diastolic,
    },
    {
      name: 'Blood Glucose',
      FormikKey: formikValues?.blood_glucose,
      otherField: [
        {
          value: 'A1C',
          FormikKey: formikValues?.alc,
        },
        {
          value: 'Test Type',
          FormikKey: formikValues?.test_type?.title,
        },
      ],
    },
    {
      name: 'H D L Cholesterol',
      FormikKey: formikValues?.hdl,
    },
    {
      name: 'LDL Cholesterol',
      FormikKey: formikValues?.ldl,
    },
    {
      name: 'Total Cholesterol',
      FormikKey: formikValues?.total_cholesterol,
    },
    {
      name: 'Triglycerides',
      FormikKey: formikValues?.triglycerides,
    },
    {
      name: 'Waist Circumference',
      FormikKey: formikValues?.waist,
    },
  ];
};

// Rest of the utility functions remain the same
export const isFormikKeyEmpty = (item: any): boolean => {
  return (
    !item?.FormikKey &&
    (!item?.otherField ||
      _every(item?.otherField, (subItem) => !subItem?.FormikKey))
  );
};

export const filterBioData = (formFields: any, referenceData: any) => {
  return _filter(formFields, (item) =>
    _some(
      referenceData,
      (listItem) =>
        listItem?.value === item?.name ||
        (listItem?.otherField &&
          _some(
            listItem?.otherField,
            (subItem) => subItem?.value === item?.name
          ))
    )
  );
};

export const validateBioMetricFields = (filteredBioData: any) => {
  const isHeightNull = _some(
    filteredBioData,
    (item) => item?.name === 'Height' && !item?.FormikKey
  );

  const isWeightNull = _some(
    filteredBioData,
    (item) => item?.name === 'Weight' && !item?.FormikKey
  );

  return {
    allFormikKeysEmpty: _every(filteredBioData, isFormikKeyEmpty),
    checkHeightWeight:
      isHeightNull &&
      isWeightNull &&
      _some(filteredBioData, (item) => item?.FormikKey !== null),
    isHeightNull,
    isWeightNull,
  };
};
export const ThankYouPopUp = ({
  openModal,
  setOpenModal,
  setActiveStep,
  activeStep,
  loading,
}: any) => {
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  return (
    <ModalStyled
      backgroundColor='#EBF3F3'
      open={openModal}
      onClose={() => setOpenModal(false)}
      closeButton={false}
      width={800}
      height={isMobile ? '100%' : 'auto'}
    >
      <Box
        sx={{ backgroundColor: '#EBF3F3', padding: '14px' }}
        alignItems='center'
        display='flex'
        justifyContent='center'
        flexDirection='column'
      >
        <Stack alignItems='center' justifyContent='center'>
          <Image
            src={`/images/auth/logo.svg`}
            width={isMobile ? 144 : 191}
            height={isMobile ? 27 : 41}
            alt='Zomo health logo'
          />
          <Typography
            color='#000'
            fontSize='1rem'
            fontWeight={500}
            textAlign='center'
            mt={3}
            mb={3}
          >
            Thank you. The Form Has Been Submitted.
          </Typography>
          <Box
            display='flex'
            textAlign='center'
            maxWidth={isMobile ? '300px' : '450px'}
            height='auto'
          >
            <MedicalPrescription_bro
              width={isMobile ? 300 : 450}
              height={isMobile ? 300 : 450}
            />
          </Box>

          <Box mt={6} textAlign={'center'}>
            <Button
              type={BUTTON_TYPE.BUTTON}
              loading={loading}
              text='OK'
              width={90}
              height={30}
              onClick={() => setOpenModal(false)}
            />
          </Box>
        </Stack>
      </Box>
    </ModalStyled>
  );
};

export const formatDateInSession = (date: any, save?: boolean) =>
  date
    ? save
      ? moment(date)
      : moment(date).format(DATE_FORMATE.YYYY_MM_DD)
    : NULL;

export const setDataBeforeRefresh = (data: any, save?: boolean) => {
  return {
    ...data,
    visit_date: formatDateInSession(data?.visit_date, save),
    first_visit_date: formatDateInSession(data?.first_visit_date, save),
    second_visit_date: formatDateInSession(data?.second_visit_date, save),
    visit_date_optometrist: formatDateInSession(
      data?.visit_date_optometrist,
      save
    ),
    physician_date: formatDateInSession(data?.physician_date, save),
    date: formatDateInSession(data?.date, save),
  };
};
