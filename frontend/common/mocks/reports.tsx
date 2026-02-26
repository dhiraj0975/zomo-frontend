// Utils
import { POSSIBLE_TYPE } from '../constants/defaults';

export const biometricReportCheckList = {
  selectAccess: [
    { name: 'Year', value: 1 },
    { name: 'Date Range', value: 0 },
  ],
};

export const reportOptions = [
  { id: '', name: 'all', label: 'All' },
  {
    id: 20,
    name: 'campaignannual',
    label: 'Annual Cohort',
  },
  { id: 7, name: 'billboard', label: 'Billboards' },
  { id: 16, name: 'biometrics', label: 'Biometrics' },
  { id: 3, name: 'challenge', label: 'Challenge' },
  { id: 4, name: 'covid19', label: 'COVID19' },
  {
    id: 14,
    name: 'engagementcomparison',
    label: 'Engagement Comparison',
  },
  { id: 12, name: 'emotionalwellbeing', label: 'Emotional Well-Being' },
  { id: 8, name: 'event', label: 'Event' },
  { id: 6, name: 'fitnessvideo', label: 'Fitness Video' },
  { id: 9, name: 'health', label: 'Health' },
  { id: 1, name: 'incentive', label: 'Incentive' },
  { id: 2, name: 'myplan', label: 'My Plan' },
  { id: 15, name: 'reimbursement', label: 'Reimbursements' },
  { id: 13, name: 'survey', label: 'Survey' },
  { id: 5, name: 'quicklink', label: 'Quicklink' },
  { id: 11, name: 'quiz', label: 'Quiz' },
  { id: 10, name: 'activity', label: 'Tracker Activity' },
];

export const frequencyTypeOptions = [
  { id: '', name: 'All' },
  { id: 1, name: 'Daily' },
  { id: 2, name: 'Weekly' },
  { id: 3, name: 'Bi-Weekly' },
  { id: 4, name: 'Monthly' },
  { id: 5, name: 'Yearly' },
];

export const selectFrequencyRadio = [
  { name: 'Daily', value: 0 },
  { name: 'Weekly', value: 1 },
  { name: 'Monthly', value: 2 },
  { name: 'Yearly', value: 3 },
  { name: 'Upon Login', value: 4 },
];

export const reportSearchByStatusOptions = [
  { id: 'all', name: 'All' },
  { id: 1, name: 'Active' },
  { id: 0, name: 'De-active' },
];

export const reportModuleCheckList = {
  covidReportOptions: [
    { id: 1, title: 'All' },
    { id: 2, title: 'Participants' },
    { id: 3, title: 'Non-Participants' },
  ],
  vaccinatedOptions: [
    { id: 0, title: 'All' },
    { id: 1, title: 'Vaccinated' },
    { id: 2, title: 'Not-vaccinated' },
  ],
  eligibleOptions: [
    { id: 1, title: 'Yes' },
    { id: 2, title: 'No' },
  ],
  onHealthPlan: [
    { id: 'both', title: 'All' },
    { id: 'Yes', title: 'Yes' },
    { id: 'No', title: 'No' },
  ],
  userType: [
    { id: '', title: 'All' },
    { id: 2, title: 'Employee' },
    { id: 16, title: 'Spouse' },
  ],
  commonReportType: [
    { id: 'DR', title: 'Engagement Master' },
    { id: 'QR', title: 'Incentive Qualification' },
    { id: 'OR', title: 'Achievable Opportunity List' },
    { id: 'NR', title: 'Non-Participant' },
  ],
  challengeStatus: [
    { id: 2, title: 'All Challenge' },
    { id: 1, title: 'Active Challenge' },
    { id: 0, title: 'Inactive Challenge' },
  ],
  challengeType: [
    { id: 'H', title: 'Healthy Habits' },
    { id: 'A', title: 'Activity Challenge' },
    { id: 'B', title: 'Biometric Challenge' },
    { id: 'R', title: 'Recipe Challenge' },
    { id: 'E', title: 'External Link Challenge' },
  ],
  selectAccess: [
    { name: 'Logged In', value: 1 },
    { name: 'Not Logged In', value: 2 },
  ],
  biometricSelectAccess: [
    { name: 'Year', value: 1 },
    { name: 'Date Range', value: 0 },
  ],
  loginType: [
    { name: 'Overall', value: 1 },
    { name: 'First Time', value: 2 },
  ],
  terminatedUser: [
    { name: 'Include', value: 1 },
    { name: 'Exclude', value: 2 },
  ],
  accessType: [
    { name: 'All', value: 1 },
    { name: 'From Date', value: 2 },
    { name: 'Date Range', value: 3 },
  ],
  platformType: [
    { name: 'All', value: 0 },
    { name: 'Android', value: 1 },
    { name: 'IOS', value: 2 },
  ],
  frequency: [
    { name: 'Daily', value: 1 },
    { name: 'Weekly', value: 2 },
    { name: 'Bi-weekly', value: 3 },
    { name: 'Monthly', value: 4 },
    { name: 'Yearly', value: 5 },
  ],
  monthly: [
    { name: 'Date Basis', value: 1 },
    { name: 'Day Basis', value: 2 },
  ],
  deviceType: [
    { name: 'Both', value: 2 },
    { name: 'Desktop Only', value: 0 },
    { name: 'App Only', value: 1 },
  ],
  eventType: [
    { name: 'Internal', value: 0 },
    { name: 'External (With External Link)', value: 2 },
    { name: 'Register without selecting a specific date and time', value: 3 },
  ],
  dataSource: [
    { key: 1, name: 'User Data (Input by users directly)', isCheck: 0 },
    { key: 2, name: 'Admin Data (Input by administrators)', isCheck: 0 },
    {
      key: 3,
      name: 'Physician Data (Input by physicians directly)',
      isCheck: 0,
    },
  ],
  biometricDataSource: [
    {
      id: 1,
      title: 'Physician entered',
      key: 'physician_entered',
      isChecked: false,
      items: [
        {
          id: 11,
          title: 'Physician Web Entry Form Public',
          key: 'source_option_physician',
          isChecked: false,
        },
        {
          id: 12,
          title: 'Credentialed (logged into physician site)',
          key: 'source_option_physician',
          isChecked: false,
        },
      ],
    },
    {
      id: 2,
      title: 'User entered',
      key: 'user_entered',
      isChecked: false,
      items: [
        { id: 13, title: 'HRA', key: 'source_option_user', isChecked: false },
        {
          id: 14,
          title: 'Biometric Tracker',
          key: 'source_option_user',
          isChecked: false,
        },
        {
          id: 15,
          title: 'Online Physician Form User Entry',
          key: 'source_option_user',
          isChecked: false,
        },
      ],
    },
    { id: 3, title: 'Admin entered', key: 'admin_entered', isChecked: false },
  ],
  displayData: [
    { name: 'Last set of data', value: 0 },
    { name: 'All user data', value: 1 },
  ],
  reportModuleOptions: [
    { id: 4, name: 'covid19', label: 'Covid19' },
    { id: 5, name: 'quicklink', label: 'Quicklink' },
    { id: 6, name: 'fitnessvideo', label: 'Fitness Video' },
    { id: 10, name: 'activity', label: 'Activity' },
    { id: 12, name: 'emotionalwellbeing', label: 'Emotional Well-being' },
    { id: 13, name: 'survey', label: 'Survey' },
    { id: 15, name: 'reimbursement', label: 'Reimbursements' },
  ],
  frequencyRadio: [
    { name: 'Daily', value: 1 },
    { name: 'Weekly', value: 2 },
    { name: 'Bi-weekly', value: 3 },
    { name: 'Monthly', value: 4 },
    { name: 'Yearly', value: 5 },
  ],
  monthlyBasisRadio: [
    { name: 'Date Basis', value: 1 },
    { name: 'Day Basis', value: 2 },
  ],
  reportTypeOptions: [
    { id: 'DR', title: 'Engagement Master' },
    { id: 'QR', title: 'Incentive Qualification' },
    { id: 'OR', title: 'Achievable Opportunity List' },
    { id: 'NR', title: 'Non-Participant' },
  ],
  terminatedUserRadio: [
    { name: 'Include', value: 1 },
    { name: 'Exclude', value: 2 },
  ],
  challengeStatusOptions: [
    { id: 2, title: 'All Challenge' },
    { id: 1, title: 'Active Challenge' },
    { id: 0, title: 'Inactive Challenge' },
  ],
  challengeTypeOptions: [
    { id: 'H', title: 'Healthy Habits' },
    { id: 'A', title: 'Activity Challenge' },
    { id: 'B', title: 'Biometric Challenge' },
    { id: 'R', title: 'Recipe Challenge' },
  ],
  deviceTypeRadio: [
    { name: 'Both', value: 2 },
    { name: 'Desktop Only', value: 0 },
    { name: ' App Only', value: 1 },
  ],
  eventTypeRadio: [
    { name: 'Internal', value: 0 },
    { name: 'External (With External Link)', value: 2 },
    { name: 'Register without selecting a specific date and time', value: 3 },
  ],
  dataSourcOptionsCheck: [
    { key: 1, name: 'User Data (Input by users directly)', isCheck: 0 },
    { key: 2, name: 'Admin Data (Input by administrators)', isCheck: 0 },
    {
      key: 3,
      name: 'Physician Data (Input by physicians directly)',
      isCheck: 0,
    },
  ],
  HRAStatusOptions: [
    { id: 1, title: 'Partial Data' },
    { id: 2, title: 'Complete Data' },
  ],
  userTypeReportOptions: [
    { id: '', title: 'All' },
    { id: 2, title: 'Employee' },
    { id: 16, title: 'Spouse' },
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
  commonReport: [
    { key: 1, name: 'User Data (Input by users directly)', isCheck: 0 },
    { key: 2, name: 'Admin Data (Input by administrators)', isCheck: 0 },
    {
      key: 3,
      name: 'Physician Data (Input by physicians directly)',
      isCheck: 0,
    },
  ],
};
