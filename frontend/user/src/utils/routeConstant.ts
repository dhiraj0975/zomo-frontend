export const ORG_BASE_URL = '/organization-admin';
export const BROKER_BASE_URL = '/broker-admin';

export const ORG_ROUTE = {
  // dashboard
  DASHBOARD: `${ORG_BASE_URL}/dashboard`,
  ERROR_REPORTING: `${ORG_BASE_URL}/error-report`,

  // organization
  DEPARTMENT: `${ORG_BASE_URL}/organization/departments`,
  LOCATION: `${ORG_BASE_URL}/organization/locations`,
  USER_LOCATION: `${ORG_BASE_URL}/organization/locations/users-location`,
  EDIT_ORGANISATION: `${ORG_BASE_URL}/organization/edit-organization`,
  CONTACT_US: `${ORG_BASE_URL}/organization/contact-us`,
  REGISTRATION_OPTION: `${ORG_BASE_URL}/organization/registration-option`,
  MENU_SETTING: `${ORG_BASE_URL}/organization/menu-setting`,

  //   theme
  THEME_SETTING: `${ORG_BASE_URL}/theme/theme-setting`,
  DASHBOARD_IMAGE_SETTINGS: `${ORG_BASE_URL}/theme/dashboard-image-settings`,
  DASHBOARD_WIDGET_SETTINGS: `${ORG_BASE_URL}/theme/dashboard-widget-settings`,
  CHAMPION_EDIT_ORGANIZATION: `${ORG_BASE_URL}/theme/edit-organization`,

  //   user
  ALL_USERS: `${ORG_BASE_URL}/users/all-users`,
  ADD_USERS: `${ORG_BASE_URL}/users/add-users`,
  EDIT_USER: `${ORG_BASE_URL}/users/edit-user`,
  PARTICIPATION_SUMMARY: `${ORG_BASE_URL}/users/edit-user/participation-summary`,
  IMPORT_USERS: `${ORG_BASE_URL}/users/census/import-users`,
  IMPORT_USERS_HISTORY: `${ORG_BASE_URL}/users/census/import-users-history`,
  CENSUS_CUSTOM_FIELDS: `${ORG_BASE_URL}/users/census/census-custom-fields`,
  ASSIGN_CHAMPION: `${ORG_BASE_URL}/users/assign-champion`,
  CHAMPION_REPORT_SETTINGS: `${ORG_BASE_URL}/users/assign-champion/report-settings`,
  LOGIN_AGREEMENT: `${ORG_BASE_URL}/users/login-agreement`,
  YOUR_PROFILE: `/edit-profile`,
  LOGIN_POPUP: `${ORG_BASE_URL}/users/login-popup`,
  SURVEY_POPUP: `${ORG_BASE_URL}/users/survey-popup`,
  ADD_SURVEY_POPUP: `${ORG_BASE_URL}/users/survey-popup/add-survey-popup`,

  //   program
  PROGRAMS: `${ORG_BASE_URL}/programs`,
  MANAGE_PROGRAMS: `${ORG_BASE_URL}/programs/manage-programs`,
  // program > form_download
  FORM_DOWNLOAD: `${ORG_BASE_URL}/programs/form-download/form-download`,
  ZIP_REQUESTS: `${ORG_BASE_URL}/programs/form-download/zip-requests`,
  FORM_IDENTIFICATION_COVER: `${ORG_BASE_URL}/programs/form-download/form-identification-cover`,
  // program > form send
  FORMS_SEND: `${ORG_BASE_URL}/programs/forms-send/forms-send`,
  FORMS_SEND_REQUESTS: `${ORG_BASE_URL}/programs/forms-send/forms-send-requests`,
  // program > questionnaire
  ADDITIONAL: `${ORG_BASE_URL}/programs/questionnaire/additional`,
  ADDITIONAL_QUESTIONNAIRE: `${ORG_BASE_URL}/programs/questionnaire/additional-questionnaire`,
  // program > form_customization
  PHYSICIAN: `${ORG_BASE_URL}/programs/form-customization/physician`,
  DENTIST: `${ORG_BASE_URL}/programs/form-customization/dentist`,
  OPTOMETRIST: `${ORG_BASE_URL}/programs/form-customization/optometrist`,
  TOBACCO_AFFIDAVIT_FORM: `${ORG_BASE_URL}/programs/form-customization/tobacco-affidavit-form`,
  DISEASE_FORM: `${ORG_BASE_URL}/programs/form-customization/disease-form`,

  // reports
  REPORT_DOWNLOAD: `${ORG_BASE_URL}/reports/report-download`,
  DOWNLOAD_REQUEST: `${ORG_BASE_URL}/reports/report-download/download-request`,
  AUTOMATIC_REPORT_SETTING: `${ORG_BASE_URL}/reports/automatic-report-setting`,
  ADD_AUTOMATIC_REPORT: `${ORG_BASE_URL}/reports/automatic-report-setting/add-report`,

  // communication
  COMMUNICATION: `${ORG_BASE_URL}/communications`,
  CAMPAIGN: `${ORG_BASE_URL}/communications/campaigns`,
  CREATE_CAMPAIGN: `${ORG_BASE_URL}/communications/campaigns/create-campaigns`,
  CAMPAIGN_SCHEDULE: `${ORG_BASE_URL}/communications/campaigns/campaign-schedule`,
  VIEW_CAMPAIGN: `${ORG_BASE_URL}/communications/campaigns/view-campaign`,
  TEMPLATES: `${ORG_BASE_URL}/communications/templates`,
  TEMPLATE_SETUP: `${ORG_BASE_URL}/communications/templates/template-setup`,
  MAILING_GROUPS: `${ORG_BASE_URL}/communications/mailing-groups`,
  ASSETS: `${ORG_BASE_URL}/communications/assets`,
  THEME_COLOR: `${ORG_BASE_URL}/communications/theme-color`,
  MAILING_TEMPLATES: `${ORG_BASE_URL}/communications/mailing-templates`,

  // forms
  FORMS: `${ORG_BASE_URL}/forms`,
  ACTIVITY_TRACKER: `${ORG_BASE_URL}/forms/activity-tracker`,
  ACTIVITIES: `${ORG_BASE_URL}/forms/activity-tracker/activities`,
  ACTIVITY_FORMS: `${ORG_BASE_URL}/forms/activity-tracker/activity-forms`,
  ACTIVITY_REVIEW: `${ORG_BASE_URL}/forms/activity-tracker/review`,
  REIMBURSEMENTS: `${ORG_BASE_URL}/forms/reimbursements`,
  REIMBURSEMENTS_ACTIVITIES: `${ORG_BASE_URL}/forms/reimbursements/activities`,
  REIMBURSEMENTS_ACTIVITY_FORMS: `${ORG_BASE_URL}/forms/reimbursements/activity-forms`,
  REIMBURSEMENTS_ACTIVITY_REVIEW: `${ORG_BASE_URL}/forms/reimbursements/review`,
  HEALTH_FORM: `${ORG_BASE_URL}/forms/health-form`,

  //media
  MEDIA: `${ORG_BASE_URL}/media`,
  CATEGORIES: `${ORG_BASE_URL}/media/media/categories`,
  CONTENT: `${ORG_BASE_URL}/media/media/content`,

  // media > fitness_videos
  FITNESS_VIDEO: `${ORG_BASE_URL}/media/fitness-videos/fitness-video`,
  FITNESS_CATEGORIES: `${ORG_BASE_URL}/media/fitness-videos/fitness-categories`,
  FITNESS_FOCUS: `${ORG_BASE_URL}/media/fitness-videos/fitness-focus`,
  FITNESS_EQUIPMENT: `${ORG_BASE_URL}/media/fitness-videos/fitness-equipment`,
  FITNESS_SERIES: `${ORG_BASE_URL}/media/fitness-videos/fitness-series`,
  FITNESS_INSTRUCTORS: `${ORG_BASE_URL}/media/fitness-videos/fitness-instructors`,
  FITNESS_DIFFICULTY: `${ORG_BASE_URL}/media/fitness-videos/fitness-difficulty`,
  FITNESS_DURATION: `${ORG_BASE_URL}/media/fitness-videos/fitness-duration`,

  /// media > emotional_well_being
  EMO_WELL_BEING_ADD_CATEGORIES: `${ORG_BASE_URL}/media/emotional-well-being/add-categories`,
  EMO_WELL_BEING_CATEGORIES: `${ORG_BASE_URL}/media/emotional-well-being/categories`,
  EMO_WELL_BEING_ADD_POST: `${ORG_BASE_URL}/media/emotional-well-being/add-post`,
  EMO_WELL_BEING_POST: `${ORG_BASE_URL}/media/emotional-well-being/post`,

  // Challenges
  ACTIVATE_CHALLENGES: `${ORG_BASE_URL}/challenges/activate-challenges`,
  ADD_GROUP: `${ORG_BASE_URL}/challenges/activate-challenges/add-group`,
  ADD_TEAM: `${ORG_BASE_URL}/challenges/activate-challenges/add-team`,
  ADD_FITNESS_WEEKS: `${ORG_BASE_URL}/challenges/add-fitness-weeks`,
  SCHEDULE_CHALLENGES: `${ORG_BASE_URL}/challenges/schedule-challenges`,
  MANAGE_GROUPS: `${ORG_BASE_URL}/challenges/schedule-challenges/manage-groups`,
  MANAGE_TEAMS: `${ORG_BASE_URL}/challenges/schedule-challenges/manage-teams`,
  MANAGE_ACTIVITIES: `${ORG_BASE_URL}/challenges/schedule-challenges/manage-activities`,
  UPLOAD_ACTIVITIES_CREDIT: `${ORG_BASE_URL}/challenges/schedule-challenges/upload-activities-credit`,
  ACTIVITIES_CREDIT_LIST: `${ORG_BASE_URL}/challenges/schedule-challenges/activities-credit-list`,
  RECIPE_SUBMISSION_LIST: `${ORG_BASE_URL}/challenges/schedule-challenges/recipe-submission-list`,
  MANAGE_CARDS: `${ORG_BASE_URL}/challenges/schedule-challenges/manage-cards`,
  MANAGE_SQUARES: `${ORG_BASE_URL}/challenges/schedule-challenges/manage-squares`,
  ADD_SQUARES: `${ORG_BASE_URL}/challenges/schedule-challenges/manage-squares/add-squares`,
  WEEKS_LABEL: `${ORG_BASE_URL}/challenges/schedule-challenges/weeks-label`,
  COPY_GLOBAL_CARDS: `${ORG_BASE_URL}/challenges/schedule-challenges/copy-global-cards`,
  IMPORT_CHALLENGE_USERS: `${ORG_BASE_URL}/challenges/schedule-challenges/import-users`,
  CHANGE_DATE: `${ORG_BASE_URL}/challenges/schedule-challenges/change-date`,
  INVITE_USERS: `${ORG_BASE_URL}/challenges/schedule-challenges/invite-users`,

  // EHA
  EHA: `${ORG_BASE_URL}/eha`,
  EHA_SURVEY: `${ORG_BASE_URL}/eha/eha-survey`,
  EHA_SETTINGS: `${ORG_BASE_URL}/eha/eha-settings`,
  EHA_RESULT: `${ORG_BASE_URL}/eha/eha-results`,
  EHA_RESET: `${ORG_BASE_URL}/eha/eha-reset`,

  // events
  EVENTS: `${ORG_BASE_URL}/events`,
  ADD_EVENTS: `${ORG_BASE_URL}/events/add-events`,

  // covid 19
  COVID_19: `${ORG_BASE_URL}/covid-19`,
  COVID_19_SETTINGS: `${ORG_BASE_URL}/covid-19/covid-19-settings`,
  COVID_19_QUESTIONS: `${ORG_BASE_URL}/covid-19/covid-19-questions`,
  COVID_19_ANSWERS: `${ORG_BASE_URL}/covid-19/covid-19-answers`,
  COVID_19_SURVEY_USERS: `${ORG_BASE_URL}/covid-19/covid-19-survey-users`,
  COVID_19_VACCINATION_TYPE: `${ORG_BASE_URL}/covid-19/covid-19-vaccination-type`,
  COVID_19_VT_ORG: `${ORG_BASE_URL}/covid-19/covid-19-vaccination-type/org-vaccination-type`,
  COVID_19_VT_GLOBAL: `${ORG_BASE_URL}/covid-19/covid-19-vaccination-type/global-vaccination-type`,
  COVID_19_PASSPORT: `${ORG_BASE_URL}/covid-19/covid-19-passport`,

  BIOMETRICS: `${ORG_BASE_URL}/biometrics/add-biometrics`,

  //  quicklinks
  GLOBAL_QUICKLINKS: `${ORG_BASE_URL}/quicklinks/view-quicklinks/global-quicklinks`,
  ORG_QUICKLINKS: `${ORG_BASE_URL}/quicklinks/view-quicklinks/org-quicklinks`,
  ADD_QUICKLINKS: `${ORG_BASE_URL}/quicklinks/view-quicklinks/add-quicklinks`,
  GLOBAL_FOLDERS: `${ORG_BASE_URL}/quicklinks/quicklink-folders/global-folders`,
  ORG_FOLDERS: `${ORG_BASE_URL}/quicklinks/quicklink-folders/org-folders`,

  //  documents
  GLOBAL_DOCUMENTS: `${ORG_BASE_URL}/documents/document/global-documents`,
  ORG_DOCUMENTS: `${ORG_BASE_URL}/documents/document/org-documents`,
  ADD_DOCUMENTS: `${ORG_BASE_URL}/documents/document/add-document`,
  FILES: `${ORG_BASE_URL}/documents/file`,
  ADD_FILES: `${ORG_BASE_URL}/documents/file/add-file`,

  //  chat
  CHAT: `${ORG_BASE_URL}/chat/chats`,
  ORG_CHAT: `${ORG_BASE_URL}/chat/chats/org-chat`,
  USERS_CHAT: `${ORG_BASE_URL}/chat/chats/users-chat`,
  TEAMS_CHAT: `${ORG_BASE_URL}/chat/chats/teams-chat`,
  DEPARTMENTS_CHAT: `${ORG_BASE_URL}/chat/chats/departments-chat`,
  LOCATIONS_CHAT: `${ORG_BASE_URL}/chat/chats/locations-chat`,
  BANNED_WORDS: `${ORG_BASE_URL}/chat/banned-words`,
  CHAT_SETTINGS: `${ORG_BASE_URL}/chat/chat-settings`,

  // incentive
  INCENTIVE: `${ORG_BASE_URL}/incentive`,
  POINT_SLIDER_SETTINGS: `${ORG_BASE_URL}/incentive/point-slider-settings`,
  ADD_CUSTOM_POINTS: `${ORG_BASE_URL}/incentive/add-custom-points`,
  CUSTOM_POINTS_LIST: `${ORG_BASE_URL}/incentive/custom-points-list`,
  UPLOAD_POINT_CENSUS: `${ORG_BASE_URL}/incentive/upload-point-census`,
  IMPORTED_POINT_CENSUS: `${ORG_BASE_URL}/incentive/imported-point-census`,
  CUSTOM_POINT_SYNC: `${ORG_BASE_URL}/incentive/custom-point-sync`,

  // activity Approvals
  ACTIVITY_APPROVALS: `${ORG_BASE_URL}/activity-approvals`,

  // mass communication
  MASS_MAIL: `${ORG_BASE_URL}/mass-communication/mass-mail`,
  MASS_MAIL_REQUESTS: `${ORG_BASE_URL}/mass-communication/mass-mail-requests`,

  // upcoming activities
  UPCOMING_ACTIVITIES: `${ORG_BASE_URL}/upcoming-activities`,

  // download routes
  DOCUMENT_DOWNLOAD: `/download-document`,
};

export const BROKER_ADMIN_ROUTE = {
  // dashboard
  DASHBOARD: `${BROKER_BASE_URL}/dashboard`,
  ERROR_REPORTING: `${BROKER_BASE_URL}/error-report`,

  // Firm Management
  FIRM_PROFILE: `${BROKER_BASE_URL}/firm-management/firm-profile`,
  REGIONS: `${BROKER_BASE_URL}/firm-management/regions`,
  ADD_REGION: `${BROKER_BASE_URL}/firm-management/regions/add`,
  REGIONAL_ADMINISTRATORS: `${BROKER_BASE_URL}/firm-management/regional-administrators`,
  ADD_REGIONAL_ADMINISTRATORS: `${BROKER_BASE_URL}/firm-management/regional-administrators/add`,
  BROKERS: `${BROKER_BASE_URL}/firm-management/brokers`,
  ADD_BROKERS: `${BROKER_BASE_URL}/firm-management/brokers/add`,
  CLIENT_LIST: `${BROKER_BASE_URL}/firm-management/client-list`,

  // Reports
  REPORT_DOWNLOAD: `${BROKER_BASE_URL}/reports/report-download`,
  DOWNLOAD_REQUEST: `${BROKER_BASE_URL}/reports/report-download/download-request`,
  AUTOMATIC_REPORT_SETTING: `${BROKER_BASE_URL}/reports/automatic-report-setting`,
  ADD_AUTOMATIC_REPORT: `${BROKER_BASE_URL}/reports/automatic-report-setting/add-report`,

  // Program Administration
  CLIENT_MANAGEMENT: `${BROKER_BASE_URL}/program-administration/client-management`,
  FORM_PROGRAMS: `${BROKER_BASE_URL}/program-administration/form-programs`,
  QUICK_LINKS: `${BROKER_BASE_URL}/program-administration/quicklinks`,
  CHALLENGES: `${BROKER_BASE_URL}/program-administration/challenges`,
  EVENTS: `${BROKER_BASE_URL}/program-administration/events`,
  INCENTIVES: `${BROKER_BASE_URL}/program-administration/incentives`,
  UPCOMING_ACTIVITIES: `${BROKER_BASE_URL}/program-administration/upcoming-activities`,
  FILE_LIST: `${BROKER_BASE_URL}/program-administration/documents/file-list`,
};

export const NAVBAR_ROUTE = {
  DASHBOARD: `/dashboard`,
  FORMS: {
    ACTIVITY_FORMS: `/activity-forms`,
    REIMBURSEMENTS: `/reimbursements`,
    HEALTH_FORMS: `/health-forms`,
  },
  HEALTH: {
    MY_HEALTH: {
      ASSESSMENT: `/my-health/assessment`,
      HEALTH_DATA: `/my-health/health-data`,
      RESULTS: `/my-health/results`,
    },
    TRACKERS: {
      NUTRITION: `/trackers/nutrition`,
      EXERCISE: `/trackers/exercise`,
      MEASUREMENTS: `/trackers/measurements`,
      BIOMETRICS: `/trackers/biometrics`,
      SLEEP: `/trackers/sleep`,
    },
    DEVICES_SYNC: `/device-sync`,
    EVENTS: `/events`,
    PLANS: `/plans`,
  },
  CHALLENGES: {
    MY_CHALLENGES: `/my-challenges`,
    JOIN_CHALLENGES: `/join-challenges`,
  },
  MEDIA: {
    EMOTIONAL_WELL_BEING: `/emotional-well-being/dashboard`,
    FITNESS_VIDEOS: `/fitness-videos/dashboard`,
  },
  QUIZZES: `/quizzes`,
  ADD_ON: {
    AGREEMENT: `/agreement`,
    INTERNALMAIL: `/internal-mail`,
    COVID_PASSPORT: `/covid-passport`,
    QUICK_LINK: `/quick-link`,
    SUPPORT: `/support`,
  },
};
