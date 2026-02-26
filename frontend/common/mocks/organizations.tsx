// Libraries
import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

// Utils
import { POSSIBLE_TYPE } from '../constants/defaults';

export const billingFrequencyList = [
  { id: 4, title: 'Bi-Annual' },
  { id: 1, title: 'Annual' },
  { id: 2, title: 'Quarterly' },
  { id: 3, title: 'Monthly' },
];

export const packageList = [
  { id: 1, title: 'Data Collection' },
  { id: 2, title: 'Technology Support' },
  { id: 3, title: 'Total Health' },
  { id: 4, title: 'Tobacco Cessation Program' },
  { id: 5, title: 'Ad hoc' },
];

export const visibilityList = [
  { id: 0, name: 'All' },
  { id: 1, name: 'Department' },
  { id: 2, name: 'Location' },
];

export const organizationSearchByList = [
  { id: 'org_code', name: 'Organization ID' },
  { id: 'org_name', name: 'Organization Name' },
  { id: 'org_type', name: 'Organization Type' },
];

export const eligibilityList = [
  { id: 0, name: 'All' },
  { id: 1, name: 'Eligible' },
  { id: 2, name: 'Not Eligible' },
  { id: 3, name: 'Eligible Users' },
  { id: 4, name: 'Not Eligible Users' },
  { id: 5, name: 'Eligible Spouse' },
  { id: 6, name: 'Not Eligible Spouse' },
];

export const organizationAdminEngagementTabSettingsList = [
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
  { id: 10, name: 'Location' },
  { id: 11, name: 'Department' },
  { id: 12, name: 'Gender' },
  { id: 13, name: 'Age Group' },
];

export const activityVisibilityList = [
  { id: 0, name: 'Global' },
  { id: 1, name: 'Organization Specific' },
];

export const pluginList = [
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

export const quickLinkCheckList = {
  userHealthPlan: [
    {
      key: 'usernotonhealthplan',
      name: 'Only for users that are not on a health plan.',
      isCheck: 0,
    },
  ],
  isVideo: [
    { name: 'Yes', value: 1 },
    { name: 'No', value: 0 },
  ],
  displayBasedOn: [
    { name: 'All', value: 0 },
    { name: 'From Date', value: 1 },
    { name: 'Date Range', value: 2 },
  ],
};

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
    { name: 'Do not allow users to change their username', value: 1 },
    { name: 'Allow users to change their username', value: 0 },
  ],
  spouseRadio: [
    { name: 'Spouse', value: 0 },
    { name: 'Spouse / Domestic Partner', value: 1 },
  ],
  organizationHealthAssessmentBasedOnRadio: [
    { name: 'Partial', value: 0 },
    { name: 'Complete', value: 1 },
  ],
  selectAccess: [
    { name: 'Allow users that are logged in for this organization', value: 1 },
    { name: 'Allow anyone (Open to anyone on the internet)', value: 0 },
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
    // {
    //   key: 'is_internationalization',
    //   name: 'Enable translation.',
    //   infoButtonContent:
    //     'Select this option to provide the organization with access to multiple languages across all users within the system.',
    //   isCheck: 0,
    // },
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
    { key: 'user_form_setting1', name: 'Point slider', isCheck: 0 },
    { key: 'user_form_setting2', name: 'Spouse', isCheck: 0 },
  ],
  campaignTabSlider: [
    { key: 'user_form_setting3', name: 'Activity page action', isCheck: 0 },
    { key: 'user_form_setting4', name: 'Dashboard action', isCheck: 0 },
  ],
  employeeIDShow: [
    { name: 'Show', value: 1 },
    { name: 'Do Not Show', value: 0 },
  ],
  employeeIdRequired: [
    { name: 'Required', value: 1 },
    { name: 'Not Required', value: 0 },
  ],
  assignOption: [
    { name: 'Organization', value: 0 },
    { name: 'Locations', value: 1 },
    { name: 'Departments', value: 2 },
    { name: 'States', value: 3 },
    { name: 'Cities', value: 4 },
  ],
  dashboard: {
    imageOption: [
      { name: 'Large Billboard', value: 1 },
      { name: 'Four Small Billboard', value: 2 },
      { name: 'Both', value: 3 },
    ],
    linkType: [
      { name: 'External', value: 0 },
      { name: 'Internal', value: 1 },
    ],
    displayBasedOn: [
      { name: 'All', value: 0 },
      { name: 'From Date', value: 1 },
      { name: 'Date Range', value: 2 },
    ],
    healthPlan: [
      { name: POSSIBLE_TYPE.YES, value: 1 },
      { name: POSSIBLE_TYPE.NO, value: 0 },
    ],
    cardBackgroundColor: [
      { name: 'Auto', value: 0 },
      { name: 'Custom', value: 1 },
    ],
  },
  displayOption: [
    { name: 'Auto Removal date', value: 0 },
    { name: 'Date Range', value: 1 },
  ],
  SSNShow: [
    { name: 'Show', value: 1 },
    { name: 'Do Not Show', value: 0 },
  ],
  SSNRequired: [
    { name: 'Required', value: 1 },
    { name: 'Not Required', value: 0 },
  ],
  registrationOptionFirstLoginBy: [
    { name: 'Date Of Birth', value: 0 },
    { name: 'Date Of Hire', value: 1 },
    { name: 'Employee Id', value: 3 },
    { name: 'First - Last - Yob', value: 5 },
  ],
  registrationOption1: [
    {
      key: 'form_limit',
      name: 'form limit', //'Physician able to submit form anytime?',
      isCheck: 0,
    },
    {
      key: 'show_quicklink_in_sidebar',
      name: 'Show Quicklink in Sidebar',
      isCheck: 0,
    },
    {
      key: 'health_form_popup',
      name: 'health form popup', //'Activity Tracker & Scan Option Popup.',
      isCheck: 0,
    },
    {
      key: 'health_form_mail',
      name: 'health form mail', //'Activity Tracker & Scan Option Mail.',
      isCheck: 0,
    },
  ],
  spouseWidgetOptions: [
    {
      key: 'spouse_widget',
      name: 'Spouse Register', //'Check to show the spouse / domestic partner registration widget on the user dashboard. This widget allows users to invite a spouse to register for an account.',
      isCheck: 0,
    },
  ],
  spouseCheckOptions: [
    {
      key: 'agreement_status',
      name: 'agreement status', // 'Show Spouse Authorization Popup',
      isCheck: 0,
    },
  ],
  spouseEmailOptions: [
    {
      key: 'spouse_email_collection_on_off',
      name: 'Enable',
      isCheck: 0,
    },
    {
      key: 'spouse_email_collection_required',
      name: 'Required',
      isCheck: 0,
    },
  ],
  ssoOptions: [
    {
      key: 'allow_du_login',
      name: 'Allow User Login', // 'Allow User to direct login',
      isCheck: 0,
    },
    {
      key: 'allow_ds_login',
      name: 'Allow Spouse Login', // 'Allow Spouse to direct login',
      isCheck: 0,
    },
  ],
  pointLeaderboardOptions: [
    {
      key: 'pointsleaderboard',
      name: 'Pointsleaderboard', // 'Show points leaderboard on dashboard',
      isCheck: 0,
    },
    {
      key: 'pointsleaderboardpopup',
      name: 'Pointsleaderboardpopup', //'Display the Point Leaderboard Confirmation Popup',
      isCheck: 0,
    },
  ],
  dashboardPointLeaboardRadio: [
    { name: 'To All Users', value: 0 },
    { name: 'Only Achieved Users', value: 1 },
  ],
  enablePopupRadio: [
    { name: 'Yes', value: 1 },
    { name: 'No', value: 0 },
  ],
  frequencyTypeRadio: [
    { name: 'BiWeekly', value: 0 },
    { name: 'Weekly', value: 1 },
    { name: 'Monthly', value: 2 },
  ],
  weeklyOptions: [
    { key: '1', name: 'Monday', isCheck: 0 },
    { key: '2', name: 'Tuesday', isCheck: 0 },
    { key: '3', name: 'Wednesday', isCheck: 0 },
    { key: '4', name: 'Thursday', isCheck: 0 },
    { key: '5', name: 'Friday', isCheck: 0 },
    { key: '6', name: 'Saturday', isCheck: 0 },
    { key: '7', name: 'Sunday', isCheck: 0 },
  ],
  monthlyOptions: [
    { key: '1', name: '01 - Jan', isCheck: 0 },
    { key: '2', name: '02 - Feb', isCheck: 0 },
    { key: '3', name: '03 - Mar', isCheck: 0 },
    { key: '4', name: '04 - Apr', isCheck: 0 },
    { key: '5', name: '05 - May', isCheck: 0 },
    { key: '6', name: '06 - Jun', isCheck: 0 },
    { key: '7', name: '07 - Jul', isCheck: 0 },
    { key: '8', name: '08 - Aug', isCheck: 0 },
    { key: '9', name: '09 - Sep', isCheck: 0 },
    { key: '10', name: '10 - Oct', isCheck: 0 },
    { key: '11', name: '11 - Nov', isCheck: 0 },
    { key: '12', name: '12 - Dec', isCheck: 0 },
  ],
  selectRequirements: [
    {
      name: 'Users need to have X out of Y biometrics in range by Test 2.',
      value: 0,
    },
    {
      name: 'Minimum % improvement for X out of Y biometrics by Test 2.',
      value: 1,
    },
    {
      name: 'Minimum improvement for X out of Y biometrics by Test 2',
      value: 4,
    },
    { name: 'Minimum improvement in classification categories.', value: 2 },
    { name: 'Minimum category improvement.', value: 3 },
  ],
  selectRequirementsCheck: [
    {
      name: 'Users need to have X out of Y biometrics in range by Test 2.',
      value: 0,
    },
    { name: 'Minimum improvement in classification categories.', value: 2 },
  ],
};
