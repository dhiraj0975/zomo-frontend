// Utils
import { POSSIBLE_TYPE } from '../constants/defaults';

export const userSearchByList = [
  { id: 'username', name: 'Username' },
  { id: 'email', name: 'Email' },
  { id: 'user_id', name: 'User Id' },
  { id: 'full_name', name: 'Full Name' },
  { id: 'org_id', name: 'Organization Id' },
  { id: 'org_name', name: 'Organization Name' },
  { id: 'dept_id', name: 'Department Id' },
  { id: 'dept_name', name: 'Department Name' },
];

export const userCheckList = {
  agreementSettings: {
    edit: [
      {
        key: 'a_popup_status',
        name: 'Show User Side Agreement Authorization Popup.',
        isCheck: 0,
      },
      {
        key: 'a_popup_logo_status',
        name: 'Show Logo In User Side Agreement Authorization Popup.',
        isCheck: 0,
      },
      {
        key: 'a_popup_require',
        name: 'Agreement Collection Required?',
        isCheck: 0,
      },
    ],
  },
  communicationType: [
    { key: '1', name: 'Telephonic', isCheck: 0 },
    { key: '2', name: 'Onsite', isCheck: 0 },
    { key: '3', name: 'Video', isCheck: 0 },
  ],
  userList: {
    tabSettings: [
      { key: 's_theme', name: 'Themes', isCheck: 0 },
      { key: 's_report', name: 'Reports', isCheck: 0 },
      { key: 's_chat', name: 'Chat', isCheck: 0 },
      { key: 's_user', name: 'Users', isCheck: 0 },
      { key: 's_activity_tracker', name: 'Activity Tracker', isCheck: 0 },
      { key: 's_reimbursement', name: 'Reimbursements', isCheck: 0 },
      { key: 's_event', name: 'Events', isCheck: 0 },
      { key: 's_quicklink', name: 'Quicklinks', isCheck: 0 },
      { key: 's_document', name: 'Documents', isCheck: 0 },
      { key: 's_challenge', name: 'Challenges', isCheck: 0 },
      { key: 's_incentive', name: 'Incentive', isCheck: 0 },
      { key: 's_mass_communication', name: 'Mass Communication', isCheck: 0 },
    ],
  },
  onHealthPlan: [
    { name: POSSIBLE_TYPE.YES, value: POSSIBLE_TYPE.YES },
    { name: POSSIBLE_TYPE.NO, value: POSSIBLE_TYPE.NO },
  ],
  commentsType: [
    { name: 'Task', value: 1 },
    { name: 'Note', value: 2 },
  ],
  coachType: [
    { name: 'Full Time', value: 'f' },
    { name: 'Part Time', value: 'p' },
  ],
  assignOption: [
    { name: 'Organization', value: 0 },
    { name: 'Locations', value: 1 },
    { name: 'Departments', value: 2 },
    { name: 'State', value: 3 },
    { name: 'City', value: 4 },
  ],
  gender: [
    { name: 'Male', value: 'male' },
    { name: 'Female', value: 'female' },
    { name: 'Others', value: 'other' },
  ],
  type: [
    { name: 'Full time', value: 'f' },
    { name: 'Part time', value: 'p' },
  ],
  eventArea: [
    { name: 'Global', value: 0 },
    { name: 'Coordinator', value: 1 },
  ],
  selectAccess: [
    { name: 'Logged In', value: 1 },
    { name: 'Not Logged In', value: 2 },
  ],
  loginType: [
    { name: 'Overall', value: 1 },
    { name: 'First Time', value: 2 },
  ],
  terminatedUsers: [
    { name: 'Include', value: 1 },
    { name: 'Exclude', value: 2 },
  ],
  accessType: [
    { name: 'All', value: 1 },
    { name: 'Form Date', value: 2 },
    { name: 'Date Range', value: 3 },
  ],
};
export const SignatureType = [
  { value: 'textfield', name: 'Text Field' },
  { value: 'signPad', name: 'Signature Pad' },
];
