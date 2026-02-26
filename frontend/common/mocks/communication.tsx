export const communicationCheckList = {
  source: [
    { name: 'Global', value: 0 },
    { name: 'Organization Specific', value: 1 },
  ],
  sourceWith: [
    { name: 'With Sheet Upload', value: 0 },
    { name: 'With Organizations', value: 1 },
  ],
  onHealthPlan: [
    { name: 'All', value: 2 },
    { name: 'Yes', value: 1 },
    { name: 'No', value: 0 },
  ],
  gender: [
    { name: 'All', value: 'all' },
    { name: 'Male', value: 'm' },
    { name: 'Female', value: 'f' },
    { name: 'Others', value: 'o' },
  ],
  terminatedUsers: [
    { name: 'Include', value: 0 },
    { name: 'Exclude', value: 1 },
  ],
  terminatedUserRadio: [
    { name: 'Include', value: 1 },
    { name: 'Exclude', value: 2 },
  ],
  eligibilityList: [
    { id: 7, name: 'User' },
    { id: 3, name: 'Eligible Users' },
    { id: 4, name: 'Not Eligible Users' },
  ],
  templateTypeList: [
    { id: 1, title: 'Regular' },
    { id: 2, title: 'System Messages' },
    { id: 3, title: 'Challenge' },
    { id: 7, title: 'Common Challenge' },
    { id: 4, title: 'Incentive' },
    { id: 5, title: 'Quiz' },
    { id: 6, title: 'Event' },
  ],
  typeList: [
    { id: 1, title: 'Org Specific' },
    { id: 0, title: 'Global' },
  ],
  statusList: [
    { id: 1, title: 'Active' },
    { id: 0, title: 'De-active' },
  ],
  incentiveDetailsRadio: [
    { name: 'Information', value: 0 },
    { name: 'Participation Summary', value: 1 },
    { name: 'Incentive Ranking', value: 2 },
  ],
  campaignStatusList: [
    { id: 0, title: 'Pending' },
    { id: 1, title: 'In Progress' },
    { id: 2, title: 'Complete' },
    { id: 4, title: 'Draft' },
    { id: 7, title: 'Get in approval' },
    { id: 6, title: 'Rejected' },
    { id: 3, title: 'Pause' },
  ],
};
