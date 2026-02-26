export const errorCodeImportHealthDataList = [
  {
    errorCode: 1001,
    field: 'Organization ID',
    descriptions: [
      'This field cannot be left blank.',
      ' Enter a valid Organization ID, the provided entry does not match any current Organization.',
    ],
  },
  {
    errorCode: 1002,
    field: 'First Name',
    descriptions: [
      'This field cannot be left blank.',
      ' This field must be alphanumeric.',
    ],
  },
  {
    errorCode: 1003,
    field: 'Last Name',
    descriptions: [
      'This field cannot be left blank.',
      ' This field must be alphanumeric.',
    ],
  },
  {
    errorCode: 1004,
    field: 'Birth Date',
    descriptions: [
      'This field cannot be left blank.',
      ' Enter a valid date in MM-DD-YYYY or MMDDYYYY or MM/DD/YYYY format.',
      ' User must be over 18 years old.',
    ],
  },
  {
    errorCode: 1005,
    field: 'Gender',
    descriptions: [
      'This field cannot be left blank.',
      ' Enter valid gender format (Like: M / F / m / f / Male / Female / o / Other).',
    ],
  },
  {
    errorCode: 1006,
    field: 'Email',
    descriptions: [
      'This field cannot be left blank.',
      ' Provide a valid email address.',
      ' This email address is already associated with another account.',
    ],
  },
  {
    errorCode: 1012,
    field:
      'First Name/Last Name/Birth Date OR Email/Birth Date OR SSN/Birth Date',
    descriptions: [
      'This field cannot be left blank.',
      ' IF User ID is not there then the site checks the First Name/Last Name/Birth Date first then if it did not find a user then it checks Email/Birth Date then even if it did not find then it checks SSN/Birth Date.',
    ],
  },
  {
    errorCode: 1013,
    field: 'User ID',
    descriptions: [
      'Enter a valid user id, the provided entry does not match any current user.',
    ],
  },
  {
    errorCode: 1014,
    field: 'Physician ID',
    descriptions: [
      'Enter a valid physician id, the provided entry does not match any current physician.',
    ],
  },
  {
    errorCode: 1017,
    field: 'Physician First Name',
    descriptions: ['This field must be alphanumeric.'],
  },
  {
    errorCode: 1018,
    field: 'Physician Last Name',
    descriptions: ['This field must be alphanumeric.'],
  },
  {
    errorCode: 1019,
    field: 'Physician Email',
    descriptions: [
      'Provide a valid email address.',
      ' This email address is already associated with another account.',
    ],
  },
  {
    errorCode: 1020,
    field: 'Office Phone',
    descriptions: [
      'Enter a valid phone number in XXX-XXX-XXXX or (XXX)-XXX-XXXX or 1-XXX-XXX-XXXX or 1(XXX)-XXX-XXXX.',
    ],
  },
  {
    errorCode: 1021,
    field: 'Random/Fasting',
    descriptions: ['Please enter Glucose value, if this field is enetered.'],
  },
  {
    errorCode: 1022,
    field: 'Weight',
    descriptions: [
      'Please enter numeric value.',
      ' Weight range is between 0 to 999.',
    ],
  },
  {
    errorCode: 1023,
    field: 'Blood Pressure',
    descriptions: ['Please enter both Systolic and Diastolic values.'],
  },
  {
    errorCode: 1024,
    field: 'Blood Pressure - Systolic',
    descriptions: [
      'Please enter numeric value.',
      ' BP systolic range is between 10 to 300.',
    ],
  },
  {
    errorCode: 1025,
    field: 'Blood Pressure - Diastolic',
    descriptions: [
      'Please enter numeric value.',
      ' BP systolic range is between 10 to 300.',
    ],
  },
  {
    errorCode: 1026,
    field: 'Glucose',
    descriptions: [
      'Please enter numeric value.',
      ' Blood Glucose range is between 10 to 2500.',
    ],
  },
  {
    errorCode: 1027,
    field: 'A1C',
    descriptions: [
      'Please enter numeric value.',
      ' A1C range is between 1 to 15.',
    ],
  },
  {
    errorCode: 1028,
    field: 'HDL Cholesterol',
    descriptions: [
      'Please enter numeric value.',
      ' HDL Cholesterol range is between 10 to 500.',
    ],
  },
  {
    errorCode: 1029,
    field: 'LDL Cholesterol',
    descriptions: [
      'Please enter numeric value.',
      ' LDL Cholesterol range is between 10 to 500.',
    ],
  },
  {
    errorCode: 1030,
    field: 'Total Cholesterol',
    descriptions: [
      'Please enter numeric value.',
      ' Total Cholesterol range is between 10 to 1000.',
    ],
  },
  {
    errorCode: 1031,
    field: 'Triglycerides',
    descriptions: [
      'Please enter numeric value.',
      ' Triglycerides range is between 10 to 1000.',
    ],
  },
  {
    errorCode: 1032,
    field: 'Date PF Received',
    descriptions: [
      'Enter a valid date in MM-DD-YYYY or MMDDYYYY or MM/DD/YYYY format.',
    ],
  },
  {
    errorCode: 1033,
    field: 'Biometrics',
    descriptions: [
      'Check physician type should be valid means physician is not dental and not optometrist.',
    ],
  },
  {
    errorCode: 1034,
    field: 'Dentist ID',
    descriptions: [
      'Enter a valid dentist id, the provided entry does not match any current dentist.',
    ],
  },
  {
    errorCode: 1037,
    field: 'Dentist First Name',
    descriptions: ['This field must be alphanumeric.'],
  },
  {
    errorCode: 1038,
    field: 'Dentist Last Name',
    descriptions: ['This field must be alphanumeric.'],
  },
  {
    errorCode: 1039,
    field: 'Dentist Email',
    descriptions: [
      'Provide a valid email address.',
      ' This email address is already associated with another account.',
    ],
  },
  {
    errorCode: 1040,
    field: 'Office Phone',
    descriptions: [
      'Enter a valid phone number in XXX-XXX-XXXX or (XXX)-XXX-XXXX or 1-XXX-XXX-XXXX or 1(XXX)-XXX-XXXX.',
    ],
  },
  {
    errorCode: 1041,
    field: 'Date DF Received',
    descriptions: [
      'Enter a valid date in MM-DD-YYYY or MMDDYYYY or MM/DD/YYYY format.',
    ],
  },
  {
    errorCode: 1044,
    field: 'Optometrist ID',
    descriptions: [
      'Enter a valid optometrist id, the provided entry does not match any current optometrist.',
    ],
  },
  {
    errorCode: 1047,
    field: 'Optometrist First Name',
    descriptions: ['This field must be alphanumeric.'],
  },
  {
    errorCode: 1048,
    field: 'Optometrist Last Name',
    descriptions: ['This field must be alphanumeric.'],
  },
  {
    errorCode: 1049,
    field: 'Optometrist Email',
    descriptions: [
      'Provide a valid email address.',
      ' This email address is already associated with another account.',
    ],
  },
  {
    errorCode: 1050,
    field: 'Office Phone',
    descriptions: [
      'Enter a valid phone number in XXX-XXX-XXXX or (XXX)-XXX-XXXX or 1-XXX-XXX-XXXX or 1(XXX)-XXX-XXXX.',
    ],
  },
  {
    errorCode: 1051,
    field: 'Date OVF Received',
    descriptions: [
      'Enter a valid date in MM-DD-YYYY or MMDDYYYY or MM/DD/YYYY format.',
    ],
  },
  {
    errorCode: 1056,
    field: 'Duplicate Dental',
    descriptions: [
      'Maximum two times dental get entry for one User / One day one entry.',
    ],
  },
  {
    errorCode: 1057,
    field: 'Duplicate Optometrist',
    descriptions: [
      'Maximum two times optometrist get entry for one User / One day one entry.',
    ],
  },
  {
    errorCode: 1058,
    field: 'Social Security Number',
    descriptions: [
      'Enter a valid format XXX-XX-XXXX OR XXXXXXXXX.',
      ' This SSN is already associated with another account.',
      ' Only Numbers are allowed.',
    ],
  },
  {
    errorCode: 1060,
    field: 'Height',
    descriptions: [
      'Please enter numeric value.',
      ' Height range is between 1 to 9.',
    ],
  },
  {
    errorCode: 1063,
    field: 'Social Security Number',
    descriptions: ['SSN is set as required by the Organization.'],
  },
  {
    errorCode: 1064,
    field: 'Employee ID',
    descriptions: ['Employee ID is set as required by the Organization.'],
  },
  {
    errorCode: 1073,
    field: 'Physician Program',
    descriptions: [
      'Physician Program is not activated for Users Organization.',
    ],
  },
  {
    errorCode: 1074,
    field: 'Dental Program',
    descriptions: ['Dental Program is not activated for Users Organization.'],
  },
  {
    errorCode: 1075,
    field: 'Optometrist Program',
    descriptions: [
      'Optometrist Program is not activated for Users Organization.',
    ],
  },
  {
    errorCode: 1076,
    field: 'Forminstruction Program',
    descriptions: ['No Program is not activated for Users Organization.'],
  },
];
