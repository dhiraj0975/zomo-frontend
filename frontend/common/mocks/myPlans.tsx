export const modulesList = [
  { id: 0, name: 'Custom' },
  { id: 1, name: 'Event', groupBy: 'select_status' },
  { id: 2, name: 'EHA' },
  {
    id: 3,
    name: 'Age/Gender Appropriate Preventive Screening',
  },
  { id: 4, name: 'Challenge' },
  { id: 5, name: 'Quicklink' },
  { id: 6, name: 'Quiz' },
  { id: 7, name: 'HRA' },
  { id: 8, name: 'Biometric' },
  {
    id: 9,
    name: 'Emotional Well-Being',
  },
];

const baseQuizOptions = [
  { name: 'On score', value: 0 },
  { name: 'Pass', value: 1 },
  { name: 'Fail', value: 2 },
];

export const myPlans = {
  requirementBasedOn: [
    { name: 'Range', value: 0 },
    { name: 'Less Than', value: 1 },
    { name: 'Greater Than', value: 2 },
    { name: 'Custom Completion', value: 3 },
  ],
  optometristFormBasedOn: [
    { name: 'User Online form', value: 0 },
    { name: 'Custom Completion', value: 3 },
  ],
  foodTrackerBasedOn: [
    { name: 'Number Of Entry', value: 1 },
    { name: 'Number of days', value: 2 },
  ],
  frequencyBasedOn: [
    { name: 'Unlimited', value: 0 },
    { name: 'Daily', value: 1 },
    { name: 'Monthly', value: 2 },
    { name: 'Yearly', value: 3 },
    { name: 'Custom Completion', value: 4 },
  ],
  preventiveCareBasesOn: [
    { name: 'Tobacco', value: 0 },
    { name: 'Non-tobacco', value: 1 },
    { name: 'Custom Completion', value: 3 },
  ],
  baseType: [
    { name: 'Amount of unit', value: 0 },
    { name: 'Number of entry', value: 1 },
    { name: 'Number of days', value: 2 },
  ],
  commonActivity: [
    { name: 'Auto', value: 0 },
    { name: 'Custom Completion', value: 3 },
  ],
  displayType: [
    { name: 'In Popup', value: 0 },
    { name: 'In Page', value: 1 },
  ],
  basedOnHealthPlan: [
    { name: 'Yes', value: 1 },
    { name: 'No', value: 0 },
  ],
  eventActivity: [
    { name: 'On Join', value: 0 },
    { name: 'On Atten', value: 1 },
    { name: 'Custom Completion', value: 3 },
  ],
  eventReBasedOn: [
    { name: 'On Join', value: 0 },
    { name: 'On Atten', value: 1 },
    { name: 'Custom Completion', value: 2 },
  ],
  commonHealthBasedOn: [
    { name: 'Low', value: 0 },
    { name: 'Medium', value: 1 },
    { name: 'High', value: 2 },
    { name: 'Custom Completion', value: 3 },
  ],
  commonBasedOn: [
    { name: 'Auto', value: 0 },
    { name: 'Custom Completion', value: 1 },
  ],
  linkType: [
    { name: 'External', value: 0 },
    { name: 'Internal', value: 1 },
  ],
  gender: [
    { name: 'All', value: 0 },
    { name: 'Male', value: 1 },
    { name: 'Female', value: 2 },
    { name: 'Others', value: 3 },
  ],
  age: [
    { name: 'All', value: 0 },
    { name: 'Custom', value: 1 },
  ],
  ageOptions: [
    { name: 'Equal To', value: 0 },
    { name: 'Greater Than', value: 1 },
    { name: 'Greater Than OR Equal To', value: 2 },
    { name: 'Less Than', value: 3 },
    { name: 'Less Than OR Equal To', value: 4 },
    { name: 'Range', value: 5 },
  ],
  uploadType: [
    { name: 'Add image', value: 0 },
    { name: 'Add notes', value: 1 },
  ],
  progress: [
    { name: 'Overall', value: 0 },
    { name: 'Loss', value: 1 },
    { name: 'Gain', value: 2 },
  ],
  basedOn: [
    { name: 'Range', value: 0 },
    { name: 'Less Than Equal To', value: 1 },
    { name: 'Greater Than Equal To', value: 2 },
  ],
  progressRange: [
    { name: 'All', value: 0 },
    { name: 'Past 12 months', value: 1 },
    { name: 'Custom date range', value: 2 },
  ],
  hraBasedOn: [
    { name: 'Low', value: 0 },
    { name: 'Mod', value: 1 },
    { name: 'High', value: 2 },
  ],
  tobaccoBasedOn: [
    { name: 'Tobacco user', value: 0 },
    { name: 'Non-tobacco user', value: 1 },
    { name: 'Tobacco user participating in a tobacco cessation', value: 2 },
  ],
  physicianBasedOn1: [
    { name: 'User online form', value: 0 },
    { name: 'Physician form', value: 1 },
    { name: 'Custom Completion', value: 3 },
  ],
  physicianBasedOn: [
    { name: 'All', value: 0 },
    { name: 'User online form', value: 1 },
    { name: 'Physician upload', value: 2 },
    { name: 'Admin upload', value: 3 },
    { name: 'User upload', value: 4 },
  ],
  eventBasedOn: [
    { name: 'On join', value: 0 },
    { name: 'On Atten', value: 1 },
  ],
  quizBasedOn: baseQuizOptions,
  quizReBasedOn: [...baseQuizOptions, { name: 'Custom Completion', value: 3 }],
  assignPlan: {
    customActivity: [
      { name: 'All', value: 0 },
      { name: 'Consider all days within each month', value: 1 },
      { name: 'Consider all days within each week', value: 2 },
      { name: 'Consider consecutive number of days', value: 3 },
    ],
    basedOn: [
      { name: 'Activity Days', value: 0 },
      { name: 'Custom Date', value: 1 },
      { name: 'End Date', value: 2 },
      { name: 'Activity Frequency', value: 3 },
    ],
    frequencyBasedOn: [
      { name: 'Daily', value: 0 },
      { name: 'Weekly', value: 1 },
      { name: 'Monthly', value: 2 },
      { name: 'Quarterly', value: 3 },
      { name: 'Yearly', value: 4 },
    ],
    completionBasedOn: [
      { name: 'Join Date', value: 0 },
      { name: 'Custom Date Range', value: 1 },
    ],
    displayBlock: [
      { name: 'Yes', value: 1 },
      { name: 'No', value: 0 },
    ],
    displayPlanTo: [
      { name: 'Based On Business Rule', value: 0 },
      { name: 'All Users', value: 1 },
    ],
    displayPlanToHealth: [
      { name: 'All Users', value: 0 },
      { name: 'Based on Online Health Assessment', value: 1 },
    ],
    displayPlanToHealthSource: [
      { name: 'Partial Data', value: 0 },
      { name: 'Complete Data', value: 1 },
    ],
    activityCompletionForPlan: [
      { name: 'All', value: 0 },
      { name: 'Custom Completion', value: 1 },
    ],
    joinPlanBasedOn: [
      { name: 'User Join', value: 0 },
      { name: 'Auto Join', value: 1 },
    ],
    andOr: [
      { name: 'AND', value: 0 },
      { name: 'OR', value: 1 },
    ],
    progressRange: [
      { name: 'All Data', value: 0 },
      { name: 'Current Year', value: 1 },
      { name: 'Date range', value: 2 },
      { name: 'Before Date', value: 3 },
      { name: 'After Date', value: 4 },
    ],
  },
};
