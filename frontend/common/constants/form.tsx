// Data Manager Form Steps
export const DATA_MANAGER_FORM_SUBMITTED_STEP = ['Id', 'Enter', 'Done'];

// Data Manager Form IDs
export const DATA_MANAGER_FORM_ID = {
  PHYSICIAN_VISIT_FORM: 1,
  DENTAL_VISIT_FORM: 2,
  OPTOMETRY_OPHTHALMOLOGY_VISIT_FORM: 3,
  TOBACCO_AFFIDAVIT_FORM: 4,
  BIOMETRIC_SCREENING_FORM: 5,
  AGE_GENDER_PREVENTIVE_SCREENING_FORM: 6,
};

// Defines the text for the Data Manager Form check list, which includes confirmation of healthcare provider status and patient consent.
export const DATA_MANAGER_FORM_CHECK_LIST_TEXT = [
  'I Confirm That I Am A Healthcare Provider And My Patient Has Completed A Preventative Visit Between',
  'My Patient Has Provided A Signed HIPAA Release Of Health Information.',
];

// Data Manager Form Step Types
export const DATA_MANAGER_FORM_STEP_TYPE: any = {
  0: 'signature',
  1: 'biometric',
  2: 'age',
  3: 'tobacco',
  4: 'dental',
  5: 'optometrists',
  6: 'tobacco-affidavit',
  7: 'confirm',
  8: 'dental-confirm',
  9: 'optometrists-confirm',
};

// Defines the types of biometric data that can be collected in the form.
export const TEST_TYPE = [
  { id: 1, title: 'Random' },
  { id: 2, title: 'Fasting' },
];

// Defines the options for height in feet, allowing for a range of heights from 0 to 8 feet.
export const HEIGHT_FOOT = [
  { id: 0, title: '0 ft' },
  { id: 1, title: '1 ft' },
  { id: 2, title: '2 ft' },
  { id: 3, title: '3 ft' },
  { id: 4, title: '4 ft' },
  { id: 5, title: '5 ft' },
  { id: 6, title: '6 ft' },
  { id: 7, title: '7 ft' },
  { id: 8, title: '8 ft' },
];

// Defines the options for height in inches, allowing for more precise measurements.
export const HEIGHT_INCH = [
  { id: '0.25', title: '0.25 in' },
  { id: '0.50', title: '0.50 in' },
  { id: '0.75', title: '0.75 in' },
  { id: '1.00', title: '1.00 in' },
  { id: '1.25', title: '1.25 in' },
  { id: '1.50', title: '1.50 in' },
  { id: '1.75', title: '1.75 in' },
  { id: '2.00', title: '2.00 in' },
  { id: '2.25', title: '2.25 in' },
  { id: '2.50', title: '2.50 in' },
  { id: '2.75', title: '2.75 in' },
  { id: '3.00', title: '3.00 in' },
  { id: '3.25', title: '3.25 in' },
  { id: '3.50', title: '3.50 in' },
  { id: '3.75', title: '3.75 in' },
  { id: '4.00', title: '4.00 in' },
  { id: '4.25', title: '4.25 in' },
  { id: '4.50', title: '4.50 in' },
  { id: '4.75', title: '4.75 in' },
  { id: '5.00', title: '5.00 in' },
  { id: '5.25', title: '5.25 in' },
  { id: '5.50', title: '5.50 in' },
  { id: '5.75', title: '5.75 in' },
  { id: '6.00', title: '6.00 in' },
  { id: '6.25', title: '6.25 in' },
  { id: '6.50', title: '6.50 in' },
  { id: '6.75', title: '6.75 in' },
  { id: '7.00', title: '7.00 in' },
  { id: '7.25', title: '7.25 in' },
  { id: '7.50', title: '7.50 in' },
  { id: '7.75', title: '7.75 in' },
  { id: '8.00', title: '8.00 in' },
  { id: '8.25', title: '8.25 in' },
  { id: '8.50', title: '8.50 in' },
  { id: '8.75', title: '8.75 in' },
  { id: '9.00', title: '9.00 in' },
  { id: '9.25', title: '9.25 in' },
  { id: '9.50', title: '9.50 in' },
  { id: '9.75', title: '9.75 in' },
  { id: '10.00', title: '10.00 in' },
  { id: '10.25', title: '10.25 in' },
  { id: '10.50', title: '10.50 in' },
  { id: '10.75', title: '10.75 in' },
  { id: '11.00', title: '11.00 in' },
  { id: '11.25', title: '11.25 in' },
  { id: '11.50', title: '11.50 in' },
  { id: '11.75', title: '11.75 in' },
];

// Defines the types of assessments that can be collected in the form.
export const ASSESSMENT_TEXT_TYPE = [
  'Current Health',
  'Prevention',
  'Nutrition',
  'Exercise',
  'Emotional Health',
];

// Defines the types of biometric data that can be collected in the form.
export const BIOMETRICS_TEXT_TYPE = [
  'Glucose',
  'Body Pressure Systolic',
  'Blood Pressure Diastolic',
  'BMI',
  'Total Cholesterol',
  'LDL Cholesterol',
  'HDL Cholesterol- Men',
  'HDL Cholesterol- Women',
  'Tryglicerides',
  'A1C',
];
