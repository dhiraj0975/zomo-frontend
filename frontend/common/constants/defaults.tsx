// Default values for various constants used in the application
export const EMPTY_STRING = '';
export const EMPTY_ARRAY = [];
export const EMPTY_OBJECT = {};
export const EMPTY_FIELD = '--';
export const UNDEFINED = undefined;
export const NULL = null;
export const LIMIT = 10;
export const INPUT_SIZE = 45;

// Validation regex patterns
export const validEmail =
  /^[a-zA-Z0-9._%+-]+@([a-zA-Z0-9-]+\.?)+\.[a-zA-Z]{2,}$/;
export const validPasswordMin8 = /^.{8,}$/;
export const validPhoneNumber = /^[1-9]{1}[0-9]{9}/;
export const validContactNumber = /^[0-9()+\- ]*$/; //allow special characters like +, -, (, )
export const validColorCode = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;

// Redux Action Types
export const RESET_STORE = 'RESET_STORE';

// Access Key Constants
export const ACCESS_TOKEN_KEY: any =
  process.env.NEXT_PUBLIC_ACCESS_TOKEN_KEY || EMPTY_STRING;
export const REFRESH_TOKEN_KEY: any =
  process.env.NEXT_PUBLIC_REFRESH_TOKEN_KEY || EMPTY_STRING;
export const USER_META_KEY: any =
  process.env.NEXT_PUBLIC_USER_META_KEY || EMPTY_STRING;

// Defaults images and not found messages
export const DEFAULT_IMAGE = '/images/dashboard/no-image.png';
export const DEFAULT_TABLE_IMAGE = '/images/dashboard/no-image-table.png';
export const DATA_NOT_FOUND = 'No Record Found';
export const START_SEARCHING_TO_SEE_RESULTS = 'Start Searching To See Results';
export const DATA_PACKAGE_ACTIVATE =
  'Data package not activate. Please select one data package to activate plugin.';
export const PLUGIN_ACTIVATE =
  'Plugin not activate. Please select one plugin to activate plugin.';
export const NO_CHANGES_FOUND =
  'No changes detected. Please make updates before saving.';

// Server Errors
export const REQUEST_CANCELED = 'Request canceled';
export const SERVER_ERROR =
  'Oops! Something went wrong on our end. Please try again later or contact support if the issue persists.';

// This file defines media query constants for responsive design in a web application.
export const SCREEN_SOLUTION = {
  MOBILE: '@media (min-width: 320px) and (max-width: 639px)',
  TABLET: '@media (min-width: 640px) and (max-width: 899px)',
  MOBILE_TO_TABLET: '@media (min-width: 320px) and (max-width: 899px)',
  LAPTOP: '@media (min-width: 900px) and (max-width: 1199px)',
  DESKTOP: '@media (min-width: 1200px) and (max-width: 1599px)',
  LARGE_DESKTOP: '@media (min-width: 1600px)',
  MOBILE_TO_LAPTOP: '@media (min-width: 320px) and (max-width: 1199px)',
};

// Default country code for India
export const DEFAULT_COUNTY_CODE = {
  id: 95,
  name: 'India',
  title: '+91',
  code: 'IN',
};

// Default values for theme
export const THEME = {
  LIGHT: 'light',
  DARK: 'dark',
};

// Default values for sorting
export const ORDER_TYPE = {
  ASC: 'asc',
  DESC: 'desc',
};

// Default values for boolean fields
export const POSSIBLE_TYPE = {
  YES: 'Yes',
  NO: 'No',
};

// Default values for translation text value types
export const TRANSLATION_TEXT_VALUE_TYPE = {
  STATIC: 'Static',
  DYNAMIC: 'Dynamic',
};

// Default values for button types
export const BUTTON_TYPE = {
  SUBMIT: 'submit',
  BUTTON: 'button',
  COLOR: 'link',
  PRIMARY: 'primary',
  DANGER: 'danger',
  SECONDARY: 'secondary',
  SUCCESS: 'success',
};

// Default values for approval types
export const APPROVAL_TYPE = {
  AUTO: 'Auto',
  MANUAL: 'Manual',
};

// Default values for source types
export const SOURCE_TYPE = {
  GLOBAL: 'Global',
  ORGANIZATION_SPECIFIC: 'Organization Specific',
};

// Default values for frequency types
export const FREQUENCY_TYPE = {
  DAILY: 1,
  WEEKLY: 2,
  BI_WEEKLY: 3,
  MONTHLY: 4,
  YEARLY: 5,
};

// Default values for button variant types
export const BUTTON_VARIANT_TYPE = {
  CONTAINED: 'contained',
  OUTLINED: 'outlined',
};

// Default values for pagination types
export const PAGINATION_TYPE = {
  PREVIOUS: 'PREVIOUS',
  NEXT: 'NEXT',
  SKIP: 'SKIP',
};

// Default values for campaign types
export const ADD_CAMPAIGN_TYPE = {
  ACTIVITY: 1,
  CHALLENGE: 2,
  CATEGORY: 3,
};

// Default values for reward types
export const ADD_REWARD_TYPE = ['Activities', 'Dates', 'Rewards'];

// This file defines constants for days of the week, months of the year, and month slots.
export const DAYS_TYPE = [
  { id: 1, day: 'monday', title: 'Monday' },
  { id: 2, day: 'tuesday', title: 'Tuesday' },
  { id: 3, day: 'wednesday', title: 'Wednesday' },
  { id: 4, day: 'thursday', title: 'Thursday' },
  { id: 5, day: 'friday', title: 'Friday' },
  { id: 6, day: 'saturday', title: 'Saturday' },
  { id: 7, day: 'sunday', title: 'Sunday' },
];

// This file defines constants for days of the week, months of the year, and month slots.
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

// This file defines constants for the slots of a month, indicating the position of the week in that month.
export const MONTH_SLOT_TYPE = [
  { id: 1, title: 'First' },
  { id: 2, title: 'Second' },
  { id: 3, title: 'Third' },
  { id: 4, title: 'Fourth' },
  { id: 5, title: 'Fifth' },
  { id: 6, title: 'Last' },
];

// Define date formats used in the application
export const DATE_FORMATE = {
  MM_DD_YYYY: 'MM-DD-YYYY',
  DD_MM_YYYY: 'DD-MM-YYYY',
  YYYY_MM_DD: 'YYYY-MM-DD',
  MMM_D_YYYY: 'MMM D, YYYY',
  DD_MMMM_YYYY_h_mm: 'DD MMMM YYYY h:mm',
  MMMM_Do_YYYY: 'MMM Do YYYY',
  MMM_Do_YYYY_h_mm: 'MMM Do YYYY h:mm',
};

// Define time formats used in the application
export const TIME_FORMATE = {
  HH_MM_A: 'hh:mm A',
  HH_MM_SS: 'HH:mm:ss',
};

// Define activity challenge types used in the application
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

// Define question error types used in the application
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

export const STATUS = {
  STARTED: 'Started',
  STOPPED: 'Stopped',
};

export const PRIVATE_BUCKET_IMAGE_TYPE = {
  COVID_RECORD: '1',
  ACTIVITY_FORM: '2',
  HEALTH_FORM: '3',
  REIMBURSEMENT_FORM: '4',
  COVID_PASSPORT: '5',
  COMPANY_WELCOME_USER_ATTACHMENT: '6',
  MY_PLAN_ON_SCREEN_SHOT_UPLOAD_IMAGE: '7',
  IMPORT_USER_FILES: '8',
  SCHEDULE_CHALLENGE_IMPORT_USER_REJECTED_FILES: '9',
  SCHEDULE_CHALLENGE_IMPORT_MILE_FILES: '10',
  HEALTH_DATA_IMPORT_FILES: '11',
  HEALTH_DATA_IMPORT_REJECTED_CREATED_UPDATED_FILES: '12',
  CHALLENGE_WEIGHT_EXPORT_REJECTED_CREATED_UPDATED_FILES: '13',
  CHALLENGE_RECIPE_IMAGE: '14',
  DOCUMENT: '15',
  INCENTIVE_POINT_UPLOAD: '16',
  CAMPAIGN_ANNUAL: '17',
};

export const TIME_HR = Array.from({ length: 13 }, (v, k) => ({
  id: k.toString(),
  title: k.toString().padStart(2, '0'),
}));
export const SLEEP_TIME_HR = Array.from({ length: 24 }, (v, k) => ({
  id: k.toString(),
  title: k.toString().padStart(2, '0'),
}));

export const TIME_MIN = Array.from({ length: 60 }, (v, k) => ({
  id: k.toString(),
  title: k.toString().padStart(2, '0'),
}));

export const DATE_TYPE = Array.from({ length: 31 }, (v, k) => ({
  id: k + 1,
  title: (k + 1).toString(),
}));

export const LAB_API_TABS = ['Submit Form', 'Submitted Forms'];

export const LAB_MEDIA_FITNESS = ['You Might Like', 'Saved Videos'];

export const CH_TYPE = {
  A: 'A',
  B: 'B',
  H: 'H',
  R: 'R',
  E: 'E',
};

export const CH_BIO_TYPE = {
  OLYMPICS: 'Olympics',
  HYDRATE: 'Hydrate',
  SLEEP_TRACKING: 'Sleep_Tracking',
  FITNESS: 'Fitness',
  STEP: '',
  FOOTBALL_STEP: 'Football_step',
  TREK_STEP: 'Trek_step',
  MOVE_MORE: 'Move_more',
  RELAY_RACE: 'Relay_race',
  MILE_LAYOUT: 'Mile_layout',
  RANDOM_ACTS: 'Random_Acts_of_Kindness',
  FOOTBALL: 'Football',
  WEIGHT_PROGRESS: 'Weight_progress',
  WEIGHT_PROGRESS_WITHOUT_TEAM: 'Weight_progress_withoutTeam',
  BINGO_LAYOUT: 'Bingo_layout',
  HEALTHY_HABIT_WEEK_LAYOUT: '',
  HEALTHY_HABIT_ACTIVITY_LAYOUT: 'Healthy_habit_activity_layout',
  EXTERNAL_LINK: '',
  RECIPE: '',
};

// Default values for file types
export const SUPPORTED_IMAGE_EXTENSIONS = [
  '.jpg',
  '.jpeg',
  '.png',
  '.heic',
  '.heif',
];

// Default values for document types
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

export const defaultPopups = [
  'loginaggrement',
  'covidPassport',
  'covidQuestionsPopup',
  'agreement',
  'event_remider_popup',
  'Questionnaireuser',
  'information_popup',
  'health_popup',
  'activity_popup',
  'reimbursement_form',
  'TokenReceivedPopup',
  'challengeRelayRace',
];

export const UnitListing = [
  { type: 'fl oz', id: 'oz' },
  { type: 'cup', id: 'cup' },
  { type: 'ml', id: 'ml' },
];
