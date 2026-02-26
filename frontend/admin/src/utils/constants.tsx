// Utils
import ROLE from '@/utils/roles';

export const EMPTY_STRING = '';
export const EMPTY_ARRAY = [];
export const EMPTY_OBJECT = {};
export const EMPTY_FIELD = '--';
export const UNDEFINED = undefined;
export const NULL = null;
export const LIMIT = 10;
export const INPUT_SIZE = 45;

export const ACCESS_TOKEN_KEY: any =
  process.env.NEXT_PUBLIC_ACCESS_TOKEN_KEY || EMPTY_STRING;
export const REFRESH_TOKEN_KEY: any =
  process.env.NEXT_PUBLIC_REFRESH_TOKEN_KEY || EMPTY_STRING;
export const USER_META_KEY: any =
  process.env.NEXT_PUBLIC_USER_META_KEY || EMPTY_STRING;

export const DEFAULT_IMAGE = '/images/dashboard/no-image.png';
export const DEFAULT_TABLE_IMAGE = '/images/dashboard/no-image-table.png';
export const DATA_NOT_FOUND = 'No Record Found';
export const START_SEARCHING_TO_SEE_RESULTS = 'Start Searching To See Results';
export const PLUGIN_ACTIVATE =
  'Plugin not activate. Please select one plugin to activate plugin.';
export const NO_CHANGES_FOUND =
  'No changes detected. Please make updates before saving.';

// Server Errors
export const REQUEST_CANCELED = 'Request canceled';
export const SERVER_ERROR =
  'Oops! Something went wrong on our end. Please try again later or contact support if the issue persists.';

export const DATA_MANAGER_FORM_CHECK_LIST_TEXT = [
  'I Confirm That I Am A Healthcare Provider And My Patient Has Completed A Preventative Visit Between',
  'My Patient Has Provided A Signed HIPAA Release Of Health Information.',
];

export const SCREEN_SOLUTION = {
  MOBILE: '@media (min-width: 320px) and (max-width: 639px)',
  TABLET: '@media (min-width: 640px) and (max-width: 899px)',
  LAPTOP: '@media (min-width: 900px) and (max-width: 1199px)',
  DESKTOP: '@media (min-width: 1200px) and (max-width: 1599px)',
  LARGE_DESKTOP: '@media (min-width: 1600px)',
  MOBILE_TO_LAPTOP: '@media (min-width: 320px) and (max-width: 1199px)',
};

export const RESET_STORE = 'RESET_STORE';

export const DATA_MANAGER_FORM_SUBMITTED_STEP = ['Id', 'Enter', 'Done'];

export const HIDE_PLUGINS = [
  'Biometricresult',
  'Census',
  'Companies',
  'Dynamictext',
  'Exercise',
  'Plannutrition',
  'Themes',
  'Users',
];

export const ROLE_NAME = {
  1: 'Super Admin',
  2: 'Registered',
  3: 'Public',
  7: 'Broker',
  8: 'Physician',
  11: 'Organization Admin',
  12: 'Champion',
  13: 'Manager',
  15: 'Opps Admin',
  16: 'Spouse',
  17: 'Other',
  18: 'Support Level 1',
  19: 'Global Coach',
  20: 'Coach',
  22: 'Broker Admin',
  23: 'Regional Admin',
  25: 'Data Manager',
  35: 'Census Global Admin',
  36: 'Census Admin',
  37: 'Global Data Manager',
  38: 'Global Marketing Manager',
  39: 'Marketing Manager',
  40: 'Engagement Data Manager',
  41: 'Newsletter Designer',
  42: 'Client Engagement Manager',
  43: 'Global Client Engagement Manager',
};

export const DATA_MANAGER_FORM_ID = {
  PHYSICIAN_VISIT_FORM: 1,
  DENTAL_VISIT_FORM: 2,
  OPTOMETRY_OPHTHALMOLOGY_VISIT_FORM: 3,
  TOBACCO_AFFIDAVIT_FORM: 4,
  BIOMETRIC_SCREENING_FORM: 5,
  AGE_GENDER_PREVENTIVE_SCREENING_FORM: 6,
};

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

export const ADD_CAMPAIGN_TYPE = {
  ACTIVITY: 1,
  CHALLENGE: 2,
  CATEGORY: 3,
};

export const DEFAULT_COUNTY_CODE = {
  id: 95,
  name: 'India',
  title: '+91',
  code: 'IN',
};

export const THEME = {
  LIGHT: 'light',
  DARK: 'dark',
};

export const ORDER_TYPE = {
  ASC: 'asc',
  DESC: 'desc',
};

export const POSSIBLE_TYPE = {
  YES: 'Yes',
  NO: 'No',
};

export const TRANSLATION_TEXT_TYPE = {
  STATIC: 'Static Text',
  DYNAMIC: 'Dynamic Text',
};

export const TRANSLATION_TEXT_VALUE_TYPE = {
  STATIC: 'Static',
  DYNAMIC: 'Dynamic',
};

export const BUTTON_TYPE = {
  SUBMIT: 'submit',
  BUTTON: 'button',
  COLOR: 'link',
  PRIMARY: 'primary',
  DANGER: 'danger',
  SECONDARY: 'secondary',
  SUCCESS: 'success',
};

export const APPROVAL_TYPE = {
  AUTO: 'Auto',
  MANUAL: 'Manual',
};

export const SOURCE_TYPE = {
  GLOBAL: 'Global',
  ORGANIZATION_SPECIFIC: 'Organization Specific',
};

export const BUTTON_VARIANT_TYPE = {
  CONTAINED: 'contained',
  OUTLINED: 'outlined',
};

export const DATE_FORMATE = {
  MM_DD_YYYY: 'MM-DD-YYYY',
  YYYY_MM_DD: 'YYYY-MM-DD',
  MMM_D_YYYY: 'MMM D, YYYY',
};

export const TIME_FORMATE = {
  HH_MM_A: 'hh:mm A',
  HH_MM_SS: 'HH:mm:ss',
};

export const PAGINATION_TYPE = {
  PREVIOUS: 'PREVIOUS',
  NEXT: 'NEXT',
};

export const ACTIVITY_CHALLENGES_TYPE = {
  OLYMPICS: 'Olympics',
  FITNESS: 'Fitness',
  HYDRATE: 'Hydrate',
  SLEEP_TRACKING: 'Sleep_Tracking',
  FOOTBALL_STEP: 'Football_step',
  TREK_STEP: 'Trek_step',
  MOVE_MORE: 'Move_more',
  RANDOM_ACTS_OF_KINDNESS: 'Random_Acts_of_Kindness',
  RELAY_RACE: 'Relay_race',
  MILE_LAYOUT: 'Mile_layout',
};

export const QUESTION_ERROR_TYPE: any = {
  MultipleQuestion: 'Please answer all question.',
  TrueFalse: 'Please select any option.',
  MatchingDropDown: 'Please select any option.',
  Hotspot: 'Please select a block of image.',
  MultipleResponse: 'Please select any option.',
  FillInTheBlanks: 'Please answer the question.',
  MultipleChoice: 'Please select any option.',
  MatchingDragDrop: 'Please match all options.',
};

export const SUPPORTED_IMAGE_EXTENSIONS = [
  '.jpg',
  '.jpeg',
  '.png',
  '.heic',
  '.heif',
];

export const IMAGE_EXTENSIONS = [
  '.heif',
  '.heic',
  '.apng',
  '.avif',
  '.gif',
  '.jpg',
  '.jpeg',
  '.jfif',
  '.pjpeg',
  '.pjp',
  '.png',
  '.svg',
  '.webp',
];

export const DOCUMENT_EXTENSIONS = [
  '.jpg',
  '.jpeg',
  '.png',
  '.pdf',
  '.heic',
  '.docx',
  '.doc',
  '.xls',
  '.xlsx',
  '.csv',
  '.svg',
  '.gif',
  '.mp4',
  '.webm',
  '.jfif',
  '.zip',
  '.txt',
  '.html',
  '.xml',
  '.mov',
  '.avi',
];

export const ROLE_ADD_TYPE = ['Role', 'Access', 'Permissions'];

export const TEST_TYPE = [
  {
    id: 1,
    title: 'Random',
  },
  {
    id: 2,
    title: 'Fasting',
  },
];

export const HEIGHT_FOOT = [
  {
    id: 0,
    title: '0 ft',
  },
  {
    id: 1,
    title: '1 ft',
  },
  {
    id: 2,
    title: '2 ft',
  },
  {
    id: 3,
    title: '3 ft',
  },
  {
    id: 4,
    title: '4 ft',
  },
  {
    id: 5,
    title: '5 ft',
  },
  {
    id: 6,
    title: '6 ft',
  },
  {
    id: 7,
    title: '7 ft',
  },
  {
    id: 8,
    title: '8 ft',
  },
];

export const TEXT_TYPE = [
  {
    id: 1,
    title: 'Random',
  },
  {
    id: 2,
    title: 'Fasting',
  },
];

export const HEIGHT_INCH = [
  {
    id: '0.25',
    title: '0.25 in',
  },
  {
    id: '0.50',
    title: '0.50 in',
  },
  {
    id: '0.75',
    title: '0.75 in',
  },
  {
    id: '1.00',
    title: '1.00 in',
  },
  {
    id: '1.25',
    title: '1.25 in',
  },
  {
    id: '1.50',
    title: '1.50 in',
  },
  {
    id: '1.75',
    title: '1.75 in',
  },
  {
    id: '2.00',
    title: '2.00 in',
  },
  {
    id: '2.25',
    title: '2.25 in',
  },
  {
    id: '2.50',
    title: '2.50 in',
  },
  {
    id: '2.75',
    title: '2.75 in',
  },
  {
    id: '3.00',
    title: '3.00 in',
  },
  {
    id: '3.25',
    title: '3.25 in',
  },
  {
    id: '3.50',
    title: '3.50 in',
  },
  {
    id: '3.75',
    title: '3.75 in',
  },
  {
    id: '4.00',
    title: '4.00 in',
  },
  {
    id: '4.25',
    title: '4.25 in',
  },
  {
    id: '4.50',
    title: '4.50 in',
  },
  {
    id: '4.75',
    title: '4.75 in',
  },
  {
    id: '5.00',
    title: '5.00 in',
  },
  {
    id: '5.25',
    title: '5.25 in',
  },
  {
    id: '5.50',
    title: '5.50 in',
  },
  {
    id: '5.75',
    title: '5.75 in',
  },
  {
    id: '6.00',
    title: '6.00 in',
  },
  {
    id: '6.25',
    title: '6.25 in',
  },
  {
    id: '6.50',
    title: '6.50 in',
  },
  {
    id: '6.75',
    title: '6.75 in',
  },
  {
    id: '7.00',
    title: '7.00 in',
  },
  {
    id: '7.25',
    title: '7.25 in',
  },
  {
    id: '7.50',
    title: '7.50 in',
  },
  {
    id: '7.75',
    title: '7.75 in',
  },
  {
    id: '8.00',
    title: '8.00 in',
  },
  {
    id: '8.25',
    title: '8.25 in',
  },
  {
    id: '8.50',
    title: '8.50 in',
  },
  {
    id: '8.75',
    title: '8.75 in',
  },
  {
    id: '9.00',
    title: '9.00 in',
  },
  {
    id: '9.25',
    title: '9.25 in',
  },
  {
    id: '9.50',
    title: '9.50 in',
  },
  {
    id: '9.75',
    title: '9.75 in',
  },
  {
    id: '10.00',
    title: '10.00 in',
  },
  {
    id: '10.25',
    title: '10.25 in',
  },
  {
    id: '10.50',
    title: '10.50 in',
  },
  {
    id: '10.75',
    title: '10.75 in',
  },
  {
    id: '11.00',
    title: '11.00 in',
  },
  {
    id: '11.25',
    title: '11.25 in',
  },
  {
    id: '11.50',
    title: '11.50 in',
  },
  {
    id: '11.75',
    title: '11.75 in',
  },
];

export const WIDGET_MANAGEMENT_TYPE = ['Setting', 'Manual Activities'];

export const ORGANIZATION_INFO_TYPE = [
  'Billing',
  'Support',
  'CEM Info',
  'Design',
  'Forms Data Team',
];

export const USERS_COMMENTS_TYPE = ['Task List', 'Note List'];

export const ORGANIZATION_QUICK_LINKS_TYPE = ['Quicklinks', 'Folders'];

export const GLOBAL_QUICK_LINKS_TYPE = ['Global Quicklinks', 'Global Folders'];

export const ASSIGNMENTS_TYPE = [
  'Organizations',
  'Locations',
  'Departments',
  'State',
  'City',
];

export const INCENTIVE_SUMMARY_TYPE = ['Participation Summary', 'Profile'];

export const MY_PLANS_TYPE = ['Plans', 'User Plan', 'Assign Plan'];

export const INCENTIVE_SUMMARY_TAB = ['My Summary', 'Spouse Summary'];

export const ADD_REWARD_TYPE = ['Activities', 'Dates', 'Rewards'];

export const ORGANIZATION_REGISTRATION_TYPE = [
  'Registration Option',
  'Spouse',
  'Health Assessment',
  'Covid 19',
  'SSO',
  'Program',
  'Health Form',
  // 'Campaign',
];

export const ROLE_REGISTRATION_TYPE_MAP: Record<string, string[]> = {
  [ROLE.SUPER_ADMIN]: ORGANIZATION_REGISTRATION_TYPE,
  [ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER]: ORGANIZATION_REGISTRATION_TYPE,
  [ROLE.CLIENT_ENGAGEMENT_MANAGER]: [
    'Registration Option',
    'Spouse',
    'Health Assessment',
    'Covid 19',
    'SSO',
    'Health Form',
  ],
};

export const ASSESSMENT_TEXT_TYPE = [
  'Current Health',
  'Prevention',
  'Nutrition',
  'Exercise',
  'Emotional Health',
];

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

export const DAYS_TYPE = [
  { id: 1, title: 'Monday' },
  { id: 2, title: 'Tuesday' },
  { id: 3, title: 'Wednesday' },
  { id: 4, title: 'Thursday' },
  { id: 5, title: 'Friday' },
  { id: 6, title: 'Saturday' },
  { id: 7, title: 'Sunday' },
];

export const MONTH_TYPE = [
  { id: 1, title: 'January' },
  { id: 2, title: 'February' },
  { id: 3, title: 'March' },
  { id: 4, title: 'April' },
  { id: 5, title: 'May' },
  { id: 6, title: 'June' },
  { id: 7, title: 'July' },
  { id: 8, title: 'August' },
  { id: 9, title: 'September' },
  { id: 10, title: 'October' },
  { id: 11, title: 'November' },
  { id: 12, title: 'December' },
];

export const MONTH_SLOT_TYPE = [
  { id: 1, title: 'First' },
  { id: 2, title: 'Second' },
  { id: 3, title: 'Third' },
  { id: 4, title: 'Fourth' },
  { id: 5, title: 'Fifth' },
  { id: 6, title: 'Last' },
];
