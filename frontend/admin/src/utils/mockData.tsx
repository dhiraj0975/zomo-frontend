// L
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

// Utils
import {
  EMPTY_ARRAY,
  EMPTY_STRING,
  POSSIBLE_TYPE,
  ROLE_NAME,
  NULL,
} from '@/utils/constants';
import ROLE from '@/utils/roles';

// Icons
import {
  OrganizationIcon,
  DepartmentIcon,
  UserIcon,
  LocationIcon,
} from '@/images/dashboard';
import {
  AgreementIcon,
  AssignLanguageIcon,
  CleanChatIcon,
  CustomizeDashboardIcon,
  DepartmentOrgIcon,
  GeneralSettingIcon,
  WidgetManagementIcon,
  LocationOrgIcon,
  ResetPasswordIcon,
  ZipPasswordIcon,
  FrequencyIcon,
  QuickLinkIcon,
  SupportInfoIcon,
} from '@/images/org';
import {
  QuestionsIcon as QuestionIcon,
  ViewQuestionsIcon,
  ViewIcon,
  AddIcon,
} from '@/images/table';

export const physicianDashboardList: any[] = [
  {
    id: 1,
    title: 'Pending Emails',
    icon: <OrganizationIcon />,
    backgroundImage: '/images/dashboard/organizations_bg.png',
  },
  {
    id: 2,
    title: 'Pending Chat',
    icon: <DepartmentIcon />,
    backgroundImage: '/images/dashboard/users_bg.png',
  },
  {
    id: 3,
    title: 'Active Clients',
    icon: <UserIcon />,
    backgroundImage: '/images/dashboard/brokers_bg.png',
  },
  {
    id: 4,
    title: 'Users Who Earned Incentives',
    icon: <LocationIcon />,
    backgroundImage: '/images/dashboard/spouse_bg.png',
  },
];

export const globalCoachDashboardList: any[] = [
  {
    id: 1,
    title: 'Pending Emails',
    icon: <OrganizationIcon />,
    backgroundImage: '/images/dashboard/organizations_bg.png',
  },
  {
    id: 2,
    title: 'Pending Chat',
    icon: <DepartmentIcon />,
    backgroundImage: '/images/dashboard/users_bg.png',
  },
  {
    id: 3,
    title: 'Active Clients',
    icon: <UserIcon />,
    backgroundImage: '/images/dashboard/brokers_bg.png',
  },
  {
    id: 4,
    title: 'Users Who Earned Incentives',
    icon: <LocationIcon />,
    backgroundImage: '/images/dashboard/spouse_bg.png',
  },
];

export const coachDashboardList: any[] = [
  {
    id: 1,
    title: 'Number Of Users',
    icon: <OrganizationIcon />,
    backgroundImage: '/images/dashboard/organizations_bg.png',
  },
  {
    id: 2,
    title: 'Coaching Sessions Completed',
    icon: <DepartmentIcon />,
    backgroundImage: '/images/dashboard/users_bg.png',
  },
  {
    id: 3,
    title: 'High Risk Users Coached',
    icon: <UserIcon />,
    backgroundImage: '/images/dashboard/brokers_bg.png',
  },
  {
    id: 4,
    title: 'Users Who Earned Incentives',
    icon: <LocationIcon />,
    backgroundImage: '/images/dashboard/spouse_bg.png',
  },
];

export const assessmentText: any[] = [
  {
    assSecId: 1,
    lowRisk: EMPTY_STRING,
    moderateRisk: EMPTY_STRING,
    highRisk: EMPTY_STRING,
    veryHighRisk: EMPTY_STRING,
    learnMore: EMPTY_STRING,
  },
  {
    assSecId: 2,
    lowRisk: EMPTY_STRING,
    moderateRisk: EMPTY_STRING,
    highRisk: EMPTY_STRING,
    veryHighRisk: EMPTY_STRING,
    learnMore: EMPTY_STRING,
  },
  {
    assSecId: 3,
    lowRisk: EMPTY_STRING,
    moderateRisk: EMPTY_STRING,
    highRisk: EMPTY_STRING,
    veryHighRisk: EMPTY_STRING,
    learnMore: EMPTY_STRING,
  },
  {
    assSecId: 4,
    lowRisk: EMPTY_STRING,
    moderateRisk: EMPTY_STRING,
    highRisk: EMPTY_STRING,
    veryHighRisk: EMPTY_STRING,
    learnMore: EMPTY_STRING,
  },
  {
    assSecId: 5,
    lowRisk: EMPTY_STRING,
    moderateRisk: EMPTY_STRING,
    highRisk: EMPTY_STRING,
    veryHighRisk: EMPTY_STRING,
    learnMore: EMPTY_STRING,
  },
];

export const biometricsText: any[] = [
  {
    assSecId: 6,
    lowRisk: EMPTY_STRING,
    moderateRisk: EMPTY_STRING,
    highRisk: EMPTY_STRING,
    veryHighRisk: EMPTY_STRING,
    learnMore: EMPTY_STRING,
  },
  {
    assSecId: 7,
    lowRisk: EMPTY_STRING,
    moderateRisk: EMPTY_STRING,
    highRisk: EMPTY_STRING,
    veryHighRisk: EMPTY_STRING,
    learnMore: EMPTY_STRING,
  },
  {
    assSecId: 8,
    lowRisk: EMPTY_STRING,
    moderateRisk: EMPTY_STRING,
    highRisk: EMPTY_STRING,
    veryHighRisk: EMPTY_STRING,
    learnMore: EMPTY_STRING,
  },
  {
    assSecId: 9,
    lowRisk: EMPTY_STRING,
    moderateRisk: EMPTY_STRING,
    highRisk: EMPTY_STRING,
    veryHighRisk: EMPTY_STRING,
    learnMore: EMPTY_STRING,
  },
  {
    assSecId: 10,
    lowRisk: EMPTY_STRING,
    moderateRisk: EMPTY_STRING,
    highRisk: EMPTY_STRING,
    veryHighRisk: EMPTY_STRING,
    learnMore: EMPTY_STRING,
  },
  {
    assSecId: 11,
    lowRisk: EMPTY_STRING,
    moderateRisk: EMPTY_STRING,
    highRisk: EMPTY_STRING,
    veryHighRisk: EMPTY_STRING,
    learnMore: EMPTY_STRING,
  },
  {
    assSecId: 12,
    lowRisk: EMPTY_STRING,
    moderateRisk: EMPTY_STRING,
    highRisk: EMPTY_STRING,
    veryHighRisk: EMPTY_STRING,
    learnMore: EMPTY_STRING,
  },
  {
    assSecId: 13,
    lowRisk: EMPTY_STRING,
    moderateRisk: EMPTY_STRING,
    highRisk: EMPTY_STRING,
    veryHighRisk: EMPTY_STRING,
    learnMore: EMPTY_STRING,
  },
  {
    assSecId: 14,
    lowRisk: EMPTY_STRING,
    moderateRisk: EMPTY_STRING,
    highRisk: EMPTY_STRING,
    veryHighRisk: EMPTY_STRING,
    learnMore: EMPTY_STRING,
  },
  {
    assSecId: 15,
    lowRisk: EMPTY_STRING,
    moderateRisk: EMPTY_STRING,
    highRisk: EMPTY_STRING,
    veryHighRisk: EMPTY_STRING,
    learnMore: EMPTY_STRING,
  },
];

export const hraDetailReportCheckList: any[] = [
  {
    id: 1,
    title: 'Physician entered',
    isChecked: false,
    items: [
      {
        id: 11,
        title: 'Physician Web Entry Form Public',
        isChecked: false,
      },
      {
        id: 12,
        title: 'Credentialed (logged into physician site)',
        isChecked: false,
      },
    ],
  },
  {
    id: 2,
    title: 'User entered',
    isChecked: false,
    items: [
      {
        id: 21,
        title: 'HRA',
        isChecked: false,
      },
      {
        id: 22,
        title: 'Biometric Tracker',
        isChecked: false,
      },
      {
        id: 23,
        title: 'Online Physician Form User Entry',
        isChecked: false,
      },
    ],
  },
  {
    id: 3,
    title: 'Admin entered',
    isChecked: false,
  },
];

export const addBiometricList: any[] = [
  {
    id: 1,
    title: 'Weight & Height',
  },
  {
    id: 2,
    title: 'Blood Pressure',
  },
  {
    id: 3,
    title: 'Blood Glucose',
  },
  {
    id: 4,
    title: 'Cholesterol',
  },
  {
    id: 5,
    title: 'Body Fat',
  },
  {
    id: 6,
    title: 'Measurements',
  },
];

export const billingFrequencyList: any[] = [
  { id: 4, title: 'Bi-Annual' },
  { id: 1, title: 'Annual' },
  { id: 2, title: 'Quarterly' },
  { id: 3, title: 'Monthly' },
];

export const algorithmValueList: any[] = [
  { id: 1, title: '-1' },
  { id: 2, title: '-2' },
  { id: 3, title: '0' },
  { id: 4, title: '1' },
];

export const questionTypeList: any[] = [
  { id: 'TrueFalse', title: 'True False' },
  { id: 'MultipleQuestion', title: 'Multiple Question' },
  { id: 'MultipleChoice', title: 'Multiple Choice' },
  { id: 'MultipleResponse', title: 'Multiple Response' },
  { id: 'MatchingDropDown', title: 'Matching Drop-Down' },
  { id: 'Hotspot', title: 'Hotspot' },
  { id: 'FillInTheBlanks', title: 'Fill In The Blanks' },
  { id: 'MatchingDragDrop', title: 'Matching Drag & Drop' },
];

export const biometricList: any[] = [{ id: 1, title: 'Weight' }];

export const activityTypeList: any[] = [
  { id: 'Most Steps Wins', title: 'Most Steps Wins' },
  { id: 'Daily Goal', title: 'Daily Goal' },
];

export const hraQuestionsList: any[] = [
  { id: 1, title: 'Current Health' },
  { id: 2, title: 'Prevention' },
  { id: 3, title: 'Nutrition' },
  { id: 4, title: 'Exercise' },
  { id: 5, title: 'Emotional Health' },
  { id: 6, title: 'Biometrics (optional)' },
];

export const translationAssessmentsList: any[] = [
  { id: 'hra', title: 'HRA' },
  { id: 'eha', title: 'EHA' },
];

export const translationVideosList: any[] = [
  { id: 'video', title: 'Video' },
  { id: 'category', title: 'Category' },
  { id: 'focus', title: 'Focus' },
  { id: 'equipment', title: 'Equipment' },
  { id: 'series', title: 'Series' },
  { id: 'instruction', title: 'Instruction' },
  { id: 'difficulty', title: 'Difficulty' },
  { id: 'durationrange', title: 'Duration Range' },
];

export const criteriaList: any[] = [
  { id: 'Reduce', title: 'Reduce' },
  { id: 'Maintain', title: 'Maintain' },
  { id: 'Increase', title: 'Increase' },
];

export const answerRiskRatingList: any[] = [
  { id: 0, name: 'Low Risk' },
  { id: 1, name: 'Medium Risk' },
  { id: 2, name: 'High Risk' },
];

export const multiDropDownList: any[] = [
  { id: 0, name: 'Dropdown No. 1' },
  { id: 1, name: 'Dropdown No. 2' },
];

export const hraQuestionTypeList: any[] = [
  {
    id: 0,
    name: 'Radio Button',
  },
  {
    id: 1,
    name: 'Checkboxes',
  },
  {
    id: 2,
    name: 'Dropdown',
  },
  {
    id: 3,
    name: 'Multi Dropdown (2)',
  },
];

export const hraQuestionShowToList: any[] = [
  {
    id: 0,
    name: 'Both',
  },
  {
    id: 1,
    name: 'Male',
  },
  {
    id: 2,
    name: 'Female',
  },
];

export const challengeTypeList: any[] = [
  { id: 'Football', title: 'Fantasy Football', activityId: 21 },
  { id: 'Weight_progress', title: 'Weight Loss', activityId: 21 },
];

export const challengeType: any[] = [
  { id: 'B', title: 'Biometric Results Challenge' },
  { id: 'A', title: 'Activity Challenge' },
  { id: 'H', title: 'Healthy Habits' },
  { id: 'E', title: 'External Link Challenge' },
  { id: 'R', title: 'Recipe Challenge' },
];

export const formCustomizationTypeList: any[] = [
  { id: 1, title: 'Physician Visit Form' },
  { id: 2, title: 'Dental Visit Form' },
  { id: 3, title: 'Optometry/ Ophthalmology Visit Form' },
  { id: 5, title: 'Biometric Screening Form' },
  { id: 6, title: 'Age/Gender Preventive Screening Form' },
];

export const physicianUserTypeList: any[] = [
  { id: 1, title: 'Physician' },
  { id: 4, title: 'Dentist' },
  { id: 24, title: 'Optometrist' },
];

export const organizationTypeList: any[] = [
  {
    id: 1,
    company_type: 'Brokerage Firm',
  },
  {
    id: 2,
    company_type: 'Health Care Organization',
  },
  {
    id: 3,
    company_type: 'Normal Organization',
  },
];

export const frequencyType: any[] = [
  { id: 'D', title: 'Daily' },
  { id: 'W', title: 'Weekly' },
  { id: 'M', title: 'Monthly' },
  { id: 'Y', title: 'Yearly' },
  { id: 'U', title: 'Unlimited' },
];

export const openType: any[] = [
  { id: 0, title: 'Default' },
  { id: 4, title: 'Popup Without Link' },
  { id: 1, title: 'Popup With Internal Link' },
  { id: 5, title: 'Popup With External Link' },
  { id: 2, title: 'Internal Link' },
  { id: 3, title: 'External Link' },
];

export const optionsFrequencyType: any[] = [
  { id: 'OY', title: 'Once Per Year' },
  { id: 'TY', title: 'Twice Per Year' },
];

export const campaignActivityFullFormType = [
  {
    title: 'QR :',
    name: 'Qty Required',
  },
  {
    title: 'RBU :',
    name: 'Required by User?',
  },
  {
    title: 'RBS :',
    name: 'Required by Spouse?',
  },
  {
    title: 'MFEP :',
    name: 'Max Frequency to Earn Points',
  },
  {
    title: 'PFE :',
    name: 'Points for Each',
  },
  {
    title: 'MPPC :',
    name: 'Max Points Per Campaign',
  },
  {
    title: 'MAC :',
    name: 'Minimum Activity Check',
  },
  {
    title: 'FWGB :',
    name: 'Food & Water - Goal Based',
  },
  {
    title: 'WGB :',
    name: 'Water - Goal Based',
  },
  {
    title: 'FGB :',
    name: 'Food - Goal Based',
  },
  {
    title: 'TSEP :',
    name: 'Total Steps To Earn Points',
  },
];

export const activityChallengeTypeList: any[] = [
  { id: 'Olympics', title: 'Olympics', activityId: 7 },
  { id: 'Fitness', title: 'Fitness', activityId: 7 },
  { id: 'Hydrate', title: 'Hydrate', activityId: 10 },
  { id: 'Sleep_Tracking', title: 'Sleep Tracking', activityId: 2535 },
  { id: 'Football_step', title: 'Fantasy Football', activityId: 11 },
  { id: 'Trek_step', title: 'Trek Layout', activityId: 11 },
  { id: 'Move_more', title: 'Move More', activityId: 11 },
  {
    id: 'Random_Acts_of_Kindness',
    title: 'Acts of Kindness Challenge',
    activityId: 11,
  },
  { id: 'Relay_race', title: 'Virtual Relay Race', activityId: 11 },
  { id: 'Mile_layout', title: 'Mile Layout', activityId: 11 },
];

export const challengeStatus: any[] = [
  {
    id: 'All',
    title: 'All Challenges',
  },
  {
    id: 1,
    title: 'Active Challenges',
  },
  {
    id: 0,
    title: 'Inactive Challenges',
  },
];

export const challengeIcons: any[] = [
  {
    id: 1,
    icon: '/images/challenge_icons/sleep_challenge.png',
  },
  {
    id: 2,
    icon: '/images/challenge_icons/step_challenge.png',
  },
  {
    id: 3,
    icon: '/images/challenge_icons/steps_challenge.png',
  },
  {
    id: 4,
    icon: '/images/challenge_icons/stress_less.png',
  },
  {
    id: 5,
    icon: '/images/challenge_icons/team_step_challenge.png',
  },
  {
    id: 6,
    icon: '/images/challenge_icons/trek_layout_challenge.png',
  },
  {
    id: 7,
    icon: '/images/challenge_icons/trek_layout_commitment_challenge.png',
  },
  {
    id: 8,
    icon: '/images/challenge_icons/visit_the_world.png',
  },
  {
    id: 9,
    icon: '/images/challenge_icons/biked_miles_challenge.png',
  },
  {
    id: 10,
    icon: '/images/challenge_icons/bingo_challenge.png',
  },
  {
    id: 11,
    icon: '/images/challenge_icons/biometric_football.png',
  },
  {
    id: 12,
    icon: '/images/challenge_icons/internal_challenge.png',
  },
  {
    id: 13,
    icon: '/images/challenge_icons/fitness_challenge.png',
  },
  {
    id: 14,
    icon: '/images/challenge_icons/football_3step.png',
  },
  {
    id: 15,
    icon: '/images/challenge_icons/healthy_eating_abc.png',
  },
  {
    id: 16,
    icon: '/images/challenge_icons/healthy_habit.png',
  },
  {
    id: 17,
    icon: '/images/challenge_icons/holiday_maintain_dont_gain.png',
  },
  {
    id: 18,
    icon: '/images/challenge_icons/hydrate_challenge.png',
  },
  {
    id: 19,
    icon: '/images/challenge_icons/hydrate_team_challenge.png',
  },
  {
    id: 20,
    icon: '/images/challenge_icons/move_more_challenge.png',
  },
  {
    id: 21,
    icon: '/images/challenge_icons/nourish_your_body.png',
  },
  {
    id: 22,
    icon: '/images/challenge_icons/olympics_challenge.png',
  },
  {
    id: 23,
    icon: '/images/challenge_icons/pay_it_forward.png',
  },
  {
    id: 24,
    icon: '/images/challenge_icons/random_act_of_kindness_challenge.png',
  },
  {
    id: 25,
    icon: '/images/challenge_icons/recipe_challenge.png',
  },
  {
    id: 26,
    icon: '/images/challenge_icons/relay_race_challenge.png',
  },
  {
    id: 27,
    icon: '/images/challenge_icons/weight_progress_team.png',
  },
];

export const packageList: any[] = [
  { id: 1, title: 'Data Collection' },
  { id: 2, title: 'Technology Support' },
  { id: 3, title: 'Total Health' },
  { id: 4, title: 'Tobacco Cessation Program' },
  { id: 5, title: 'Ad hoc' },
];

export const pluginList: any[] = [
  {
    id: 'Activity',
    name: 'Activity',
    infoButtonContent:
      'This plugin allows you to add new activities and is integrated across various modules (such as Incentives and Plans). You can create custom activities for modules like Quicklink and Event, and even configure auto-generated activities from the backend.',
  },
  {
    id: 'Activitytracker',
    name: 'Activity Tracker',
    infoButtonContent:
      'Admins can create custom activities using this plugin, which can be used in forms within the Activity Form and Reimbursement modules.',
  },
  {
    id: 'Automaticreport',
    name: 'Automatic Report',
    infoButtonContent: (
      <Box>
        <Typography marginBottom={0.625}>
          This plugin adds advanced reporting options. Users can:
        </Typography>
        <ul>
          <li>
            <Typography marginBottom={0.375}>
              Download Reports on Demand: Filter and download reports manually
              from the Reports module.
            </Typography>
          </li>
          <li>
            <Typography marginBottom={0.375}>
              Schedule Reports Automatically: Set up reports to be generated and
              sent at specific times, days, or recurring intervals.
            </Typography>
          </li>
          <li>
            <Typography marginBottom={0.375}>
              With this feature enabled, organization admins can manage and
              automate their reporting process with ease.
            </Typography>
          </li>
        </ul>
      </Box>
    ),
  },
  {
    id: 'Challenge',
    name: 'Challenge',
    infoButtonContent:
      'This plugin allows the organization’s admin and campaign managers to schedule challenges. Once a challenge is scheduled, all users automatically gain access to the Challenge module and can participate.',
  },
  {
    id: 'Chat',
    name: 'Chat',
    infoButtonContent:
      'This Plugin enables users to communicate with each other via chat directly on the platform. ',
  },
  { id: 'Claim', name: 'Claim', infoButtonContent: '' },
  { id: 'Coach', name: 'Coach', infoButtonContent: '' },
  {
    id: 'Communication',
    name: 'Communication',
    infoButtonContent:
      'This plugin lets organization admins customize system-generated communication templates. If turned off, the admin will only have access to the default templates.',
  },
  {
    id: 'Covid',
    name: 'Covid',
    infoButtonContent:
      'This plugin manages COVID-related settings for organizations, including form verification and user access.',
  },
  {
    id: 'Deviceconfigurations',
    name: 'Device Configurations',
    infoButtonContent:
      'This plugin enables users to connect their health and fitness devices to the platform. Tech team also use this to integrate external platforms like Fitbit, Google Fit, and more.',
  },
  {
    id: 'Diseasemanagement',
    name: 'Disease Management',
    infoButtonContent:
      'This Plugin enables users to create custom disease forms.',
  },
  {
    id: 'Documentmanagement',
    name: 'Document Management',
    infoButtonContent:
      'This plugin allows users to store, organize, and manage important documents within the platform, making it easy to access and share information by creating Quicklinks.',
  },
  {
    id: 'Emotionalwellbeing',
    name: 'Emotional Wellbeing',
    infoButtonContent:
      'Once this plugin is activated, users gain access to various media content, including videos, categorized posts, and resources related to emotional wellbeing',
  },
  {
    id: 'Events',
    name: 'Events',
    infoButtonContent:
      'With this plugin, organization admins and champion managers can create and schedule events. Once an event is scheduled, all users will have access to the Event module to view and participate.',
  },
  { id: 'Healthcheckup', name: 'Health Checkup', infoButtonContent: '' },
  { id: 'Hra', name: 'Hra', infoButtonContent: '' },
  {
    id: 'Incentive',
    name: 'Incentive',
    infoButtonContent:
      'Enabling this plugin gives full access to the campaign management. This includes creating campaigns, adding rewards, tracking user activities, managing categories, and generating detailed reports.',
  },
  {
    id: 'Internalmail',
    name: 'Internal Mail',
    infoButtonContent:
      'This Plugin lets the Global Coach send internal emails to users directly through the platform. These messages can be viewed within the system, but no external emails are sent.',
  },
  {
    id: 'Languagetext',
    name: 'Language Text',
    infoButtonContent:
      'This plugin allows organizations to enable multiple languages within their system, making the platform accessible to a broader audience.',
  },
  {
    id: 'Media',
    name: 'Media',
    infoButtonContent:
      'When this plugin is enabled, users can access media-related content such as videos, categorized posts, and other media resources.',
  },
  {
    id: 'Myplan',
    name: 'My Plan',
    infoButtonContent:
      'This plugin allows organization admins and champion managers to schedule plans for users, ensuring everyone has access to the My Plan module.',
  },
  {
    id: 'Quicklink',
    name: 'Quick Link',
    infoButtonContent:
      'This plugin allows organization admins and champion managers to create quicklinks. Once set up, all users can access these quicklinks within the Quicklink module.',
  },
  {
    id: 'Quiz',
    name: 'Quiz',
    infoButtonContent:
      'With this plugin, organization admins and campaign managers can schedule quizzes, giving all users access to the Quiz module.',
  },
  {
    id: 'Reimbursements',
    name: 'Reimbursements',
    infoButtonContent:
      'This plugin allows organization admins and champion managers to schedule and manage reimbursements, ensuring all users have access to the reimbursement module.',
  },
  {
    id: 'Sidebar',
    name: 'Sidebar',
    infoButtonContent:
      'This plugin gives organization admins the ability to customize and modify the menu structure for their users.',
  },
  {
    id: 'Trackers',
    name: 'Trackers',
    infoButtonContent:
      'This plugin activates tracking features in the menu, allowing users to log data such as nutrition, exercise, sleep, biometrics, and body measurements. It helps users keep track of their health and progress.',
  },
  {
    id: 'Upcomingactivities',
    name: 'Upcoming Activities',
    infoButtonContent:
      'This plugin allows you to manage and schedule upcoming activities for users, ensuring they are aware of and prepared for what’s coming next.',
  },
];

export const pluginsPathList: any[] = [
  {
    id: 'Activity',
    name: 'Activity',
    path: [],
  },
  {
    id: 'Activitytracker',
    name: 'Activity Tracker',
    path: ['organization-admin/forms/activity-tracker/activities'],
  },
  {
    id: 'Automaticreport',
    name: 'Automatic Report',
    path: ['organization-admin/reports/automatic-report-setting'],
  },
  {
    id: 'Challenge',
    name: 'Challenge',
    path: [
      'organization-admin/challenges/activate-challenges',
      'organization-admin/challenges/schedule-challenges',
      'join-challenges',
      'my-challenges',
    ],
  },
  {
    id: 'Chat',
    name: 'Chat',
    path: [
      'organization-admin/chat/chats',
      'organization-admin/chat/banned-words',
      'organization-admin/chat/chat-settings',
    ],
  },
  {
    id: 'Claim',
    name: 'Claim',
    path: [],
  },
  {
    id: 'Coach',
    name: 'Coach',
    path: [],
  },
  {
    id: 'Communication',
    name: 'Communication',
    path: [
      'organization-admin/communications/campaigns',
      'organization-admin/communications/templates',
      'organization-admin/communications/assets',
      'organization-admin/communications/theme-color',
      'organization-admin/communications/mailing-templates',
    ],
  },
  {
    id: 'Covid',
    name: 'Covid',
    path: ['organization-admin/covid-19/covid-19-settings'],
  },
  {
    id: 'Deviceconfigurations',
    name: 'Device Configurations',
    path: ['device-sync'],
  },
  {
    id: 'Diseasemanagement',
    name: 'Disease Management',
    path: [],
  },
  {
    id: 'Documentmanagement',
    name: 'Document Management',
    path: [
      'organization-admin/documents/document/org-documents',
      'organization-admin/documents/file',
    ],
  },
  {
    id: 'Emotionalwellbeing',
    name: 'Emotional Wellbeing',
    path: [
      'organization-admin/media/emotional-well-being/categories',
      'emotional-well-being/dashboard',
    ],
  },
  {
    id: 'Events',
    name: 'Events',
    path: ['organization-admin/events', 'events'],
  },
  { id: 'Healthcheckup', name: 'Health Checkup', path: [] },
  { id: 'Hra', name: 'Hra', path: [] },
  {
    id: 'Incentive',
    name: 'Incentive',
    path: ['organization-admin/incentive/add-custom-points'],
  },
  {
    id: 'Internalmail',
    name: 'Internal Mail',
    path: ['internal-mail'],
  },
  {
    id: 'Languagetext',
    name: 'Language Text',
    path: [],
  },
  {
    id: 'Media',
    name: 'Media',
    path: [
      'organization-admin/media/media/categories',
      'organization-admin/media/emotional-well-being/categories',
    ],
  },
  {
    id: 'Myplan',
    name: 'My Plan',
    path: ['plans'],
  },
  {
    id: 'Quicklink',
    name: 'Quick Link',
    path: [
      'organization-admin/quicklinks/view-quicklinks/org-quicklinks',
      'organization-admin/quicklinks/quicklink-folders/org-folders',
      'quick-link',
    ],
  },
  {
    id: 'Quiz',
    name: 'Quiz',
    path: ['quizzes'],
  },
  {
    id: 'Reimbursements',
    name: 'Reimbursements',
    path: [
      'organization-admin/forms/reimbursements/activities',
      'Reimbursements',
    ],
  },
  {
    id: 'Sidebar',
    name: 'Sidebar',
    path: [],
  },
  {
    id: 'Trackers',
    name: 'Trackers',
    path: [
      'trackers/sleep',
      'covid-passport',
      'trackers/nutrition',
      'trackers/exercise',
      'trackers/measurements',
      'trackers/biometrics',
    ],
  },
  {
    id: 'Upcomingactivities',
    name: 'Upcoming Activities',
    path: ['organization-admin/upcoming-activities/settings'],
  },
];

export const timezonesList: any[] = [
  {
    id: 1,
    timezone_name: 'UTC',
    timezone_desc: 'UTC',
    timezone_value: 'UTC',
    status: 1,
  },
  {
    id: 2,
    timezone_name: 'Pacific/Kwajalein',
    timezone_desc: '(GMT -12:00) Eniwetok, Kwajalein',
    timezone_value: 'Eniwetok, Kwajalein',
    status: 1,
  },
  {
    id: 3,
    timezone_name: 'Pacific/Samoa',
    timezone_desc: '(GMT -11:00) Midway Island, Samoa',
    timezone_value: 'Midway Island, Samoa',
    status: 1,
  },
  {
    id: 4,
    timezone_name: 'Pacific/Honolulu',
    timezone_desc: '(GMT -10:00) Hawaii',
    timezone_value: 'Hawaii',
    status: 1,
  },
  {
    id: 5,
    timezone_name: 'America/Anchorage',
    timezone_desc: '(GMT -9:00) Alaska',
    timezone_value: 'Alaska',
    status: 1,
  },
  {
    id: 6,
    timezone_name: 'America/Los_Angeles',
    timezone_desc: '(GMT -8:00) Pacific Time (US & Canada)',
    timezone_value: 'Pacific Time',
    status: 1,
  },
  {
    id: 7,
    timezone_name: 'America/Denver',
    timezone_desc: '(GMT -7:00) Mountain Time (US & Canada)',
    timezone_value: 'Mountain Time',
    status: 1,
  },
  {
    id: 8,
    timezone_name: 'America/Chicago',
    timezone_desc: '(GMT -6:00) Central Time (US & Canada), Mexico City',
    timezone_value: 'Central Time',
    status: 1,
  },
  {
    id: 9,
    timezone_name: 'America/New_York',
    timezone_desc: '(GMT -5:00) Eastern Time (US & Canada), Bogota, Lima',
    timezone_value: 'Eastern Time',
    status: 1,
  },
  {
    id: 10,
    timezone_name: 'Atlantic/Bermuda',
    timezone_desc: '(GMT -4:00) Atlantic Time (Canada), Caracas, La Paz',
    timezone_value: 'Atlantic Time',
    status: 1,
  },
  {
    id: 11,
    timezone_name: 'Canada/Newfoundland',
    timezone_desc: '(GMT -3:30) Newfoundland',
    timezone_value: 'Newfoundland',
    status: 1,
  },
  {
    id: 12,
    timezone_name: 'Brazil/East',
    timezone_desc: '(GMT -3:00) Brazil, Buenos Aires, Georgetown',
    timezone_value: 'Brazil, Buenos Aires, Georgetown',
    status: 1,
  },
  {
    id: 13,
    timezone_name: 'Atlantic/Azores',
    timezone_desc: '(GMT -2:00) Mid-Atlantic',
    timezone_value: 'Mid-Atlantic',
    status: 1,
  },
  {
    id: 14,
    timezone_name: 'Atlantic/Cape_Verde',
    timezone_desc: '(GMT -1:00 hour) Azores, Cape Verde Islands',
    timezone_value: 'Azores, Cape Verde Islands',
    status: 1,
  },
  {
    id: 15,
    timezone_name: 'Europe/London',
    timezone_desc: '(GMT) Western Europe Time, London, Lisbon, Casablanca',
    timezone_value: 'Western Europe Time, London, Lisbon, Casablanca',
    status: 1,
  },
  {
    id: 16,
    timezone_name: 'Europe/Brussels',
    timezone_desc: '(GMT +1:00 hour) Brussels, Copenhagen, Madrid, Paris',
    timezone_value: 'Brussels, Copenhagen, Madrid, Paris',
    status: 1,
  },
  {
    id: 17,
    timezone_name: 'Europe/Helsinki',
    timezone_desc: '(GMT +2:00) Kaliningrad, South Africa',
    timezone_value: 'Kaliningrad, South Africa',
    status: 1,
  },
  {
    id: 18,
    timezone_name: 'Asia/Baghdad',
    timezone_desc: '(GMT +3:00) Baghdad, Riyadh, Moscow, St. Petersburg',
    timezone_value: 'Baghdad, Riyadh, Moscow, St. Petersburg',
    status: 1,
  },
  {
    id: 19,
    timezone_name: 'Asia/Tehran',
    timezone_desc: '(GMT +3:30) Tehran',
    timezone_value: 'Tehran',
    status: 1,
  },
  {
    id: 20,
    timezone_name: 'Asia/Baku',
    timezone_desc: '(GMT +4:00) Abu Dhabi, Muscat, Baku, Tbilisi',
    timezone_value: 'Abu Dhabi, Muscat, Baku, Tbilisi',
    status: 1,
  },
  {
    id: 21,
    timezone_name: 'Asia/Kabul',
    timezone_desc: '(GMT +4:30) Kabul',
    timezone_value: 'Kabul',
    status: 1,
  },
  {
    id: 22,
    timezone_name: 'Asia/Karachi',
    timezone_desc: '(GMT +5:00) Ekaterinburg, Islamabad, Karachi, Tashkent',
    timezone_value: 'Ekaterinburg, Islamabad, Karachi, Tashkent',
    status: 1,
  },
  {
    id: 23,
    timezone_name: 'Asia/Calcutta',
    timezone_desc: '(GMT +5:30) Bombay, Calcutta, Madras, New Delhi',
    timezone_value: 'Bombay, Calcutta, Madras, New Delhi',
    status: 1,
  },
  {
    id: 24,
    timezone_name: 'Asia/Dhaka',
    timezone_desc: '(GMT +6:00) Almaty, Dhaka, Colombo',
    timezone_value: 'Almaty, Dhaka, Colombo',
    status: 1,
  },
  {
    id: 25,
    timezone_name: 'Asia/Bangkok',
    timezone_desc: '(GMT +7:00) Bangkok, Hanoi, Jakarta',
    timezone_value: 'Bangkok, Hanoi, Jakarta',
    status: 1,
  },
  {
    id: 26,
    timezone_name: 'Asia/Hong_Kong',
    timezone_desc: '(GMT +8:00) Beijing, Perth, Singapore, Hong Kong',
    timezone_value: 'Beijing, Perth, Singapore, Hong Kong',
    status: 1,
  },
  {
    id: 28,
    timezone_name: 'Asia/Tokyo',
    timezone_desc: '(GMT +9:00) Tokyo, Seoul, Osaka, Sapporo, Yakutsk',
    timezone_value: 'Tokyo, Seoul, Osaka, Sapporo, Yakutsk',
    status: 1,
  },
  {
    id: 29,
    timezone_name: 'Australia/Adelaide',
    timezone_desc: '(GMT +9:30) Adelaide, Darwin',
    timezone_value: 'Adelaide, Darwin',
    status: 1,
  },
  {
    id: 30,
    timezone_name: 'Pacific/Guam',
    timezone_desc: '(GMT +10:00) Eastern Australia, Guam, Vladivostok',
    timezone_value: 'Eastern Australia, Guam, Vladivostok',
    status: 1,
  },
  {
    id: 31,
    timezone_name: 'Asia/Magadan',
    timezone_desc: '(GMT +11:00) Magadan, Solomon Islands, New Caledonia',
    timezone_value: 'Magadan, Solomon Islands, New Caledonia',
    status: 1,
  },
  {
    id: 32,
    timezone_name: 'Pacific/Fiji',
    timezone_desc: '(GMT +12:00) Auckland, Wellington, Fiji, Kamchatka',
    timezone_value: 'Auckland, Wellington, Fiji, Kamchatka',
    status: 1,
  },
];

export const countryList: any[] = [
  { id: 'United States', name: 'United States' },
  { id: 'Canada', name: 'Canada' },
];

export const stateList: any[] = [
  { id: 1, name: 'Florida' },
  { id: 2, name: 'Colorado' },
  { id: 3, name: 'Missouri' },
  { id: 4, name: 'Pennsylvania' },
  { id: 5, name: 'Texas' },
  { id: 6, name: 'Wisconsin' },
  { id: 7, name: 'Tennessee' },
  { id: 8, name: 'Virginia' },
  { id: 9, name: 'Montana' },
];

export const cityList: any[] = [
  { id: 1, name: 'Anaheim' },
  { id: 2, name: 'Pearland' },
  { id: 3, name: 'Georgetown' },
  { id: 4, name: 'Fishers' },
  { id: 5, name: 'Concord' },
  { id: 6, name: 'Sunnyvale' },
  { id: 7, name: 'Thornton' },
  { id: 8, name: 'Escondido' },
  { id: 9, name: 'Irving' },
  { id: 10, name: 'Westerville' },
];

export const myPlanOrderList: any[] = [
  { id: 0, name: 'End Date' },
  { id: 1, name: 'Percentage Completion' },
];

export const activityTrackerSearchByList: any[] = [
  { id: 'all', name: 'All' },
  { id: 'id', name: 'ID' },
  { id: 'activities', name: 'Activities' },
  { id: 'activity_type', name: 'Activity Type' },
];

export const userSearchByList: any[] = [
  { id: 'username', name: 'Username' },
  { id: 'email', name: 'Email' },
  { id: 'user_id', name: 'User Id' },
  { id: 'full_name', name: 'Full Name' },
  { id: 'org_id', name: 'Organization Id' },
  { id: 'org_name', name: 'Organization Name' },
  { id: 'dept_id', name: 'Department Id' },
  { id: 'dept_name', name: 'Department Name' },
];

export const myPlanCompletionsSearchByList: any[] = [
  { id: 'all', name: 'All' },
  { id: 'user_code', name: 'User Code' },
  { id: 'username', name: 'Username' },
  { id: 'user_name', name: 'Name' },
  { id: 'company_name', name: 'Organization Name' },
];

export const myPlaActivityApprovalSearchByList: any[] = [
  { id: 'all', name: 'All' },
  { id: 'user_code', name: 'User Code' },
  { id: 'username', name: 'Username' },
  { id: 'user_name', name: 'Name' },
  { id: 'plan_name', name: 'Plan Name' },
  { id: 'block_name', name: 'Block Name' },
];

export const quizSearchByList: any[] = [
  { id: 'id', name: 'ID' },
  { id: 'quiz_name', name: 'Quiz Name' },
  { id: 'quiz_type', name: 'Quiz Type' },
];

export const careersSearchByList: any[] = [
  { id: 'name', name: 'Name' },
  { id: 'email', name: 'Email' },
  { id: 'role', name: 'Role' },
  { id: 'mobile', name: 'Mobile No.' },
];

export const quizCategorySearchByList: any[] = [
  { id: 'id', name: 'ID' },
  { id: 'name', name: 'Category Name' },
  { id: 'category_type', name: 'Category Type' },
];

export const userAssessmentSearchByList: any[] = [
  { id: 'username', name: 'Username' },
  { id: 'name', name: 'Name' },
  { id: 'org_name', name: 'Organization Name' },
];

export const physicianCreditRemoveSearchByList: any[] = [
  { id: 'username', name: 'Full Name' },
  { id: 'code', name: 'User Code' },
];

export const organizationSearchByList: any[] = [
  { id: 'org_code', name: 'Organization ID' },
  { id: 'org_name', name: 'Organization Name' },
  { id: 'org_type', name: 'Organization Type' },
];

export const championSearchByList: any[] = [
  { id: 'user_name', name: 'User Name' },
  { id: 'location', name: 'Location' },
  { id: 'department', name: 'Department' },
  { id: 'state', name: 'State' },
  { id: 'city', name: 'City' },
];

export const ehrAssessmentList: any[] = [
  { id: 1, name: 'Current Health' },
  { id: 2, name: 'Prevention' },
  { id: 3, name: 'Nutrition' },
  { id: 4, name: 'Exercise' },
  { id: 5, name: 'Emotional Health' },
  { id: 6, name: 'Biometrics' },
  { id: 7, name: 'Assessment Report' },
];

export const activityTrackerReviewSearchByList: any[] = [
  { id: 'all', name: 'All' },
  { id: 'id', name: 'ID' },
  { id: 'title', name: 'Title' },
  { id: 'name', name: 'Name' },
  { id: 'activities', name: 'Activities' },
];

export const customPointSearchByList: any[] = [
  { id: 'all', name: 'All' },
  { id: 'id', name: 'User Id' },
  { id: 'title', name: 'Username' },
  { id: 'name', name: 'Full Name' },
  { id: 'reward_name', name: 'Reward Name' },
  { id: 'activity_name', name: 'Activity Name' },
  { id: 'point', name: 'Point' },
];

export const assessmentSearchByList: any[] = [
  { id: 'all', name: 'All' },
  { id: 'id', name: 'Id' },
  { id: 'title', name: 'Title' },
  { id: 'name', name: 'Name' },
  { id: 'reward_name', name: 'Activities' },
];

export const assessmentStatusList: any[] = [
  { id: 'all', title: 'All' },
  { id: 0, title: 'Pending' },
  { id: 1, title: 'Approved' },
  { id: 2, title: 'Not Approved' },
];

export const assessmentDateTypeList: any[] = [
  { id: 'activity_date', title: 'Activity Completion Date' },
  { id: 'added_date', title: 'Submitted Date' },
];

export const quizScheduleSearchByList: any[] = [
  { id: 'quiz', name: 'Quiz Name' },
  { id: 'organization', name: 'Organization Name' },
];

export const campaignSearchByList: any[] = [
  { id: 'campaign_name', name: 'Campaign Name' },
  { id: 'organization', name: 'Organization Name' },
];

export const activeChallengesSearchByList: any[] = [
  { id: 'organization', name: 'Organization Name' },
  { id: 'challenge', name: 'Challenge Name' },
  { id: 'schedule_name', name: 'Schedule Name' },
];

export const importRequestUserSearchByList: any[] = [
  { id: 1, title: 'Organization Name' },
];

export const eventSearchByList: any[] = [
  { id: 'event', title: 'Event Name' },
  { id: 'organization', title: 'Organization Name' },
  { id: 'global', title: 'Global Event' },
];

export const healthyHabitList: any[] = [
  { id: 'Normal', title: 'Week Layout' },
  { id: 'Bingo_layout', title: 'Bingo Layout' },
  {
    id: 'Healthy_habit_activity_layout',
    title: 'Activity Layout',
  },
];

export const frequencyList = [
  { id: 1, title: 'All' },
  { id: 2, title: 'Daily' },
  { id: 3, title: 'Weekly' },
  { id: 4, title: 'Bi-Weekly' },
  { id: 5, title: 'Monthly' },
  { id: 6, title: 'Yearly' },
];

export const orgStatusList: any[] = [
  { id: 'all', title: 'All' },
  { id: 0, title: 'Live' },
  { id: 1, title: 'Testing' },
];

export const statusList: any[] = [
  { id: 2, title: 'All' },
  { id: 1, title: 'Active' },
  { id: 0, title: 'Inactive' },
];

export const campaignStatusList: any[] = [
  { id: 0, title: 'Pending' },
  { id: 1, title: 'In Progress' },
  { id: 2, title: 'Complete' },
  { id: 4, title: 'Draft' },
  { id: 7, title: 'Get in approval' },
  { id: 6, title: 'Rejected' },
  { id: 9, title: 'Pause' },
  { id: 10, title: 'Get Restart Request' },
];

export const importRequestStatusList: any[] = [
  { id: 2, title: 'All' },
  { id: 1, title: 'Completed' },
  { id: 0, title: 'In progress' },
];

export const approvalsList: any[] = [
  { id: 2, title: 'All' },
  { id: 1, title: 'Auto' },
  { id: 0, title: 'Manual' },
];

export const timeLineList: any[] = [
  { id: 1, title: '1 month' },
  { id: 2, title: '2 month' },
  { id: 3, title: '3 month' },
  { id: 6, title: '6 month' },
  { id: 9, title: '9 month' },
  { id: 12, title: '12 month' },
];

export const commonStatusList: any[] = [
  { id: 3, title: 'All' },
  { id: 1, title: 'Approved' },
  { id: 0, title: 'Pending' },
  { id: 2, title: 'Decline' },
];

export const eligibilitySettingList: any[] = [
  { id: 0, name: 'All' },
  { id: 1, name: 'Eligible' },
  { id: 2, name: 'Not Eligible' },
  { id: 7, name: 'All User' },
  { id: 8, name: 'All Spouse' },
  { id: 3, name: 'Eligible Users' },
  { id: 4, name: 'Not Eligible Users' },
  { id: 5, name: 'Eligible Spouse' },
  { id: 6, name: 'Not Eligible Spouse' },
];

export const organizationAdminEngagementTabSettingsList: any[] = [
  {
    id: 1,
    name: 'Combined (all employees & spouses on/off plan-entire company)',
  },
  { id: 2, name: 'Employees (all employees within the company)' },
  { id: 3, name: 'Spouses (all spouses within the company)' },
  { id: 4, name: 'On health plan (employee)' },
  { id: 5, name: 'Off health plan (employee)' },
  { id: 6, name: 'On health plan (spouse)' },
  { id: 7, name: 'Off health plan (spouse)' },
  { id: 8, name: 'Combined On Health Plan (employee & spouse)' },
  { id: 9, name: 'Combined Off Health Plan (employee & spouse)' },
];

export const eligibilityList: any[] = [
  { id: 0, name: 'All' },
  { id: 1, name: 'Eligible' },
  { id: 2, name: 'Not Eligible' },
  { id: 3, name: 'Eligible Users' },
  { id: 4, name: 'Not Eligible Users' },
  { id: 5, name: 'Eligible Spouse' },
  { id: 6, name: 'Not Eligible Spouse' },
];

export const campaignEligibilityList: any[] = [
  { id: 7, name: 'User' },
  { id: 3, name: 'Eligible User' },
  { id: 4, name: 'Not Eligible User' },
];

export const visibilityList: any[] = [
  { id: 0, name: 'All' },
  { id: 1, name: 'Department' },
  { id: 2, name: 'Location' },
];

export const organizationsTabList = (organizationId: number) => [
  {
    id: 1,
    icon: <GeneralSettingIcon />,
    name: 'General Settings',
    pathname: `/organizations/${organizationId}/general-settings`,
  },
  {
    id: 2,
    icon: <CustomizeDashboardIcon />,
    name: 'Customize Dashboard',
    pathname: `/organizations/${organizationId}/dashboard`,
  },
  {
    id: 3,
    icon: <DepartmentOrgIcon />,
    name: 'Departments',
    pathname: `/organizations/${organizationId}/departments`,
  },
  {
    id: 4,
    icon: <LocationOrgIcon />,
    name: 'Locations',
    pathname: `/organizations/${organizationId}/locations`,
  },
  {
    id: 5,
    icon: <GeneralSettingIcon />,
    name: 'Active Plugins',
    pathname: '#',
  },
  {
    id: 6,
    icon: <ResetPasswordIcon />,
    name: 'Reset Password',
    pathname: '#',
  },
  {
    id: 7,
    icon: <AssignLanguageIcon />,
    name: 'Assign Languages',
    pathname: '#',
  },
  {
    id: 8,
    icon: <ZipPasswordIcon />,
    name: 'Automatic Report Password',
    pathname: '#',
  },
  {
    id: 9,
    icon: <CleanChatIcon />,
    name: 'Clean Chat',
    pathname: '#',
  },
  {
    id: 10,
    icon: <FrequencyIcon />,
    name: 'Census Frequency',
    pathname: '#',
  },
  {
    id: 11,
    icon: <AgreementIcon />,
    name: 'Agreement',
    pathname: '#',
  },
  {
    id: 12,
    icon: <FrequencyIcon />,
    name: 'Documents',
    pathname: `/organizations/${organizationId}/documents`,
  },
  {
    id: 13,
    icon: <GeneralSettingIcon />,
    name: 'Manage Diseases',
    pathname: '#',
  },
  {
    id: 14,
    icon: <WidgetManagementIcon />,
    name: 'Upcoming Activities',
    pathname: `/organizations/${organizationId}/upcoming-activities`,
  },
  {
    id: 15,
    icon: <QuickLinkIcon />,
    name: 'Quicklink',
    pathname: `/organizations/${organizationId}/quicklink`,
  },
  {
    id: 16,
    icon: <SupportInfoIcon />,
    name: 'Support Info',
    pathname: `/organizations/${organizationId}/support-info`,
  },
];

export const quizTabList = (quizId: number) => [
  {
    id: 1,
    icon: <QuestionIcon />,
    name: 'Add Questions',
    pathname: `/quizzes/quiz/${quizId}/view-questions`,
  },
  {
    id: 2,
    icon: <ViewQuestionsIcon />,
    name: 'View Questions',
    pathname: `/quizzes/quiz/${quizId}/view-questions`,
  },
  {
    id: 3,
    icon: <AddIcon />,
    name: 'Add Sections',
    pathname: `/quizzes/quiz/${quizId}/view-sections`,
  },
  {
    id: 4,
    icon: <ViewIcon />,
    name: 'View Sections',
    pathname: `/quizzes/quiz/${quizId}/view-sections`,
  },
];

export const organizationCheckList = {
  registrationOptionRadio: [
    {
      name: 'Custom Username',
      infoButtonContent:
        'Enabling this setting allows users to create a personalized username.',
      value: 1,
    },
  ],
  registrationOptionBelowRadio: [
    {
      name: 'Do not allow users to change their username',
      value: 1,
    },
    {
      name: 'Allow users to change their username',
      value: 0,
    },
  ],
  spouseRadio: [
    {
      name: 'Spouse',
      value: 0,
    },
    {
      name: 'Spouse / Domestic Partner',
      value: 1,
    },
  ],
  organizationHealthAssessmentBasedOnRadio: [
    {
      name: 'Partial',
      value: 0,
    },
    {
      name: 'Complete',
      value: 1,
    },
  ],
  selectAccess: [
    {
      name: 'Allow users that are logged in for this organization',
      value: 1,
    },
    {
      name: 'Allow anyone (Open to anyone on the internet)',
      value: 0,
    },
  ],
  registrationOption: [
    {
      key: 'chat_with_coach',
      name: 'Allow user to direct chat with coach.',
      infoButtonContent:
        'When this setting is enabled, users will have the option to chat directly with their assigned coach.',
      isCheck: 0,
    },
    {
      key: 'census_status',
      name: 'Enable custom fields for census upload.',
      isCheck: 0,
    },
    {
      key: 'is_internationalization',
      name: 'Enable translation.',
      infoButtonContent:
        'Select this option to provide the organization with access to multiple languages across all users within the system.',
      isCheck: 0,
    },
    {
      key: 'allow_password',
      name: 'Date of Birth(DOB) As default password for new user.',
      infoButtonContent: `Enable this setting to use the user's date of birth (in MM-DD-YYYY, MM/DD/YYYY, or MMDDYYYY format) as their initial password. Users will be prompted to change their password upon first login.`,
      isCheck: 0,
    },
  ],
  spouse: [
    {
      key: 'agreement_status',
      name: 'Show Spouse Authorization Popup.',
      infoButtonContent:
        'When activated, this setting will prompt users to agree to the authorization content before they can proceed further.',
      isCheck: 0,
    },
    {
      key: 'spouse_email_collection_on_off',
      name: 'Spouse Email Collection Enable.',
      infoButtonContent:
        'By default, we create a dummy email address with the domain @preventioncloud.com for users who do not provide their email. When this setting is enabled, Users will receive a popup on every login prompting them to enter their email address until it is provided.',
      isCheck: 0,
    },
    {
      key: 'spouse_email_collection_required',
      name: 'Spouse Email Collection Required.',
      infoButtonContent:
        'If this setting is turned on, users will be automatically logged out if they do not provide their email address and close the popup. If disabled, users can continue using the platform but will receive the popup repeatedly until their email is entered.',
      isCheck: 0,
    },
    {
      key: 'spouse_widget',
      name: 'Spouse Registration Widget',
      infoButtonContent:
        'Enabling this setting will display a widget on the user dashboard that allows users to invite their spouse to register for an account.',
      isCheck: 0,
    },
  ],
  healthAssessment: [
    {
      key: 'ha_biomatricstep_hs',
      name: 'Show Health assessment Biometrics step.',
      isCheck: 0,
    },
    {
      key: 'hide_assessment',
      name: 'Hide assessment questions and the assessment results menu from user side.',
      isCheck: 0,
    },
  ],
  covid19: [
    {
      key: 'covid_menu',
      name: 'Enable COVID-19 Popup/Menu.',
      infoButtonContent:
        'User will be able to see the covid-19 popup if this is activated.',
      isCheck: 0,
    },
    {
      key: 'passport_menu',
      name: 'Enable COVID-19 Passport/Menu.',
      infoButtonContent:
        'User will be able to see the covid-19 Passport if this is activated.',
      isCheck: 0,
    },
  ],
  sso: [
    {
      key: 'allow_du_login',
      name: 'Allow User to direct login',
      isCheck: 1,
    },
    {
      key: 'allow_ds_login',
      name: 'Allow Spouse to direct login',
      isCheck: 1,
    },
  ],
  program: [
    {
      key: 'editable_pdf',
      name: 'Enable Form Editing.',
      infoButtonContent: `By enabling this, the Org admin will have the option to change the form's (Physician Form, Tobacco Affidavit, Dental Visit Form, Optometrist Form, Age/Gender Form, Biometric Screening Form) content as per their requirement & all users will get the updated form when downloading.`,
      isCheck: 0,
    },
  ],
  healthForm: [
    {
      key: 'user_form_setting',
      name: 'Enable Health Form',
      infoButtonContent: `Please note, even if this is active users will only see the health form tab when there's some form activated from the org admin, like physician, dental, etc.`,
      isCheck: 0,
    },
  ],
  campaignSettings: [
    {
      key: 'user_form_setting1',
      name: 'Point slider',
      isCheck: 0,
    },
    {
      key: 'user_form_setting2',
      name: 'Spouse',
      isCheck: 0,
    },
  ],
  campaignTabSlider: [
    {
      key: 'user_form_setting3',
      name: 'Activity page action',
      isCheck: 0,
    },
    {
      key: 'user_form_setting4',
      name: 'Dashboard action',
      isCheck: 0,
    },
  ],
  employeeIDShow: [
    {
      name: 'Show',
      value: 1,
    },
    {
      name: 'Do Not Show',
      value: 0,
    },
  ],
  employeeIdRequired: [
    {
      name: 'Required',
      value: 1,
    },
    {
      name: 'Not Required',
      value: 0,
    },
  ],
  assignOption: [
    {
      name: 'Organization',
      value: 0,
    },
    {
      name: 'Locations',
      value: 1,
    },
    {
      name: 'Departments',
      value: 2,
    },
    {
      name: 'States',
      value: 3,
    },
    {
      name: 'Cities',
      value: 4,
    },
  ],
  dashboard: {
    imageOption: [
      {
        name: 'Large Billboard',
        value: 1,
      },
      {
        name: 'Four Small Billboard',
        value: 2,
      },
      {
        name: 'Both',
        value: 3,
      },
    ],
    linkType: [
      {
        name: 'External',
        value: 0,
      },
      {
        name: 'Internal',
        value: 1,
      },
    ],
    displayBasedOn: [
      {
        name: 'All',
        value: 0,
      },
      {
        name: 'From Date',
        value: 1,
      },
      {
        name: 'Date Range',
        value: 2,
      },
    ],
    healthPlan: [
      {
        name: POSSIBLE_TYPE.YES,
        value: 1,
      },
      {
        name: POSSIBLE_TYPE.NO,
        value: 0,
      },
    ],
    cardBackgroundColor: [
      {
        name: 'Auto',
        value: 0,
      },
      {
        name: 'Custom',
        value: 1,
      },
    ],
  },
  displayOption: [
    {
      name: 'Auto Removal date',
      value: 0,
    },
    {
      name: 'Date Range',
      value: 1,
    },
  ],
};

export const largeBillboardList: any[] = [
  {
    largeDesktopImage: NULL,
    largeMobileImage: NULL,
    imageLinkType: organizationCheckList?.dashboard?.linkType[0],
    externalLink: EMPTY_STRING,
    imageOrder: 1,
    displayBasedOn: organizationCheckList?.dashboard?.displayBasedOn[0],
    fromDate: NULL,
    toDate: NULL,
    eligibility: eligibilityList[0],
    visibility: visibilityList[0],
    departments: EMPTY_ARRAY,
    locations: EMPTY_ARRAY,
    healthPlan: organizationCheckList?.dashboard?.healthPlan[1],
    selectHealthPlans: EMPTY_ARRAY,
  },
];

export const fourSmallBillboardList: any[] = [
  {
    smallDesktopImage: NULL,
    smallMobileImage: NULL,
    imageLinkType: organizationCheckList?.dashboard?.linkType[0],
    externalLink: EMPTY_STRING,
    displayBasedOn: organizationCheckList?.dashboard?.displayBasedOn[0],
    fromDate: NULL,
    toDate: NULL,
  },
  {
    smallDesktopImage: NULL,
    smallMobileImage: NULL,
    imageLinkType: organizationCheckList?.dashboard?.linkType[0],
    externalLink: EMPTY_STRING,
    internalLink: NULL,
    displayBasedOn: organizationCheckList?.dashboard?.displayBasedOn[0],
    fromDate: NULL,
    toDate: NULL,
  },
  {
    smallDesktopImage: NULL,
    smallMobileImage: NULL,
    imageLinkType: organizationCheckList?.dashboard?.linkType[0],
    externalLink: EMPTY_STRING,
    internalLink: NULL,
    displayBasedOn: organizationCheckList?.dashboard?.displayBasedOn[0],
    fromDate: NULL,
    toDate: NULL,
  },
  {
    smallDesktopImage: NULL,
    smallMobileImage: NULL,
    imageLinkType: organizationCheckList?.dashboard?.linkType[0],
    externalLink: EMPTY_STRING,
    internalLink: NULL,
    displayBasedOn: organizationCheckList?.dashboard?.displayBasedOn[0],
    fromDate: NULL,
    toDate: NULL,
  },
];

export const moduleListOrganizationTable: any[] = [
  {
    id: 1,
    name: ROLE_NAME[19],
  },
  {
    id: 2,
    name: ROLE_NAME[20],
  },
  {
    id: 3,
    name: ROLE_NAME[22],
  },
  {
    id: 4,
    name: ROLE_NAME[7],
  },
  { id: 5, name: ROLE_NAME[39] },
  {
    id: 6,
    name: ROLE_NAME[25],
  },
  {
    id: 7,
    name: ROLE_NAME[12],
  },
  {
    id: 8,
    name: ROLE_NAME[42],
  },
];

export const pageLimitList: any[] = [
  { id: 10, name: '10' },
  { id: 25, name: '25' },
  { id: 50, name: '50' },
  { id: 100, name: '100' },
];

export const deviceProviderList: any[] = [
  { id: 1, name: 'Garmin' },
  { id: 3, name: 'Jawbone' },
  { id: 4, name: 'Withings' },
  { id: 5, name: 'Google Fit' },
  { id: 6, name: 'Misfit' },
];

export const visibilitySearchByList: any[] = [
  { id: 'all', name: 'All' },
  { id: 0, name: 'Global' },
  { id: 1, name: 'Organization Specific' },
];

export const templatesTypeList: any[] = [
  { id: 0, name: 'All' },
  { id: 1, name: 'Regular' },
  { id: 2, name: 'System Messages' },
  { id: 3, name: 'Challenge' },
  { id: 4, name: 'Incentive' },
  { id: 5, name: 'Quiz' },
  { id: 6, name: 'Event' },
  { id: 7, name: 'Common Challenge' },
];

export const activityVisibilityList: any[] = [
  { id: 0, name: 'Global' },
  { id: 1, name: 'Organization Specific' },
];

export const physicianTypeList: any[] = [
  { id: 1, name: 'Physician' },
  { id: 4, name: 'Dentist' },
  { id: 24, name: 'Optometrist' },
];

export const typeOfInteractionList: any[] = [
  { id: 1, name: 'Phone' },
  { id: 2, name: 'Video Chat' },
  { id: 3, name: 'In Person' },
  { id: 4, name: 'Email' },
  { id: 5, name: 'Text Message' },
];

export const priorityTypeList: any[] = [
  { id: 1, name: 'High' },
  { id: 2, name: 'Medium' },
  { id: 3, name: 'Low' },
];

export const frequencyTypeList: any[] = [
  { id: 0, name: 'Steps' },
  { id: 1, name: 'Miles' },
  { id: 2, name: 'Number of entry' },
];

export const unitSizeList: any[] = [
  { id: 0, name: 'fl oz' },
  { id: 1, name: 'cup' },
  { id: 2, name: 'ml' },
];

export const fontFamilyList: any[] = [
  { id: `'Arial', sans-serif`, name: 'Arial' },
  { id: `'Verdana', sans-serif`, name: 'Verdana' },
  { id: `'Tahoma', sans-serif`, name: 'Tahoma' },
  { id: `'Trebuchet MS', sans-serif`, name: 'Trebuchet MS' },
  { id: `'Gill Sans', sans-serif`, name: 'Gill Sans' },
  { id: `'Lucida Sans', sans-serif`, name: 'Lucida Sans' },
  { id: `'Times New Roman', serif`, name: 'Times New Roman' },
  { id: `'Georgia', serif`, name: 'Georgia' },
  { id: `'Garamond', serif`, name: 'Garamond' },
  { id: `'Palatino Linotype', serif`, name: 'Palatino Linotype' },
  { id: `'Baskerville', serif`, name: 'Baskerville' },
  { id: `'Courier New', monospace`, name: 'Courier New' },
  { id: `'Lucida Console', monospace`, name: 'Lucida Console' },
  { id: `'Monaco', monospace`, name: 'Monaco' },
  { id: `'Comic Sans MS', cursive`, name: 'Comic Sans MS' },
  { id: `'Brush Script MT', cursive`, name: 'Brush Script MT' },
  { id: `'Pacifico', cursive`, name: 'Pacifico' },
  { id: `'Impact', fantasy`, name: 'Impact' },
  { id: `'Papyrus', fantasy`, name: 'Papyrus' },
  { id: `'Lobster', fantasy`, name: 'Lobster' },
];

export const modulesList: any[] = [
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

export const businessRuleFieldsList: any[] = [
  { id: 25, name: 'Org Specific' },
  { id: 1, name: 'Height' },
  { id: 2, name: 'Weight' },
  { id: 3, name: 'BMI' },
  { id: 4, name: 'Systolic' },
  { id: 5, name: 'Diastolic' },
  { id: 6, name: 'Random Blood Glucose' },
  { id: 26, name: 'Fasting Blood Glucose' },
  { id: 7, name: 'A1C' },
  { id: 8, name: 'Total Cholesterol' },
  { id: 9, name: 'HDL Cholesterol' },
  { id: 10, name: 'LDL Cholesterol' },
  { id: 11, name: 'Triglycerides' },
  { id: 12, name: 'Waist Circumference' },
  { id: 13, name: 'HRA - Current Health' },
  { id: 14, name: 'HRA - Prevention' },
  { id: 15, name: 'HRA - Nutrition' },
  { id: 16, name: 'HRA - Exercise' },
  { id: 17, name: 'HRA - Emotional Health' },
  { id: 19, name: 'Tobacco Affidavit' },
  { id: 20, name: 'Physician form' },
  { id: 21, name: 'Dental form' },
  { id: 22, name: 'Optimetric form' },
  { id: 30, name: 'Online Health Assessment' },
];

export const reminderList: any[] = [
  { id: '1', name: 'Before 1 Day' },
  { id: '2', name: 'Before 2 Days' },
  { id: '3', name: 'Before 3 Days' },
  { id: '4', name: 'Before 4 Days' },
  { id: '5', name: 'Before 5 Days' },
  { id: '6', name: 'Before 6 Days' },
  { id: '7', name: 'Before 7 Days' },
  { id: '8', name: 'Before 8 Days' },
  { id: '9', name: 'Before 9 Days' },
  { id: '10', name: 'Before 10 Days' },
];

export const eventTypeList: any[] = [
  { id: 0, name: 'Internal' },
  { id: 1, name: 'Internal (No Join Button)' },
  { id: 2, name: 'External (With External Link)' },
  { id: 3, name: 'Register without selecting a specific date and time' },
];

export const COUNTRIES = [
  { id: 1, name: 'Afghanistan', title: '+93', code: 'AF' },
  { id: 2, name: 'Aland Islands', title: '+358', code: 'AX' },
  { id: 3, name: 'Albania', title: '+355', code: 'AL' },
  { id: 4, name: 'Algeria', title: '+213', code: 'DZ' },
  { id: 5, name: 'AmericanSamoa', title: '+1684', code: 'AS' },
  { id: 6, name: 'Andorra', title: '+376', code: 'AD' },
  { id: 7, name: 'Angola', title: '+244', code: 'AO' },
  { id: 8, name: 'Anguilla', title: '+1264', code: 'AI' },
  { id: 9, name: 'Antarctica', title: '+672', code: 'AQ' },
  { id: 10, name: 'Antigua and Barbuda', title: '+1268', code: 'AG' },
  { id: 11, name: 'Argentina', title: '+54', code: 'AR' },
  { id: 12, name: 'Armenia', title: '+374', code: 'AM' },
  { id: 13, name: 'Aruba', title: '+297', code: 'AW' },
  { id: 14, name: 'Australia', title: '+61', code: 'AU' },
  { id: 15, name: 'Austria', title: '+43', code: 'AT' },
  { id: 16, name: 'Azerbaijan', title: '+994', code: 'AZ' },
  { id: 17, name: 'Bahamas', title: '+1242', code: 'BS' },
  { id: 18, name: 'Bahrain', title: '+973', code: 'BH' },
  { id: 19, name: 'Bangladesh', title: '+880', code: 'BD' },
  { id: 20, name: 'Barbados', title: '+1246', code: 'BB' },
  { id: 21, name: 'Belarus', title: '+375', code: 'BY' },
  { id: 22, name: 'Belgium', title: '+32', code: 'BE' },
  { id: 23, name: 'Belize', title: '+501', code: 'BZ' },
  { id: 24, name: 'Benin', title: '+229', code: 'BJ' },
  { id: 25, name: 'Bermuda', title: '+1441', code: 'BM' },
  { id: 26, name: 'Bhutan', title: '+975', code: 'BT' },
  {
    id: 27,
    name: 'Bolivia, Plurinational State of',
    title: '+591',
    code: 'BO',
  },
  { id: 28, name: 'Bosnia and Herzegovina', title: '+387', code: 'BA' },
  { id: 29, name: 'Botswana', title: '+267', code: 'BW' },
  { id: 30, name: 'Brazil', title: '+55', code: 'BR' },
  { id: 31, name: 'British Indian Ocean Territory', title: '+246', code: 'IO' },
  { id: 32, name: 'Brunei Darussalam', title: '+673', code: 'BN' },
  { id: 33, name: 'Bulgaria', title: '+359', code: 'BG' },
  { id: 34, name: 'Burkina Faso', title: '+226', code: 'BF' },
  { id: 35, name: 'Burundi', title: '+257', code: 'BI' },
  { id: 36, name: 'Cambodia', title: '+855', code: 'KH' },
  { id: 37, name: 'Cameroon', title: '+237', code: 'CM' },
  { id: 38, name: 'Canada', title: '+1', code: 'CA' },
  { id: 39, name: 'Cape Verde', title: '+238', code: 'CV' },
  { id: 40, name: 'Cayman Islands', title: '+ 345', code: 'KY' },
  { id: 41, name: 'Central African Republic', title: '+236', code: 'CF' },
  { id: 42, name: 'Chad', title: '+235', code: 'TD' },
  { id: 43, name: 'Chile', title: '+56', code: 'CL' },
  { id: 44, name: 'China', title: '+86', code: 'CN' },
  { id: 45, name: 'Colombia', title: '+57', code: 'CO' },
  { id: 46, name: 'Comoros', title: '+269', code: 'KM' },
  { id: 47, name: 'Congo', title: '+242', code: 'CG' },
  {
    id: 48,
    name: 'Congo, The Democratic Republic of the Congo',
    title: '+243',
    code: 'CD',
  },
  { id: 49, name: 'Cook Islands', title: '+682', code: 'CK' },
  { id: 50, name: 'Costa Rica', title: '+506', code: 'CR' },
  { id: 51, name: "Cote d'Ivoire", title: '+225', code: 'CI' },
  { id: 52, name: 'Croatia', title: '+385', code: 'HR' },
  { id: 53, name: 'Cuba', title: '+53', code: 'CU' },
  { id: 54, name: 'Cyprus', title: '+357', code: 'CY' },
  { id: 55, name: 'Czech Republic', title: '+420', code: 'CZ' },
  { id: 56, name: 'Denmark', title: '+45', code: 'DK' },
  { id: 57, name: 'Djibouti', title: '+253', code: 'DJ' },
  { id: 58, name: 'Dominica', title: '+1767', code: 'DM' },
  { id: 59, name: 'Dominican Republic', title: '+1849', code: 'DO' },
  { id: 60, name: 'Ecuador', title: '+593', code: 'EC' },
  { id: 61, name: 'Egypt', title: '+20', code: 'EG' },
  { id: 62, name: 'El Salvador', title: '+503', code: 'SV' },
  { id: 63, name: 'Equatorial Guinea', title: '+240', code: 'GQ' },
  { id: 64, name: 'Eritrea', title: '+291', code: 'ER' },
  { id: 65, name: 'Estonia', title: '+372', code: 'EE' },
  { id: 66, name: 'Ethiopia', title: '+251', code: 'ET' },
  { id: 67, name: 'Falkland Islands (Malvinas)', title: '+500', code: 'FK' },
  { id: 68, name: 'Faroe Islands', title: '+298', code: 'FO' },
  { id: 69, name: 'Fiji', title: '+679', code: 'FJ' },
  { id: 70, name: 'France', title: '+33', code: 'FR' },
  { id: 71, name: 'French Guiana', title: '+594', code: 'GF' },
  { id: 72, name: 'French Polynesia', title: '+689', code: 'PF' },
  { id: 73, name: 'Gabon', title: '+241', code: 'GA' },
  { id: 74, name: 'Gambia', title: '+220', code: 'GM' },
  { id: 75, name: 'Georgia', title: '+995', code: 'GE' },
  { id: 76, name: 'Germany', title: '+49', code: 'DE' },
  { id: 77, name: 'Ghana', title: '+233', code: 'GH' },
  { id: 78, name: 'Gibraltar', title: '+350', code: 'GI' },
  { id: 79, name: 'Greece', title: '+30', code: 'GR' },
  { id: 80, name: 'Greenland', title: '+299', code: 'GL' },
  { id: 81, name: 'Grenada', title: '+1473', code: 'GD' },
  { id: 82, name: 'Guadeloupe', title: '+590', code: 'GP' },
  { id: 83, name: 'Guam', title: '+1671', code: 'GU' },
  { id: 84, name: 'Guatemala', title: '+502', code: 'GT' },
  { id: 85, name: 'Guernsey', title: '+44', code: 'GG' },
  { id: 86, name: 'Guinea', title: '+224', code: 'GN' },
  { id: 87, name: 'Guinea-Bissau', title: '+245', code: 'GW' },
  { id: 88, name: 'Guyana', title: '+595', code: 'GY' },
  { id: 89, name: 'Haiti', title: '+509', code: 'HT' },
  { id: 90, name: 'Holy See (Vatican City State)', title: '+379', code: 'VA' },
  { id: 91, name: 'Honduras', title: '+504', code: 'HN' },
  { id: 92, name: 'Hong Kong', title: '+852', code: 'HK' },
  { id: 93, name: 'Hungary', title: '+36', code: 'HU' },
  { id: 94, name: 'Iceland', title: '+354', code: 'IS' },
  { id: 95, name: 'India', title: '+91', code: 'IN' },
  { id: 96, name: 'Indonesia', title: '+62', code: 'ID' },
  {
    id: 97,
    name: 'Iran, Islamic Republic of Persian Gulf',
    title: '+98',
    code: 'IR',
  },
  { id: 98, name: 'Iraq', title: '+964', code: 'IQ' },
  { id: 99, name: 'Ireland', title: '+353', code: 'IE' },
  { id: 101, name: 'Israel', title: '+972', code: 'IL' },
  { id: 102, name: 'Italy', title: '+39', code: 'IT' },
  { id: 103, name: 'Jamaica', title: '+1876', code: 'JM' },
  { id: 104, name: 'Japan', title: '+81', code: 'JP' },
  { id: 106, name: 'Jordan', title: '+962', code: 'JO' },
  { id: 107, name: 'Kazakhstan', title: '+77', code: 'KZ' },
  { id: 108, name: 'Kenya', title: '+254', code: 'KE' },
  { id: 109, name: 'Kiribati', title: '+686', code: 'KI' },
  {
    id: 110,
    name: "Korea, Democratic People's Republic of Korea",
    title: '+850',
    code: 'KP',
  },
  { id: 111, name: 'Korea, Republic of South Korea', title: '+82', code: 'KR' },
  { id: 112, name: 'Kuwait', title: '+965', code: 'KW' },
  { id: 113, name: 'Kyrgyzstan', title: '+996', code: 'KG' },
  { id: 114, name: 'Laos', title: '+856', code: 'LA' },
  { id: 115, name: 'Latvia', title: '+371', code: 'LV' },
  { id: 116, name: 'Lebanon', title: '+961', code: 'LB' },
  { id: 117, name: 'Lesotho', title: '+266', code: 'LS' },
  { id: 118, name: 'Liberia', title: '+231', code: 'LR' },
  { id: 119, name: 'Libyan Arab Jamahiriya', title: '+218', code: 'LY' },
  { id: 120, name: 'Liechtenstein', title: '+423', code: 'LI' },
  { id: 121, name: 'Lithuania', title: '+370', code: 'LT' },
  { id: 122, name: 'Luxembourg', title: '+352', code: 'LU' },
  { id: 123, name: 'Macao', title: '+853', code: 'MO' },
  { id: 124, name: 'Macedonia', title: '+389', code: 'MK' },
  { id: 125, name: 'Madagascar', title: '+261', code: 'MG' },
  { id: 126, name: 'Malawi', title: '+265', code: 'MW' },
  { id: 127, name: 'Malaysia', title: '+60', code: 'MY' },
  { id: 128, name: 'Maldives', title: '+960', code: 'MV' },
  { id: 129, name: 'Mali', title: '+223', code: 'ML' },
  { id: 130, name: 'Malta', title: '+356', code: 'MT' },
  { id: 131, name: 'Marshall Islands', title: '+692', code: 'MH' },
  { id: 132, name: 'Martinique', title: '+596', code: 'MQ' },
  { id: 133, name: 'Mauritania', title: '+222', code: 'MR' },
  { id: 134, name: 'Mauritius', title: '+230', code: 'MU' },
  { id: 135, name: 'Mayotte', title: '+262', code: 'YT' },
  { id: 136, name: 'Mexico', title: '+52', code: 'MX' },
  {
    id: 137,
    name: 'Micronesia, Federated States of Micronesia',
    title: '+691',
    code: 'FM',
  },
  { id: 138, name: 'Moldova', title: '+373', code: 'MD' },
  { id: 139, name: 'Monaco', title: '+377', code: 'MC' },
  { id: 140, name: 'Mongolia', title: '+976', code: 'MN' },
  { id: 141, name: 'Montenegro', title: '+382', code: 'ME' },
  { id: 142, name: 'Montserrat', title: '+1664', code: 'MS' },
  { id: 143, name: 'Morocco', title: '+212', code: 'MA' },
  { id: 144, name: 'Mozambique', title: '+258', code: 'MZ' },
  { id: 145, name: 'Myanmar', title: '+95', code: 'MM' },
  { id: 146, name: 'Namibia', title: '+264', code: 'NA' },
  { id: 147, name: 'Nauru', title: '+674', code: 'NR' },
  { id: 148, name: 'Nepal', title: '+977', code: 'NP' },
  { id: 149, name: 'Netherlands', title: '+31', code: 'NL' },
  { id: 150, name: 'Netherlands Antilles', title: '+599', code: 'AN' },
  { id: 151, name: 'New Caledonia', title: '+687', code: 'NC' },
  { id: 152, name: 'New Zealand', title: '+64', code: 'NZ' },
  { id: 153, name: 'Nicaragua', title: '+505', code: 'NI' },
  { id: 154, name: 'Niger', title: '+227', code: 'NE' },
  { id: 155, name: 'Nigeria', title: '+234', code: 'NG' },
  { id: 156, name: 'Niue', title: '+683', code: 'NU' },
  { id: 158, name: 'Northern Mariana Islands', title: '+1670', code: 'MP' },
  { id: 159, name: 'Norway', title: '+47', code: 'NO' },
  { id: 160, name: 'Oman', title: '+968', code: 'OM' },
  { id: 161, name: 'Pakistan', title: '+92', code: 'PK' },
  { id: 162, name: 'Palau', title: '+680', code: 'PW' },
  {
    id: 163,
    name: 'Palestinian Territory, Occupied',
    title: '+970',
    code: 'PS',
  },
  { id: 164, name: 'Panama', title: '+507', code: 'PA' },
  { id: 165, name: 'Papua New Guinea', title: '+675', code: 'PG' },
  { id: 167, name: 'Peru', title: '+51', code: 'PE' },
  { id: 168, name: 'Philippines', title: '+63', code: 'PH' },
  { id: 170, name: 'Poland', title: '+48', code: 'PL' },
  { id: 171, name: 'Portugal', title: '+351', code: 'PT' },
  { id: 172, name: 'Puerto Rico', title: '+1939', code: 'PR' },
  { id: 173, name: 'Qatar', title: '+974', code: 'QA' },
  { id: 174, name: 'Romania', title: '+40', code: 'RO' },
  { id: 175, name: 'Russia', title: '+7', code: 'RU' },
  { id: 176, name: 'Rwanda', title: '+250', code: 'RW' },
  {
    id: 179,
    name: 'Saint Helena, Ascension and Tristan Da Cunha',
    title: '+290',
    code: 'SH',
  },
  { id: 180, name: 'Saint Kitts and Nevis', title: '+1869', code: 'KN' },
  { id: 181, name: 'Saint Lucia', title: '+1758', code: 'LC' },
  { id: 183, name: 'Saint Pierre and Miquelon', title: '+508', code: 'PM' },
  {
    id: 184,
    name: 'Saint Vincent and the Grenadines',
    title: '+1784',
    code: 'VC',
  },
  { id: 185, name: 'Samoa', title: '+685', code: 'WS' },
  { id: 186, name: 'San Marino', title: '+378', code: 'SM' },
  { id: 187, name: 'Sao Tome and Principe', title: '+239', code: 'ST' },
  { id: 188, name: 'Saudi Arabia', title: '+966', code: 'SA' },
  { id: 189, name: 'Senegal', title: '+221', code: 'SN' },
  { id: 190, name: 'Serbia', title: '+381', code: 'RS' },
  { id: 191, name: 'Seychelles', title: '+248', code: 'SC' },
  { id: 192, name: 'Sierra Leone', title: '+232', code: 'SL' },
  { id: 193, name: 'Singapore', title: '+65', code: 'SG' },
  { id: 194, name: 'Slovakia', title: '+421', code: 'SK' },
  { id: 195, name: 'Slovenia', title: '+386', code: 'SI' },
  { id: 196, name: 'Solomon Islands', title: '+677', code: 'SB' },
  { id: 197, name: 'Somalia', title: '+252', code: 'SO' },
  { id: 198, name: 'South Africa', title: '+27', code: 'ZA' },
  { id: 199, name: 'South Sudan', title: '+211', code: 'SS' },
  { id: 201, name: 'Spain', title: '+34', code: 'ES' },
  { id: 202, name: 'Sri Lanka', title: '+94', code: 'LK' },
  { id: 203, name: 'Sudan', title: '+249', code: 'SD' },
  { id: 204, name: 'Suriname', title: '+597', code: 'SR' },
  { id: 206, name: 'Swaziland', title: '+268', code: 'SZ' },
  { id: 207, name: 'Sweden', title: '+46', code: 'SE' },
  { id: 208, name: 'Switzerland', title: '+41', code: 'CH' },
  { id: 209, name: 'Syrian Arab Republic', title: '+963', code: 'SY' },
  { id: 210, name: 'Taiwan', title: '+886', code: 'TW' },
  { id: 211, name: 'Tajikistan', title: '+992', code: 'TJ' },
  {
    id: 212,
    name: 'Tanzania, United Republic of Tanzania',
    title: '+255',
    code: 'TZ',
  },
  { id: 213, name: 'Thailand', title: '+66', code: 'TH' },
  { id: 214, name: 'Timor-Leste', title: '+670', code: 'TL' },
  { id: 215, name: 'Togo', title: '+228', code: 'TG' },
  { id: 216, name: 'Tokelau', title: '+690', code: 'TK' },
  { id: 217, name: 'Tonga', title: '+676', code: 'TO' },
  { id: 218, name: 'Trinidad and Tobago', title: '+1868', code: 'TT' },
  { id: 219, name: 'Tunisia', title: '+216', code: 'TN' },
  { id: 220, name: 'Turkey', title: '+90', code: 'TR' },
  { id: 221, name: 'Turkmenistan', title: '+993', code: 'TM' },
  { id: 222, name: 'Turks and Caicos Islands', title: '+1649', code: 'TC' },
  { id: 223, name: 'Tuvalu', title: '+688', code: 'TV' },
  { id: 224, name: 'Uganda', title: '+256', code: 'UG' },
  { id: 225, name: 'Ukraine', title: '+380', code: 'UA' },
  { id: 226, name: 'United Arab Emirates', title: '+971', code: 'AE' },
  { id: 229, name: 'Uruguay', title: '+598', code: 'UY' },
  { id: 230, name: 'Uzbekistan', title: '+998', code: 'UZ' },
  { id: 231, name: 'Vanuatu', title: '+678', code: 'VU' },
  {
    id: 232,
    name: 'Venezuela, Bolivarian Republic of Venezuela',
    title: '+58',
    code: 'VE',
  },
  { id: 233, name: 'Vietnam', title: '+84', code: 'VN' },
  { id: 234, name: 'Virgin Islands, British', title: '+1284', code: 'VG' },
  { id: 235, name: 'Virgin Islands, U.S.', title: '+1340', code: 'VI' },
  { id: 236, name: 'Wallis and Futuna', title: '+681', code: 'WF' },
  { id: 237, name: 'Yemen', title: '+967', code: 'YE' },
  { id: 238, name: 'Zambia', title: '+260', code: 'ZM' },
  { id: 239, name: 'Zimbabwe', title: '+263', code: 'ZW' },
];

export const addUserFields: any = {
  socialSecurityNumber: [
    ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
    ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ROLE.BROKER,
    ROLE.SUPPORT_LEVEL_1,
    ROLE.GLOBAL_COACH,
    ROLE.COACH,
    ROLE.BROKER_ADMIN,
    ROLE.REGIONAL_ADMIN,
    ROLE.DATA_MANAGER,
    ROLE.CENSUS_GLOBAL_ADMIN,
    ROLE.CENSUS_ADMIN,
    ROLE.GLOBAL_DATA_MANAGER,
    ROLE.GLOBAL_MARKETING_MANAGER,
    ROLE.MARKETING_MANAGER,
    ROLE.ENGAGEMENT_DATA_MANAGER,
    ROLE.NEWSLETTER_DESIGNER,
  ],
  organizationList: [ROLE.CLIENT_ENGAGEMENT_MANAGER],
  organizationIdOrCode: [
    ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
    ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ROLE.SUPPORT_LEVEL_1,
    ROLE.GLOBAL_COACH,
    ROLE.COACH,
    ROLE.DATA_MANAGER,
    ROLE.CENSUS_GLOBAL_ADMIN,
    ROLE.CENSUS_ADMIN,
    ROLE.GLOBAL_DATA_MANAGER,
    ROLE.GLOBAL_MARKETING_MANAGER,
    ROLE.MARKETING_MANAGER,
    ROLE.ENGAGEMENT_DATA_MANAGER,
    ROLE.NEWSLETTER_DESIGNER,
  ],
  DOB: [
    ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
    ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ROLE.SUPPORT_LEVEL_1,
    ROLE.GLOBAL_COACH,
    ROLE.COACH,
    ROLE.BROKER_ADMIN,
    ROLE.REGIONAL_ADMIN,
    ROLE.DATA_MANAGER,
    ROLE.CENSUS_GLOBAL_ADMIN,
    ROLE.CENSUS_ADMIN,
    ROLE.GLOBAL_DATA_MANAGER,
    ROLE.GLOBAL_MARKETING_MANAGER,
    ROLE.MARKETING_MANAGER,
    ROLE.ENGAGEMENT_DATA_MANAGER,
    41,
  ],
  dateOfHire: [
    ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
    ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ROLE.BROKER,
    ROLE.SUPPORT_LEVEL_1,
    ROLE.GLOBAL_COACH,
    ROLE.COACH,
    ROLE.BROKER_ADMIN,
    ROLE.REGIONAL_ADMIN,
    ROLE.DATA_MANAGER,
    ROLE.CENSUS_GLOBAL_ADMIN,
    ROLE.CENSUS_ADMIN,
    ROLE.GLOBAL_DATA_MANAGER,
    ROLE.GLOBAL_MARKETING_MANAGER,
    ROLE.MARKETING_MANAGER,
    ROLE.ENGAGEMENT_DATA_MANAGER,
    ROLE.NEWSLETTER_DESIGNER,
  ],
  onHealthPlan: [
    ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
    ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ROLE.BROKER,
    ROLE.SUPPORT_LEVEL_1,
    ROLE.GLOBAL_COACH,
    ROLE.COACH,
    ROLE.BROKER_ADMIN,
    ROLE.REGIONAL_ADMIN,
    ROLE.DATA_MANAGER,
    ROLE.CENSUS_GLOBAL_ADMIN,
    ROLE.CENSUS_ADMIN,
    ROLE.GLOBAL_DATA_MANAGER,
    ROLE.GLOBAL_MARKETING_MANAGER,
    ROLE.MARKETING_MANAGER,
    ROLE.ENGAGEMENT_DATA_MANAGER,
    ROLE.NEWSLETTER_DESIGNER,
  ],
  gender: [ROLE.SUPPORT_LEVEL_1],
  cellPhone: [
    ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
    ROLE.CLIENT_ENGAGEMENT_MANAGER,
  ],
  workPhoneNumber: [
    ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
    ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ROLE.BROKER,
    ROLE.GLOBAL_COACH,
    ROLE.COACH,
    ROLE.BROKER_ADMIN,
    ROLE.REGIONAL_ADMIN,
    ROLE.DATA_MANAGER,
    ROLE.CENSUS_GLOBAL_ADMIN,
    ROLE.CENSUS_ADMIN,
    ROLE.GLOBAL_DATA_MANAGER,
    ROLE.GLOBAL_MARKETING_MANAGER,
    ROLE.MARKETING_MANAGER,
    ROLE.ENGAGEMENT_DATA_MANAGER,
    ROLE.NEWSLETTER_DESIGNER,
  ],
  homePhone: [
    ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
    ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ROLE.BROKER,
    ROLE.SUPPORT_LEVEL_1,
    ROLE.GLOBAL_COACH,
    ROLE.COACH,
    ROLE.BROKER_ADMIN,
    ROLE.REGIONAL_ADMIN,
    ROLE.DATA_MANAGER,
    ROLE.CENSUS_GLOBAL_ADMIN,
    ROLE.CENSUS_ADMIN,
    ROLE.GLOBAL_DATA_MANAGER,
    ROLE.GLOBAL_MARKETING_MANAGER,
    ROLE.MARKETING_MANAGER,
    ROLE.ENGAGEMENT_DATA_MANAGER,
    ROLE.NEWSLETTER_DESIGNER,
  ],
  workPhoneExtension: [
    ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
    ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ROLE.BROKER,
    ROLE.GLOBAL_COACH,
    ROLE.COACH,
    ROLE.BROKER_ADMIN,
    ROLE.REGIONAL_ADMIN,
    ROLE.DATA_MANAGER,
    ROLE.CENSUS_GLOBAL_ADMIN,
    ROLE.CENSUS_ADMIN,
    ROLE.GLOBAL_DATA_MANAGER,
    ROLE.GLOBAL_MARKETING_MANAGER,
    ROLE.MARKETING_MANAGER,
    ROLE.ENGAGEMENT_DATA_MANAGER,
    ROLE.NEWSLETTER_DESIGNER,
  ],
  homeAddress: [
    ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
    ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ROLE.BROKER,
    ROLE.SUPPORT_LEVEL_1,
    ROLE.GLOBAL_COACH,
    ROLE.COACH,
    ROLE.BROKER_ADMIN,
    ROLE.REGIONAL_ADMIN,
    ROLE.DATA_MANAGER,
    ROLE.CENSUS_GLOBAL_ADMIN,
    ROLE.CENSUS_ADMIN,
    ROLE.GLOBAL_DATA_MANAGER,
    ROLE.GLOBAL_MARKETING_MANAGER,
    ROLE.MARKETING_MANAGER,
    ROLE.ENGAGEMENT_DATA_MANAGER,
    ROLE.NEWSLETTER_DESIGNER,
  ],
  jobTitle: [
    ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
    ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ROLE.BROKER,
    ROLE.SUPPORT_LEVEL_1,
    ROLE.GLOBAL_COACH,
    ROLE.COACH,
    ROLE.BROKER_ADMIN,
    ROLE.REGIONAL_ADMIN,
    ROLE.DATA_MANAGER,
    ROLE.CENSUS_GLOBAL_ADMIN,
    ROLE.CENSUS_ADMIN,
    ROLE.GLOBAL_DATA_MANAGER,
    ROLE.GLOBAL_MARKETING_MANAGER,
    ROLE.MARKETING_MANAGER,
    ROLE.ENGAGEMENT_DATA_MANAGER,
    ROLE.NEWSLETTER_DESIGNER,
  ],
  employeeId: [
    ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
    ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ROLE.BROKER,
    ROLE.SUPPORT_LEVEL_1,
    ROLE.GLOBAL_COACH,
    ROLE.COACH,
    ROLE.BROKER_ADMIN,
    ROLE.REGIONAL_ADMIN,
    ROLE.DATA_MANAGER,
    ROLE.CENSUS_GLOBAL_ADMIN,
    ROLE.CENSUS_ADMIN,
    ROLE.GLOBAL_DATA_MANAGER,
    ROLE.GLOBAL_MARKETING_MANAGER,
    ROLE.MARKETING_MANAGER,
    ROLE.ENGAGEMENT_DATA_MANAGER,
    ROLE.NEWSLETTER_DESIGNER,
  ],
  zipPostalCode: [
    ROLE.BROKER,
    ROLE.SUPPORT_LEVEL_1,
    ROLE.GLOBAL_COACH,
    ROLE.COACH,
    ROLE.BROKER_ADMIN,
    ROLE.REGIONAL_ADMIN,
    ROLE.DATA_MANAGER,
    ROLE.CENSUS_GLOBAL_ADMIN,
    ROLE.CENSUS_ADMIN,
    ROLE.GLOBAL_DATA_MANAGER,
    ROLE.GLOBAL_MARKETING_MANAGER,
    ROLE.MARKETING_MANAGER,
    ROLE.ENGAGEMENT_DATA_MANAGER,
    ROLE.NEWSLETTER_DESIGNER,
  ],
};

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

export const errorCodeImportWeightLossDataList = [
  {
    errorCode: 1007,
    field: 'Organization ID',
    descriptions: [
      'This field cannot be left blank.',
      ' Enter a valid Organization ID, the provided entry does not match any current Organization.',
    ],
  },
  {
    errorCode: 1008,
    field: 'User ID',
    descriptions: [
      'Enter a valid user id, the provided entry does not match any current organization user.',
    ],
  },
  {
    errorCode: 1009,
    field: 'Weight',
    descriptions: [
      'Please enter numeric value.',
      ' Weight range is between 0 to 999.',
    ],
  },
  {
    errorCode: 1010,
    field: 'Added Date',
    descriptions: [
      'Enter a valid date in MM-DD-YYYY or MMDDYYYY or MM/DD/YYYY format.',
    ],
  },
];

export const campaignCheckList = {
  rewardCheckList: [
    {
      key: 'hire_date',
      name: 'Please click on the check box if you would like to enable the dates to shift based on each users hire date.',
      isCheck: 0,
    },
    {
      key: 'cat_activity_visibility',
      name: 'Display activity under category',
      isCheck: 1,
    },
    {
      key: 'user_eligible',
      name: 'User Eligible',
      isCheck: 0,
    },
  ],
  sourceType1: [
    {
      name: 'Partial Data',
      value: 0,
    },
    {
      name: 'Complete Data',
      value: 1,
    },
  ],
  sourceType: [
    {
      name: 'Manual',
      value: 1,
    },
    {
      name: 'Sync',
      value: 2,
    },
    {
      name: 'All',
      value: 3,
    },
  ],
  countType: [
    {
      name: 'Average',
      value: 1,
    },
    {
      name: 'Total',
      value: 2,
    },
  ],
  challengeCheckList: [
    {
      name: 'On Join Challenge',
      value: 1,
    },
    {
      name: 'On Complete Challenge',
      value: 2,
    },
  ],
  copyType: [
    {
      name: 'Same Organizations',
      value: 1,
    },
    {
      name: 'Other Organizations',
      value: 2,
    },
  ],
};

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
    {
      key: '1',
      name: 'Telephonic',
      isCheck: 0,
    },
    {
      key: '2',
      name: 'Onsite',
      isCheck: 0,
    },
    {
      key: '3',
      name: 'Video',
      isCheck: 0,
    },
  ],
  userList: {
    tabSettings: [
      {
        key: 's_theme',
        name: 'Themes',
        isCheck: 0,
      },
      {
        key: 's_report',
        name: 'Reports',
        isCheck: 0,
      },
      {
        key: 's_chat',
        name: 'Chat',
        isCheck: 0,
      },
      {
        key: 's_user',
        name: 'Users',
        isCheck: 0,
      },
      {
        key: 's_activity_tracker',
        name: 'Activity Tracker',
        isCheck: 0,
      },
      {
        key: 's_reimbursement',
        name: 'Reimbursements',
        isCheck: 0,
      },
      {
        key: 's_event',
        name: 'Events',
        isCheck: 0,
      },
      {
        key: 's_quicklink',
        name: 'Quicklinks',
        isCheck: 0,
      },
      {
        key: 's_document',
        name: 'Documents',
        isCheck: 0,
      },
      {
        key: 's_challenge',
        name: 'Challenges',
        isCheck: 0,
      },
      {
        key: 's_incentive',
        name: 'Incentive',
        isCheck: 0,
      },
      {
        key: 's_mass_communication',
        name: 'Mass Communication',
        isCheck: 0,
      },
    ],
  },
  onHealthPlan: [
    {
      name: POSSIBLE_TYPE.YES,
      value: POSSIBLE_TYPE.YES,
    },
    {
      name: POSSIBLE_TYPE.NO,
      value: POSSIBLE_TYPE.NO,
    },
  ],
  commentsType: [
    {
      name: 'Task',
      value: 1,
    },
    {
      name: 'Note',
      value: 2,
    },
  ],
  coachType: [
    {
      name: 'Full Time',
      value: 'f',
    },
    {
      name: 'Part Time',
      value: 'p',
    },
  ],
  assignOption: [
    {
      name: 'Organization',
      value: 0,
    },
    {
      name: 'Locations',
      value: 1,
    },
    {
      name: 'Departments',
      value: 2,
    },
    {
      name: 'State',
      value: 3,
    },
    {
      name: 'City',
      value: 4,
    },
  ],
  gender: [
    {
      name: 'Male',
      value: 'male',
    },
    {
      name: 'Female',
      value: 'female',
    },
    {
      name: 'Other',
      value: 'other',
    },
  ],
  type: [
    {
      name: 'Full time',
      value: 'f',
    },
    {
      name: 'Part time',
      value: 'p',
    },
  ],
  eventArea: [
    {
      name: 'Global',
      value: 0,
    },
    {
      name: 'Coordinator',
      value: 1,
    },
  ],
  selectAccess: [
    {
      name: 'Logged In',
      value: 1,
    },
    {
      name: 'Not Logged In',
      value: 2,
    },
  ],
  loginType: [
    {
      name: 'Overall',
      value: 1,
    },
    {
      name: 'First Time',
      value: 2,
    },
  ],
  terminatedUsers: [
    {
      name: 'Include',
      value: 1,
    },
    {
      name: 'Exclude',
      value: 2,
    },
  ],
  accessType: [
    {
      name: 'All',
      value: 1,
    },
    {
      name: 'Form Date',
      value: 2,
    },
    {
      name: 'Date Range',
      value: 3,
    },
  ],
};

export const hraCheckList = {
  commonReport: [
    {
      key: 'key_1',
      name: 'User Data (Input by users directly)',
      isCheck: 0,
    },
    {
      key: 'key_2',
      name: 'Admin Data (Input by administrators)',
      isCheck: 1,
    },
    {
      key: 'key_3',
      name: 'Physician Data (Input by physicians directly)',
      isCheck: 0,
    },
  ],
  commonQuestions: [
    {
      key: 'key_1',
      name: '(Note:- For compulsory Questions)',
      isCheck: 0,
    },
  ],
  emotionalHealth: [
    {
      key: 'key_1',
      name: '(Note:- For compulsory Questions)',
      isCheck: 1,
    },
    {
      key: 'key_2',
      name: 'Admin Data (Input by administrators)',
      isCheck: 0,
    },
    {
      key: 'key_3',
      name: 'Physician Data (Input by physicians directly)',
      isCheck: 0,
    },
  ],
  addQuestions: {
    optionType: [
      {
        name: 'Radio Buttons',
        value: 0,
      },
      {
        name: 'Checkboxes',
        value: 1,
      },
      {
        name: 'Dropdown',
        value: 2,
      },
      {
        name: 'Multiple Dropdowns(2)',
        value: 3,
      },
    ],
    showTo: [
      {
        name: 'Male',
        value: 1,
      },
      {
        name: 'Female',
        value: 2,
      },
      {
        name: 'Both',
        value: 0,
      },
    ],
    ageConsidered: [
      {
        name: POSSIBLE_TYPE.YES,
        value: 1,
      },
      {
        name: POSSIBLE_TYPE.NO,
        value: 0,
      },
    ],
    ageConditionOptions: [
      {
        name: 'Greater than',
        value: 1,
      },
      {
        name: 'Greater than or Equal to',
        value: 2,
      },
      {
        name: 'Less than',
        value: 3,
      },
      {
        name: 'Less than or Equal to',
        value: 4,
      },
      {
        name: 'Equal to',
        value: 5,
      },
    ],
  },
  terminatedUsers: [
    {
      name: 'Include',
      value: 1,
    },
    {
      name: 'Exclude',
      value: 2,
    },
  ],
  displayData: [
    {
      name: 'Last set of data',
      value: 1,
    },
    {
      name: 'All user data',
      value: 2,
    },
  ],
  medicalPlan: [
    {
      name: 'All',
      value: 1,
    },
    {
      name: POSSIBLE_TYPE.YES,
      value: 2,
    },
    {
      name: POSSIBLE_TYPE.NO,
      value: 3,
    },
  ],
  age: [
    {
      name: 'Include',
      value: 1,
    },
    {
      name: 'Equal To',
      value: 2,
    },
    {
      name: 'Greater Than',
      value: 3,
    },
    {
      name: 'Greater Than OR Equal To',
      value: 4,
    },
    {
      name: 'Less Than',
      value: 5,
    },
    {
      name: 'Less Than OR Equal To',
      value: 6,
    },
  ],
  frequency: [
    {
      name: 'Weekly',
      value: 1,
    },
    {
      name: 'Monthly',
      value: 2,
    },
    {
      name: 'Yearly',
      value: 3,
    },
    {
      name: 'Manual',
      value: 4,
    },
  ],
  uploadType: [
    {
      name: 'Partial Upload',
      value: 0,
    },
    {
      name: 'Full Upload',
      value: 1,
    },
  ],
};

export const healthCheckupProgramCheckList = {
  physicianVerification: [
    {
      name: 'My patient is tobacco-free',
      value: 1,
    },
    {
      name: 'My patient is a tobacco user',
      value: 2,
    },
    {
      name: 'My patient is a tobacco user and is currently under my care for tobacco cessation',
      value: 3,
    },
  ],
  tobaccoAffidavit: [
    {
      name: 'Non-tobacco user',
      value: 1,
    },
    {
      name: 'Tobacco user',
      value: 2,
    },
    {
      name: 'Tobacco user planning on participating in a tobacco cessation program',
      value: 3,
    },
  ],
  formInstructions: {
    add: [
      {
        key: '1',
        name: 'Physician Form',
        isCheck: 0,
      },
      {
        key: '2',
        name: 'Dental Visit Form',
        isCheck: 0,
      },
      {
        key: '3',
        name: 'Optometry Visit Form',
        isCheck: 0,
      },
      {
        key: '4',
        name: 'Tobacco Affidavit',
        isCheck: 0,
      },
    ],
    tobacco: [
      {
        name: 'Online Form',
        value: 0,
      },
      {
        name: 'Form Download',
        value: 1,
      },
      {
        name: 'Both',
        value: 2,
      },
    ],
    dateRangeForCompletion: [
      {
        name: 'Unique for Each Form',
        value: 1,
      },
      {
        name: 'Same for All',
        value: 2,
      },
    ],
    yearlyVisits: [
      {
        name: 'One Yearly Visits',
        value: 2,
      },
      {
        name: 'Two Yearly Visits',
        value: 1,
      },
    ],
    physician: {
      optionalSections: [
        {
          key: '1',
          name: 'Physician Visit Verification',
          isCheck: 0,
        },
        {
          key: '2',
          name: 'Biometrics',
          isCheck: 0,
        },
        {
          key: '5',
          name: 'Disease Diagnosis',
          isCheck: 0,
        },
        {
          key: '3',
          name: 'Preventative Care',
          isCheck: 0,
        },
        {
          key: '4',
          name: 'Physician Tobacco Use Verification',
          isCheck: 0,
        },
      ],
      biometrics: [
        {
          key: '1',
          name: 'Height',
          isCheck: 0,
        },
        {
          key: '2',
          name: 'Weight',
          isCheck: 0,
        },
        {
          key: '3',
          name: 'Blood Pressure',
          isCheck: 0,
        },
        {
          key: '4',
          name: 'Total Cholesterol',
          isCheck: 0,
        },
        {
          key: '5',
          name: 'HDL Cholesterol',
          isCheck: 0,
        },
        {
          key: '6',
          name: 'Blood Glucose or A1C Type of Test (Glucose-Fasting,Glucose-Non-Fasting,or A1C)',
          isCheck: 0,
        },
        {
          key: '7',
          name: 'LDL Cholesterol',
          isCheck: 0,
        },
        {
          key: '8',
          name: 'Triglycerides',
          isCheck: 0,
        },
        {
          key: '10',
          name: 'Waist Circumference',
          isCheck: 0,
        },
      ],
      biometricsOption: [
        {
          name: 'Required',
          value: 0,
        },
        {
          name: 'Optional',
          value: 1,
        },
      ],
      gender: [
        {
          name: 'Male',
          value: 'm',
        },
        {
          name: 'Female',
          value: 'f',
        },
        {
          name: 'Other',
          value: 'o',
        },
        {
          name: 'All',
          value: undefined,
        },
      ],
      customAge: [
        {
          name: 'Yes',
          value: 1,
        },
        {
          name: 'No',
          value: 0,
        },
      ],
    },
  },
  report: {
    commonReport: [
      {
        key: 'key_1',
        name: 'User Data (Input by users directly)',
        isCheck: 0,
      },
      {
        key: 'key_2',
        name: 'Admin Data (Input by administrators)',
        isCheck: 1,
      },
      {
        key: 'key_3',
        name: 'Physician Data (Input by physicians directly)',
        isCheck: 0,
      },
    ],
    commonQuestions: [
      {
        key: 'key_1',
        name: '(Note:- For compulsory Questions)',
        isCheck: 1,
      },
    ],
    emotionalHealth: [
      {
        key: 'key_1',
        name: '(Note:- For compulsory Questions)',
        isCheck: 1,
      },
      {
        key: 'key_2',
        name: 'Admin Data (Input by administrators)',
        isCheck: 0,
      },
      {
        key: 'key_3',
        name: 'Physician Data (Input by physicians directly)',
        isCheck: 0,
      },
    ],
    terminatedUsers: [
      {
        name: 'Include',
        value: 1,
      },
      {
        name: 'Exclude',
        value: 0,
      },
    ],
  },
};

export const languageCheckList = {
  assignLanguage: [
    {
      key: 'key_1',
      name: 'Korean',
      isCheck: 0,
    },
    {
      key: 'key_2',
      name: 'Chinese',
      isCheck: 0,
    },
    {
      key: 'key_3',
      name: 'Spanish',
      isCheck: 0,
    },
    {
      key: 'key_4',
      name: 'Japanese',
      isCheck: 1,
    },
    {
      key: 'key_5',
      name: 'Punjabi',
      isCheck: 0,
    },
    {
      key: 'key_6',
      name: 'fAf',
      isCheck: 0,
    },
  ],
};

export const communicationCheckList = {
  source: [
    {
      name: 'Global',
      value: 0,
    },
    {
      name: 'Organization Specific',
      value: 1,
    },
  ],
  sourceWith: [
    {
      name: 'With Sheet Upload',
      value: 0,
    },
    {
      name: 'With Organizations',
      value: 1,
    },
  ],
  onHealthPlan: [
    {
      name: 'All',
      value: 2,
    },
    {
      name: 'Yes',
      value: 1,
    },
    {
      name: 'No',
      value: 0,
    },
  ],
  gender: [
    {
      name: 'All',
      value: 'all',
    },
    {
      name: 'Male',
      value: 'm',
    },
    {
      name: 'Female',
      value: 'f',
    },
    {
      name: 'Others',
      value: 'o',
    },
  ],
  terminatedUsers: [
    {
      name: 'Include',
      value: 0,
    },
    {
      name: 'Exclude',
      value: 1,
    },
  ],
};

export const activityTrackerCheckList = {
  activityDate: [
    {
      name: 'Yes',
      value: 1,
    },
    {
      name: 'No',
      value: 0,
    },
  ],
  attachments: [
    {
      name: 'Yes',
      value: 1,
    },
    {
      name: 'No',
      value: 0,
    },
  ],
  approval: [
    {
      name: 'Manual',
      value: 0,
    },
    {
      name: 'Auto',
      value: 1,
    },
  ],
  createForm: [
    {
      key: 'attachment_req',
      name: 'Attachment Required',
      isCheck: 0,
    },
    {
      key: 'multiple_selection',
      name: 'Allow multiple submission of single activities',
      isCheck: 0,
    },
  ],
  category: [
    {
      key: 'qty_req',
      name: 'Quantity Required',
      isCheck: 0,
    },
    {
      key: 'reqby_usr',
      name: 'Required By User',
      isCheck: 0,
    },
    {
      key: 'reqby_spouse',
      name: 'Required By Spouse',
      isCheck: 0,
    },
    {
      key: 'max_freto_earn_point',
      name: 'Max Frequency To Earn Points',
      isCheck: 0,
    },
    {
      key: 'point_for_each',
      name: 'Points For Each',
      isCheck: 0,
    },
    {
      key: 'max_point_per_cham',
      name: 'Max Points Per Campaign',
      isCheck: 0,
    },
  ],
};

export const eventCheckList = {
  eventType: [
    {
      name: 'Internal',
      value: 0,
    },
    {
      name: 'External (With External Link)',
      value: 1,
    },
    {
      name: 'Register without selecting a specific date and time',
      value: 2,
    },
  ],
  eventSignUpOption: [
    {
      name: 'Single Registration',
      value: 0,
    },
    {
      name: `Single slot registration at a time. (Users can't select another slot until selected slot time is elapsed)`,
      value: 1,
    },
    {
      name: 'Multiple slot registration. (Users can sign up for another slot at anytime)',
      value: 2,
    },
  ],
  dividingIntoSlotsBy: [
    {
      name: 'One Timeslot',
      value: 1,
    },
    {
      name: 'Intervals(Minutes)',
      value: 2,
    },
    {
      name: 'No. of Slots',
      value: 3,
    },
  ],
  attendeePerSlot: [
    {
      name: 'No Limit',
      value: 1,
    },
    {
      name: 'Limited to',
      value: 2,
    },
  ],
  isThisRecurringEvent: [
    {
      name: 'Daily',
      value: 1,
    },
    {
      name: 'Weekly',
      value: 2,
    },
    {
      name: 'Bi-weekly',
      value: 5,
    },
    {
      name: 'Monthly',
      value: 3,
    },
    {
      name: 'Yearly',
      value: 4,
    },
  ],
  monthly: [
    {
      name: 'Date Basis',
      value: 1,
    },
    {
      name: 'Day Basis',
      value: 2,
    },
  ],
};

export const quickLinkCheckList = {
  userHealthPlan: [
    {
      key: 'usernotonhealthplan',
      name: 'Only for users that are not on a health plan.',
      isCheck: 0,
    },
  ],
  isVideo: [
    {
      name: 'Yes',
      value: 1,
    },
    {
      name: 'No',
      value: 0,
    },
  ],
  displayBasedOn: [
    {
      name: 'All',
      value: 0,
    },
    {
      name: 'From Date',
      value: 1,
    },
    {
      name: 'Date Range',
      value: 2,
    },
  ],
};

export const biometricReportCheckList = {
  selectAccess: [
    {
      name: 'Year',
      value: 1,
    },
    {
      name: 'Date Range',
      value: 0,
    },
  ],
};

export const quizCheckList = {
  trueFalseSelectAnswer: [
    {
      name: 'True',
      value: 1,
    },
    {
      name: 'False',
      value: 0,
    },
  ],
  questionsPage: [
    {
      name: 'Multiple Questions Per Page',
      value: 1,
    },
    {
      name: 'One Question Per Page',
      value: 0,
    },
    {
      name: 'Display By Section',
      value: 2,
    },
  ],
  allowRetakes: [
    {
      name: 'Yes',
      value: 1,
    },
    {
      name: 'No',
      value: 0,
    },
  ],
  timer: [
    {
      name: 'Yes',
      value: 1,
    },
    {
      name: 'No',
      value: 0,
    },
  ],
  publishResult: [
    {
      name: 'Yes',
      value: 1,
    },
    {
      name: 'No',
      value: 0,
    },
  ],
  isPopup: [
    {
      name: 'Yes',
      value: 1,
    },
    {
      name: 'No',
      value: 0,
    },
  ],
  scheduleCheckList: [
    {
      key: 'is_hire',
      name: 'Please click on the check box if you would like to enable the dates to shift based on each users hire date.',
      isCheck: 0,
    },
    {
      key: 'is_timezone',
      name: 'Base On User Timezone Wise.',
      isCheck: 0,
    },
  ],
};

export const challengeCheckList = {
  linkType: [
    {
      name: 'External',
      value: 0,
    },
    {
      name: 'Internal',
      value: 1,
    },
  ],
  numeric: [
    {
      name: 'Less Than',
      value: '<',
    },
    {
      name: 'Greater Than',
      value: '>',
    },
    {
      name: 'Equal To',
      value: '==',
    },
    {
      name: 'Between X and Y',
      value: 'between',
    },
  ],
  yesNo: [
    {
      name: 'Yes',
      value: 'Yes',
    },
    {
      name: 'No',
      value: 'No',
    },
  ],
};

export const myPlans = {
  requirementBasedOn: [
    {
      name: 'Range',
      value: 0,
    },
    {
      name: 'Less Than',
      value: 1,
    },
    {
      name: 'Greater Than',
      value: 2,
    },
    {
      name: 'Custom Completion',
      value: 3,
    },
  ],
  optometristFormBasedOn: [
    {
      name: 'User Online form',
      value: 0,
    },
    {
      name: 'Custom Completion',
      value: 3,
    },
  ],
  foodTrackerBasedOn: [
    {
      name: 'Number Of Entry',
      value: 1,
    },
    {
      name: 'Number of days',
      value: 2,
    },
  ],
  frequencyBasedOn: [
    {
      name: 'Unlimited',
      value: 0,
    },
    {
      name: 'Daily',
      value: 1,
    },
    {
      name: 'Monthly',
      value: 2,
    },
    {
      name: 'Yearly',
      value: 3,
    },
    {
      name: 'Custom Completion',
      value: 4,
    },
  ],
  preventiveCareBasesOn: [
    {
      name: 'Tobacco',
      value: 0,
    },
    {
      name: 'Non-tobacco',
      value: 1,
    },
    {
      name: 'Custom Completion',
      value: 3,
    },
  ],
  baseType: [
    {
      name: 'Amount of unit',
      value: 0,
    },
    {
      name: 'Number of entry',
      value: 1,
    },
    {
      name: 'Number of days',
      value: 2,
    },
  ],
  commonActivity: [
    {
      name: 'Auto',
      value: 0,
    },
    {
      name: 'Custom Completion',
      value: 3,
    },
  ],
  displayType: [
    {
      name: 'In Popup',
      value: 0,
    },
    {
      name: 'In Page',
      value: 1,
    },
  ],
  basedOnHealthPlan: [
    {
      name: 'Yes',
      value: 1,
    },
    {
      name: 'No',
      value: 0,
    },
  ],
  eventActivity: [
    {
      name: 'On Join',
      value: 0,
    },
    {
      name: 'On Atten',
      value: 1,
    },
    {
      name: 'Custom Completion',
      value: 3,
    },
  ],
  eventReBasedOn: [
    {
      name: 'On Join',
      value: 0,
    },
    {
      name: 'On Atten',
      value: 1,
    },
    {
      name: 'Custom Completion',
      value: 2,
    },
  ],
  commonHealthBasedOn: [
    {
      name: 'Low',
      value: 0,
    },
    {
      name: 'Medium',
      value: 1,
    },
    {
      name: 'High',
      value: 2,
    },
    {
      name: 'Custom Completion',
      value: 3,
    },
  ],
  commonBasedOn: [
    {
      name: 'Auto',
      value: 0,
    },
    {
      name: 'Custom Completion',
      value: 1,
    },
  ],
  hideDefaultButton: [
    {
      name: 'Yes',
      value: 1,
    },
    {
      name: 'No',
      value: 0,
    },
  ],
  linkType: [
    {
      name: 'External',
      value: 0,
    },
    {
      name: 'Internal',
      value: 1,
    },
  ],
  gender: [
    {
      name: 'All',
      value: 0,
    },
    {
      name: 'Male',
      value: 1,
    },
    {
      name: 'Female',
      value: 2,
    },
    {
      name: 'Others',
      value: 3,
    },
  ],
  age: [
    {
      name: 'All',
      value: 0,
    },
    {
      name: 'Custom',
      value: 1,
    },
  ],
  ageOptions: [
    {
      name: 'Equal To',
      value: 0,
    },
    {
      name: 'Greater Than',
      value: 1,
    },
    {
      name: 'Greater Than OR Equal To',
      value: 2,
    },
    {
      name: 'Less Than',
      value: 3,
    },
    {
      name: 'Less Than OR Equal To',
      value: 4,
    },
    {
      name: 'Range',
      value: 5,
    },
  ],
  uploadType: [
    {
      name: 'Add image',
      value: 0,
    },
    {
      name: 'Add notes',
      value: 1,
    },
  ],
  progress: [
    {
      name: 'Overall',
      value: 0,
    },
    {
      name: 'Loss',
      value: 1,
    },
    {
      name: 'Gain',
      value: 2,
    },
  ],
  basedOn: [
    {
      name: 'Range',
      value: 0,
    },
    {
      name: 'Less Than Equal To',
      value: 1,
    },
    {
      name: 'Greater Than Equal To',
      value: 2,
    },
  ],
  progressRange: [
    {
      name: 'All',
      value: 0,
    },
    {
      name: 'Past 12 months',
      value: 1,
    },
    {
      name: 'Custom date range',
      value: 2,
    },
  ],
  hraBasedOn: [
    {
      name: 'Low',
      value: 0,
    },
    {
      name: 'Mod',
      value: 1,
    },
    {
      name: 'High',
      value: 2,
    },
  ],
  tobaccoBasedOn: [
    {
      name: 'Tobacco user',
      value: 0,
    },
    {
      name: 'Non-tobacco user',
      value: 1,
    },
    {
      name: 'Tobacco user participating in a tobacco cessation',
      value: 2,
    },
  ],
  physicianBasedOn1: [
    {
      name: 'User online form',
      value: 0,
    },
    {
      name: 'Physician form',
      value: 1,
    },
    {
      name: 'Custom Completion',
      value: 3,
    },
  ],
  physicianBasedOn: [
    {
      name: 'All',
      value: 0,
    },
    {
      name: 'User online form',
      value: 1,
    },
    {
      name: 'Physician upload',
      value: 2,
    },
    {
      name: 'Admin upload',
      value: 3,
    },
    {
      name: 'User upload',
      value: 4,
    },
  ],
  eventBasedOn: [
    {
      name: 'On join',
      value: 0,
    },
    {
      name: 'On Atten',
      value: 1,
    },
  ],
  ehaBasedOn: [
    {
      name: 'Low',
      value: 0,
    },
    {
      name: 'Mod',
      value: 1,
    },
    {
      name: 'High',
      value: 2,
    },
  ],
  quizBasedOn: [
    {
      name: 'On score',
      value: 0,
    },
    {
      name: 'Pass',
      value: 1,
    },
    {
      name: 'Fail',
      value: 2,
    },
  ],
  quizReBasedOn: [
    {
      name: 'On score',
      value: 0,
    },
    {
      name: 'Pass',
      value: 1,
    },
    {
      name: 'Fail',
      value: 2,
    },
    {
      name: 'Custom Completion',
      value: 3,
    },
  ],
  assignPlan: {
    customActivity: [
      {
        name: 'All',
        value: 0,
      },
      {
        name: 'Consider all days within each month',
        value: 1,
      },
      {
        name: 'Consider all days within each week',
        value: 2,
      },
      {
        name: 'Consider consecutive number of days',
        value: 3,
      },
    ],
    basedOn: [
      {
        name: 'Activity Days',
        value: 0,
      },
      {
        name: 'Custom Date',
        value: 1,
      },
      {
        name: 'End Date',
        value: 2,
      },
      {
        name: 'Activity Frequency',
        value: 3,
      },
    ],
    frequencyBasedOn: [
      {
        name: 'Daily',
        value: 0,
      },
      {
        name: 'Weekly',
        value: 1,
      },
      {
        name: 'Monthly',
        value: 2,
      },
      {
        name: 'Quarterly',
        value: 3,
      },
      {
        name: 'Yearly',
        value: 4,
      },
    ],
    completionBasedOn: [
      {
        name: 'Join Date',
        value: 0,
      },
      {
        name: 'Custom Date Range',
        value: 1,
      },
    ],
    displayBlock: [
      {
        name: 'Yes',
        value: 1,
      },
      {
        name: 'No',
        value: 0,
      },
    ],
    displayPlanTo: [
      {
        name: 'Based On Business Rule',
        value: 0,
      },
      {
        name: 'All Users',
        value: 1,
      },
    ],
    displayPlanToHealth: [
      {
        name: 'All Users',
        value: 0,
      },
      {
        name: 'Based on Online Health Assessment',
        value: 1,
      },
    ],
    displayPlanToHealthSource: [
      {
        name: 'Partial Data',
        value: 0,
      },
      {
        name: 'Complete Data',
        value: 1,
      },
    ],
    activityCompletionForPlan: [
      {
        name: 'All',
        value: 0,
      },
      {
        name: 'Custom Completion',
        value: 1,
      },
    ],
    joinPlanBasedOn: [
      {
        name: 'User Join',
        value: 0,
      },
      {
        name: 'Auto Join',
        value: 1,
      },
    ],
    andOr: [
      {
        name: 'AND',
        value: 0,
      },
      {
        name: 'OR',
        value: 1,
      },
    ],
    progressRange: [
      {
        name: 'All Data',
        value: 0,
      },
      {
        name: 'Current Year',
        value: 1,
      },
      {
        name: 'Date range',
        value: 2,
      },
      {
        name: 'Before Date',
        value: 3,
      },
      {
        name: 'After Date',
        value: 4,
      },
    ],
  },
};

// Report Module List
export const reportList = [
  {
    id: 0,
    title: 'All',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ROLE.GLOBAL_COACH,
    ],
  },
  {
    id: 10,
    title: 'Activity',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
  },
  {
    id: 18,
    title: 'App Download',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
  },
  {
    id: 7,
    title: 'Billboard',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
  },
  {
    id: 16,
    title: 'Biometrics',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
  },
  {
    id: 3,
    title: 'Challenge',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ROLE.GLOBAL_COACH,
    ],
  },
  {
    id: 4,
    title: 'Covid19',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
  },
  {
    id: 14,
    title: 'Engagement Comparison',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ROLE.GLOBAL_COACH,
    ],
  },
  {
    id: 12,
    title: 'Emotional Well-being',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
  },
  {
    id: 8,
    title: 'Event',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ROLE.GLOBAL_COACH,
      ROLE.COACH,
    ],
  },
  {
    id: 6,
    title: 'Fitness Video',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
  },
  {
    id: 9,
    title: 'Health',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ROLE.GLOBAL_COACH,
      ROLE.COACH,
    ],
  },
  {
    id: 1,
    title: 'Incentive',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ROLE.GLOBAL_COACH,
    ],
  },
  {
    id: 19,
    title: 'Login Agreement',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
  },
  {
    id: 17,
    title: 'Login',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
  },
  {
    id: 2,
    title: 'My Plan',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
  },
  {
    id: 5,
    title: 'Quicklink',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
  },
  {
    id: 11,
    title: 'Quiz',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
  },
  {
    id: 15,
    title: 'Reimbursement',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
  },
  {
    id: 13,
    title: 'Survey',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
    ],
  },
];

// Key is Module Name
export const reportModuleShowFields: any = {
  // Incentive
  1: [
    'organization',
    'campaigns',
    'onHealthPlan',
    'departments',
    'locations',
    'county',
    'state',
    'city',
    'reportTypeCampaign',
    'customField',
    'notificationEmail',
    'fromDate',
    'toDate',
    'terminatedUser',
  ],
  // My Plan
  2: [
    'organization',
    'allPlans',
    'plans',
    'departments',
    'locations',
    'county',
    'state',
    'city',
    'notificationEmail',
  ],
  // Challenge
  3: [
    'organization',
    'departments',
    'locations',
    'challengeStatus',
    'challengeType',
    'challenges',
  ],
  // Covid19
  4: [
    'organization',
    'departments',
    'locations',
    'county',
    'state',
    'city',
    'customField',
    'reportType',
    'areYouVaccinated',
    'eligibleToComeToWork',
    'fromDate',
    'toDate',
    'terminatedUser',
  ],
  // Quicklink
  5: [
    'organization',
    'quickLinks',
    'departments',
    'locations',
    'fromDate',
    'toDate',
    'terminatedUser',
  ],
  // Fitness Video
  6: [
    'organization',
    'videos',
    'departments',
    'locations',
    'fromDate',
    'toDate',
    'terminatedUser',
  ],
  // Billboard
  7: [
    'organization',
    'departments',
    'locations',
    'fromDate',
    'toDate',
    'deviceType',
    'terminatedUser',
  ],
  // Event
  8: ['organization', 'eventType', 'departments', 'locations', 'events'],
  // Health
  9: [
    'organization',
    'departments',
    'locations',
    'county',
    'state',
    'city',
    'fromDate',
    'toDate',
    'dataSource',
    'terminatedUser',
  ],
  // Activity
  10: ['organization', 'users', 'fromDate', 'toDate', 'terminatedUser'],
  // Quiz
  11: [
    'organization',
    'departments',
    'locations',
    'quizzes',
    'fromDate',
    'toDate',
  ],
  // Emotional Well-being
  12: [
    'organization',
    'departments',
    'locations',
    'county',
    'state',
    'city',
    'fromDate',
    'toDate',
    'terminatedUser',
  ],
  // Survey
  13: [
    'organization',
    'departments',
    'locations',
    'county',
    'state',
    'city',
    'reportType',
    'fromDate',
    'toDate',
    'terminatedUser',
  ],
  // Engagement Comparison
  14: [
    'organization',
    'campaigns',
    'userType',
    'onHealthPlan',
    'departments',
    'locations',
    'date',
    'terminatedUser',
  ],
  // Reimbursement
  15: [
    'organization',
    'departments',
    'locations',
    'reimbursementForm',
    'reimbursementType',
    'fromDate',
    'toDate',
  ],
  // Biometrics
  16: ['organization', 'biometricSelectAccess'],
  // Login
  17: [
    'organization',
    'departments',
    'locations',
    'selectAccess',
    'loginType',
    'terminatedUser',
    'accessType',
    'accessTypeFromDateToData',
    'detailReport',
  ],
  // App Download
  18: [
    'organization',
    'terminatedUser',
    'accessType',
    'accessTypeFromDateToData',
    'platformType',
  ],
  // Login Agreement
  19: [
    'organization',
    'departments',
    'locations',
    'terminatedUser',
    'accessType',
    'accessTypeFromDateToData',
  ],
};

export const reportModuleCheckList = {
  covidReportOptions: [
    {
      id: 1,
      title: 'All',
    },
    {
      id: 2,
      title: 'Participants',
    },
    {
      id: 3,
      title: 'Non-Participants',
    },
  ],
  vaccinatedOptions: [
    {
      id: 0,
      title: 'All',
    },
    {
      id: 1,
      title: 'Vaccinated',
    },
    {
      id: 2,
      title: 'Not-vaccinated',
    },
  ],
  eligibleOptions: [
    {
      id: 1,
      title: 'Yes',
    },
    {
      id: 2,
      title: 'No',
    },
  ],
  onHealthPlan: [
    {
      id: 'both',
      title: 'All',
    },
    {
      id: 'Yes',
      title: 'Yes',
    },
    {
      id: 'No',
      title: 'No',
    },
  ],
  userType: [
    {
      id: '2,16',
      title: 'All',
    },
    {
      id: '2',
      title: 'Employee',
    },
    {
      id: '16',
      title: 'Spouse',
    },
  ],
  reportTypeCampaign: [
    {
      id: 'DR',
      title: 'Engagement Master',
    },
    {
      id: 'QR',
      title: 'Incentive Qualification',
    },
    {
      id: 'OR',
      title: 'Achievable Opportunity List',
    },
    {
      id: 'NR',
      title: 'Non-Participant',
    },
  ],
  challengeStatus: [
    {
      id: 'all',
      title: 'All Challenge',
    },
    {
      id: 'active',
      title: 'Active Challenge',
    },
    {
      id: 'inactive',
      title: 'Inactive Challenge',
    },
  ],
  challengeType: [
    {
      id: 'H',
      title: 'Healthy Habits',
    },
    {
      id: 'A',
      title: 'Activity Challenge',
    },
    {
      id: 'B',
      title: 'Biometric Challenge',
    },
    {
      id: 'R',
      title: 'Recipe Challenge',
    },
  ],
  selectAccess: [
    {
      name: 'Logged In',
      value: 1,
    },
    {
      name: 'Not Logged In',
      value: 2,
    },
  ],
  biometricSelectAccess: [
    {
      name: 'Year',
      value: 1,
    },
    {
      name: 'Date Range',
      value: 0,
    },
  ],
  loginType: [
    {
      name: 'Overall',
      value: 1,
    },
    {
      name: 'First Time',
      value: 2,
    },
  ],
  terminatedUser: [
    {
      name: 'Include',
      value: 1,
    },
    {
      name: 'Exclude',
      value: 2,
    },
  ],
  accessType: [
    {
      name: 'All',
      value: 1,
    },
    {
      name: 'Form Date',
      value: 2,
    },
    {
      name: 'Date Range',
      value: 3,
    },
  ],
  platformType: [
    { name: 'All', value: 0 },
    { name: 'Android', value: 1 },
    { name: 'IOS', value: 2 },
  ],
  frequency: [
    {
      name: 'Daily',
      value: 1,
    },
    {
      name: 'Weekly',
      value: 2,
    },
    {
      name: 'Bi-weekly',
      value: 3,
    },
    {
      name: 'Monthly',
      value: 4,
    },
    {
      name: 'Yearly',
      value: 5,
    },
  ],
  monthly: [
    {
      name: 'Date Basis',
      value: 1,
    },
    {
      name: 'Day Basis',
      value: 2,
    },
  ],
  deviceType: [
    {
      name: 'Both',
      value: 2,
    },
    {
      name: 'Desktop Only',
      value: 0,
    },
    {
      name: 'App Only',
      value: 1,
    },
  ],
  eventType: [
    {
      name: 'Internal',
      value: 0,
    },
    {
      name: 'External (With External Link)',
      value: 2,
    },
    {
      name: 'Register without selecting a specific date and time',
      value: 3,
    },
  ],
  dataSource: [
    {
      key: 1,
      name: 'User Data (Input by users directly)',
      isCheck: 0,
    },
    {
      key: 2,
      name: 'Admin Data (Input by administrators)',
      isCheck: 0,
    },
    {
      key: 3,
      name: 'Physician Data (Input by physicians directly)',
      isCheck: 0,
    },
  ],
};
