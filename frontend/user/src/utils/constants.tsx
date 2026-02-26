export const EMPTY_STRING = '';
export const EMPTY_ARRAY = [];
export const EMPTY_OBJECT = {};
export const UNDEFINED = undefined;
export const NULL = null;
export const EMPTY_FIELD = '--';
export const LIMIT = 10;
export const INPUT_SIZE = 45;
export const DATA_NOT_FOUND = 'No data available'; // change as per requirement (https://docs.google.com/document/d/1SLxQZBmu8DlWPmzfa0UkMcMlgVR8Y5pn/edit)

export const REQUEST_CANCELED = 'Request canceled';
export const SERVER_ERROR =
  'Oops! Something went wrong on our end. Please try again later or contact support if the issue persists.';
export const RESET_STORE = 'RESET_STORE';

export const SCREEN_SOLUTION = {
  MOBILE: '@media (min-width: 320px) and (max-width: 639px)',
  TABLET: '@media (min-width: 640px) and (max-width: 899px)',
  LAPTOP: '@media (min-width: 900px) and (max-width: 1199px)',
  DESKTOP: '@media (min-width: 1200px) and (max-width: 1599px)',
  LARGE_DESKTOP: '@media (min-width: 1600px)',
};

export const validEmail =
  /^[a-zA-Z0-9._%+-]+@([a-zA-Z0-9-]+\.?)+\.[a-zA-Z]{2,}$/;
export const validPasswordMin8 = /^.{8,}$/;
export const validPhoneNumber = /^[1-9]{1}[0-9]{9}/;
export const validContactNumber = /^[0-9()+\- ]*$/; //allow special characters like +, -, (, )
export const validColorCode = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;

export const ACCESS_TOKEN_KEY: any =
  process.env.NEXT_PUBLIC_ACCESS_TOKEN_KEY || EMPTY_STRING;
export const REFRESH_TOKEN_KEY: any =
  process.env.NEXT_PUBLIC_REFRESH_TOKEN_KEY || EMPTY_STRING;

export const THEME = {
  LIGHT: 'light',
  DARK: 'dark',
};

export const ORDER_TYPE = {
  ASC: 'asc',
  DESC: 'desc',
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

export const BUTTON_VARIANT_TYPE = {
  CONTAINED: 'contained',
  OUTLINED: 'outlined',
};

export const DATE_FORMATE = {
  MM_DD_YYYY: 'MM-DD-YYYY',
  YYYY_MM_DD: 'YYYY-MM-DD',
  DD_MMMM_YYYY_h_mm: 'DD MMMM YYYY h:mm',
  MMMM_Do_YYYY: 'MMM Do YYYY',
  MMM_Do_YYYY_h_mm: 'MMM Do YYYY h:mm',
  MMM_D_YYYY: 'MMM D, YYYY',
};

export const TIME_FORMATE = {
  HH_MM_A: 'hh:mm A',
  HH_MM_SS: 'HH:mm:ss',
};

export const PAGINATION_TYPE = {
  PREVIOUS: 'PREVIOUS',
  NEXT: 'NEXT',
  SKIP: 'SKIP',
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
};

export const POSSIBLE_TYPE = {
  YES: 'Yes',
  NO: 'No',
};

export const HEIGHT_FOOT = [
  { id: '0', title: '0 ft' },
  { id: '1', title: '1 ft' },
  { id: '2', title: '2 ft' },
  { id: '3', title: '3 ft' },
  { id: '4', title: '4 ft' },
  { id: '5', title: '5 ft' },
  { id: '6', title: '6 ft' },
  { id: '7', title: '7 ft' },
  { id: '8', title: '8 ft' },
];

export const TEXT_TYPE = [
  { id: '1', title: 'Random' },
  { id: '2', title: 'Fasting' },
];

export const HEIGHT_INCH = [
  { id: '0.15', title: '0.15 in' },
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

export const TIME_HR = Array.from({ length: 24 }, (v, k) => ({
  id: k.toString(),
  title: k.toString().padStart(2, '0'),
}));

export const TIME_MIN = Array.from({ length: 60 }, (v, k) => ({
  id: k.toString(),
  title: k.toString().padStart(2, '0'),
}));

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

export const DATE_TYPE = Array.from({ length: 31 }, (v, k) => ({
  id: k + 1,
  title: (k + 1).toString(),
}));

export const DAYS_TYPE = [
  { id: 'monday', title: 'Monday', nId: 1 },
  { id: 'tuesday', title: 'Tuesday', nId: 2 },
  { id: 'wednesday', title: 'Wednesday', nId: 3 },
  { id: 'thursday', title: 'Thursday', nId: 4 },
  { id: 'friday', title: 'Friday', nId: 5 },
  { id: 'saturday', title: 'Saturday', nId: 6 },
  { id: 'sunday', title: 'Sunday', nId: 7 },
];

export const LAB_API_TABS = ['Submit Form', 'Submitted Forms'];

export const LAB_MEDIA_FITNESS = ['You Might Like', 'Saved Videos'];

export const USER_ROLES = {
  ADMIN: 1,
  REGISTERED: 2,
  ORGADMIN: 11,
  PUBLIC: 3,
  BROKER: 7,
  PHYSICIAN: 8,
  WCH: 12,
  MGR: 13,
  OPPSADMIN: 15,
  SPOUSE: 16,
  OTHER: 17,
  SUPPORT_LEVEL_1: 18,
  GLOBALCOACH: 19,
  COACH: 20,
  BROKERADMIN: 22,
  REGIONALADMIN: 23,
  DATAMANAGER: 25,
  CENSUSGLOBALADMIN: 35,
  CENSUSADMIN: 36,
  GLOBALDATAMANAGER: 37,
  GLOBALENGAGEMENTMANAGER: 38,
  ENGAGEMENTMANAGER: 39,
  ENGAGEMENTDATAMANAGER: 40,
  NEWSLETTERDESIGNER: 41,
};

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
