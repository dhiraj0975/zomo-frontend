// Utils
import { POSSIBLE_TYPE } from '../constants/defaults';

export const hraQuestionsList: any[] = [
  { id: 1, title: 'Current Health' },
  { id: 2, title: 'Prevention' },
  { id: 3, title: 'Nutrition' },
  { id: 4, title: 'Exercise' },
  { id: 5, title: 'Emotional Health' },
  { id: 6, title: 'Biometrics (optional)' },
];

export const hraQuestionTypeList = [
  { id: 0, name: 'Radio Button' },
  { id: 1, name: 'Checkboxes' },
  { id: 2, name: 'Dropdown' },
  { id: 3, name: 'Multi Dropdown (2)' },
];

export const hraQuestionShowToList = [
  { id: 0, name: 'Both' },
  { id: 1, name: 'Male' },
  { id: 2, name: 'Female' },
];

export const hraCheckList = {
  commonReport: [
    { key: 1, name: 'User Data (Input by users directly)', isCheck: 0 },
    { key: 2, name: 'Admin Data (Input by administrators)', isCheck: 0 },
    {
      key: 3,
      name: 'Physician Data (Input by physicians directly)',
      isCheck: 0,
    },
  ],
  commonQuestions: [
    { key: 'key_1', name: '(Note:- For compulsory Questions)', isCheck: 0 },
  ],
  emotionalHealth: [
    { key: 'key_1', name: '(Note:- For compulsory Questions)', isCheck: 1 },
    { key: 'key_2', name: 'Admin Data (Input by administrators)', isCheck: 0 },
    {
      key: 'key_3',
      name: 'Physician Data (Input by physicians directly)',
      isCheck: 0,
    },
  ],
  addQuestions: {
    optionType: [
      { name: 'Radio Buttons', value: 0 },
      { name: 'Checkboxes', value: 1 },
      { name: 'Dropdown', value: 2 },
      { name: 'Multiple Dropdowns(2)', value: 3 },
    ],
    showTo: [
      { name: 'Male', value: 1 },
      { name: 'Female', value: 2 },
      { name: 'Both', value: 0 },
    ],
    ageConsidered: [
      { name: POSSIBLE_TYPE.YES, value: 1 },
      { name: POSSIBLE_TYPE.NO, value: 0 },
    ],
    ageConditionOptions: [
      { name: 'Greater than', value: 1 },
      { name: 'Greater than or Equal to', value: 2 },
      { name: 'Less than', value: 3 },
      { name: 'Less than or Equal to', value: 4 },
      { name: 'Equal to', value: 5 },
    ],
  },
  terminatedUsers: [
    { name: 'Include', value: 1 },
    { name: 'Exclude', value: 2 },
  ],
  displayData: [
    { name: 'Last set of data', value: 0 },
    { name: 'All user data', value: 1 },
  ],
  medicalPlan: [
    { name: 'All', value: '' },
    { name: POSSIBLE_TYPE.YES, value: 'Yes' },
    { name: POSSIBLE_TYPE.NO, value: 'No' },
  ],
  gender: [
    { name: 'All', value: '' },
    { name: 'Male', value: 'm' },
    { name: 'Female', value: 'f' },
    { name: 'Other', value: 'o' },
  ],
  age: [
    { name: 'All', value: '' },
    { name: 'Equal To', value: 2 },
    { name: 'Greater Than', value: 3 },
    { name: 'Greater Than OR Equal To', value: 4 },
    { name: 'Less Than', value: 5 },
    { name: 'Less Than OR Equal To', value: 6 },
  ],
  frequency: [
    { name: 'Weekly', value: 1 },
    { name: 'Monthly', value: 2 },
    { name: 'Yearly', value: 3 },
    { name: 'Manual', value: 4 },
  ],
  uploadType: [
    { name: 'Partial Upload', value: 0 },
    { name: 'Full Upload', value: 1 },
  ],
};

export const ehaCheckList = {
  assessmentQuestionsType: [
    { id: 1, name: 'Question' },
    { id: 2, name: 'Heading Text' },
    { id: 3, name: 'Sub Heading Text' },
    { id: 4, name: 'Text' },
  ],
  assessmentQuestionsQueRadio: [
    { name: 'Radio', value: 0 },
    { name: 'Checkbox', value: 1 },
    { name: 'Dropdown', value: 2 },
    { name: 'Multiple Dropdown', value: 3 },
    { name: 'Blank Space', value: 4 },
  ],
  genderShowRadio: [
    { name: 'Both', value: 0 },
    { name: 'Male', value: 1 },
    { name: 'Female', value: 2 },
  ],
  ageConsiderRadio: [
    { name: 'Yes', value: 1 },
    { name: 'No', value: 0 },
  ],
  ageConditionRadio: [
    { name: 'Greater Than', value: 1 },
    { name: 'Greater Than or Equal to', value: 2 },
    { name: 'Less Than', value: 3 },
    { name: 'Less Than or Equal to', value: 4 },
    { name: 'Equal to', value: 5 },
  ],
  answerTypeOptions: [
    { id: 0, name: 'Equal to' },
    { id: 1, name: 'Greater than' },
    { id: 2, name: 'Greater than or Equal to' },
    { id: 3, name: 'Less than' },
    { id: 4, name: 'Less than or Equal to' },
    { id: 5, name: 'Range' },
  ],
  multipleDropdownOptions: [
    { id: 1, name: 'Dropdown No 1' },
    { id: 2, name: 'Dropdown No 2' },
  ],
  riskLevelList: [
    { id: 0, name: 'Low' },
    { id: 1, name: 'Medium' },
    { id: 2, name: 'High' },
    { id: 3, name: 'Moderate' },
    { id: 4, name: 'Very high' },
  ],
  resultTypeRadio: [
    { name: 'Other', value: 0 },
    { name: 'Readiness Results', value: 1 },
    { name: 'Confidence Results', value: 3 },
    { name: 'Tobacco/Vaping', value: 2 },
  ],
  resultRiskList: [
    { id: 0, name: '5 Options' },
    { id: 1, name: '3 Options' },
    { id: 2, name: '2 Options' },
  ],
};
