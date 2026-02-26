// Utils
import ROLE from '../constants/roles';

// Defines the types of organization management options available.
export const WIDGET_MANAGEMENT_TYPE = ['Setting', 'Manual Activities'];

// Defines the types of organization management options available.
export const ORGANIZATION_INFO_TYPE = [
  'Organization',
  'Billing',
  'Support',
  'CEM Info',
  'Design',
  'Forms Data Team',
];

// Defines the types of organization management options available.
export const USERS_COMMENTS_TYPE = ['Task List', 'Note List'];

// Defines the types of organization quick links available.
export const ORGANIZATION_QUICK_LINKS_TYPE = ['Quicklinks', 'Folders'];

// Defines the types of global quick links available.
export const GLOBAL_QUICK_LINKS_TYPE = ['Global Quicklinks', 'Global Folders'];

// Defines the types of global coach dashboard options available.
export const GLOBAL_COACH_DASHBOARD_TYPE = [
  'Client Information',
  'Organization Information',
];

// Defines the types of organization assignments that can be managed.
export const ASSIGNMENTS_TYPE = [
  'Organizations',
  'Locations',
  'Departments',
  'State',
  'City',
];

// Defines the types of organization management options available.
export const MY_PLANS_TYPE = ['Plans', 'User Plan', 'Assign Plan'];

// Defines the types of organization management options available.
export const ADD_REWARD_TYPE = ['Activities', 'Dates', 'Rewards'];

// Defines the types of organization registration options available.
export const ORGANIZATION_REGISTRATION_TYPE = [
  'Registration Option',
  'Spouse',
  'Health Assessment',
  'Covid 19',
  'SSO',
  'Program',
  'Health Form',
];

// Defines the types of organization registration options available for the global client engagement manager.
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

// Defines the plugins that should be hidden in the organization management interface.
export const HIDE_PLUGINS = [
  'Languagetext',
  'Census',
  'Companies',
  'Dynamictext',
  'Exercise',
  'Plannutrition',
  'Themes',
  'Users',
];
