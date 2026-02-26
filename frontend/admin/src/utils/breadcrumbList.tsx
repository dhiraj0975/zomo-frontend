// Utils
import { EMPTY_STRING } from '@common/constants/defaults';

export const dashboard = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Dashboard',
    path: '#',
    isActive: true,
  },
];

export const departmentTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Organizations',
    path: '/organizations',
    filterKey: 'organizations',
  },
  {
    title: 'Departments',
    path: '#',
    isActive: true,
  },
];

export const locationTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Organizations',
    path: '/organizations',
    filterKey: 'organizations',
  },
  {
    title: 'Locations',
    path: '#',
    isActive: true,
  },
];

export const documentTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Organizations',
    path: '/organizations',
    filterKey: 'organizations',
  },
  {
    title: 'Documents',
    path: '#',
    isActive: true,
  },
];

export const bannedWordsTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Organizations',
    path: '/organizations',
    filterKey: 'organizations',
  },
  {
    title: 'Banned Words',
    path: '#',
    isActive: true,
  },
];

export const orgQuickLinkTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Organizations',
    path: '/organizations',
    filterKey: 'organizations',
  },
  {
    title: 'Quicklink',
    path: '#',
    isActive: true,
  },
];

export const biometricProgramTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Organizations',
    path: '/organizations',
    filterKey: 'organizations',
  },
  {
    title: 'Biometric Program',
    path: '#',
    isActive: true,
  },
];

export const changeOrgQuickLinkOrderTable = (organizationId: number | null) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Organizations',
    path: '/organizations',
    filterKey: 'organizations',
  },
  {
    title: 'Quicklink',
    path: `/organizations/${organizationId}/quicklink`,
    filterKey: 'quickLinksList',
  },
  {
    title: 'Change Quicklink Order',
    path: '#',
    isActive: true,
  },
];

export const assignChampion = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Organizations',
    path: '/organizations',
    filterKey: 'organizations',
  },
  {
    title: 'Assign Champion',
    path: '#',
    isActive: true,
  },
];

export const addSSO = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Organizations',
    path: '/organizations',
    filterKey: 'organizations',
  },
  {
    title: 'Add SSO',
    path: '#',
    isActive: true,
  },
];

export const ssoConnect = (organizationId: number | null, ssoName: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Organizations',
    path: '/organizations',
    filterKey: 'organizations',
  },
  {
    title: 'Add SSO',
    path: `/organizations/${organizationId}/add-sso`,
  },
  {
    title: ssoName,
    path: '#',
    isActive: true,
  },
];

export const internalLinkTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'All Internal links',
    path: '#',
    isActive: true,
  },
];

export const careersTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Careers',
    path: '#',
    isActive: true,
  },
];

export const inquiriesTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Inquiries',
    path: '#',
    isActive: true,
  },
];

export const questionnaireSettingsTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Questionnaire Settings',
    path: '#',
    isActive: true,
  },
];

export const videoSettingsTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Videos Settings',
    path: '#',
    isActive: true,
  },
];

export const internalLinkAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Internal Links',
    path: '/internal-links',
    filterKey: 'internalLinks',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const fitbitConfigurationAdd = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Fitbit Configuration',
    path: '#',
    isActive: true,
  },
];

export const USDAConfigurationAdd = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'USDA Configuration',
    path: '#',
    isActive: true,
  },
];

export const globalCoachOrganizationUsersTable = (
  isCoach: boolean,
  organizationName: string
) => [
  {
    title: 'Home',
    path: isCoach ? '/coach-dashboard' : '/global-coach-dashboard',
  },
  {
    title: 'Organizations',
    path: '/administration/organizations',
    filterKey: 'organizations',
  },
  {
    title: organizationName,
    path: '#',
  },
  {
    title: 'Users',
    path: '#',
    isActive: true,
  },
];

export const globalCoachOrganizationCommentsTab = (
  isCoach: boolean,
  organizationId: number | null
) => [
  {
    title: 'Home',
    path: isCoach ? '/coach-dashboard' : '/global-coach-dashboard',
  },
  {
    title: 'Organizations',
    path: '/administration/organizations',
    filterKey: 'organizations',
  },
  {
    title: 'Users',
    path: `/administration/organizations/${organizationId}/users`,
    filterKey: 'orgSpecificUsers',
  },
  {
    title: 'Task & Note List',
    path: '#',
    isActive: true,
  },
];

export const globalCoachOrganizationCommentsTypeAdd = (
  isCoach: boolean,
  organizationId: number | null,
  userId: number | null,
  dynamicTitle: string,
  activeTab: string
) => [
  {
    title: 'Home',
    path: isCoach ? '/coach-dashboard' : '/global-coach-dashboard',
  },
  {
    title: 'Organizations',
    path: '/administration/organizations',
    filterKey: 'organizations',
  },
  {
    title: 'Users',
    path: `/administration/organizations/${organizationId}/users`,
    filterKey: 'orgSpecificUsers',
  },
  {
    title: 'Comments',
    path: `/administration/organizations/${organizationId}/users/${userId}/comments?tab=${activeTab}`,
    filterKey: activeTab === '0' ? 'tasks' : 'notes',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const globalCoachOrganizationIncentiveSummaryTable = (
  isCoach: boolean,
  organizationId: number | null
) => [
  {
    title: 'Home',
    path: isCoach ? '/coach-dashboard' : '/global-coach-dashboard',
  },
  {
    title: 'Organizations',
    path: '/administration/organizations',
    filterKey: 'organizations',
  },
  {
    title: 'Users',
    path: `/administration/organizations/${organizationId}/users`,
    filterKey: 'orgSpecificUsers',
  },
  {
    title: 'Incentive Summary',
    path: '#',
    isActive: true,
  },
];

export const globalCoachOrganizationEhrAssessment = (
  isCoach: boolean,
  organizationId: number | null
) => [
  {
    title: 'Home',
    path: isCoach ? '/coach-dashboard' : '/global-coach-dashboard',
  },
  {
    title: 'Organizations',
    path: '/administration/organizations',
    filterKey: 'organizations',
  },
  {
    title: 'Users',
    path: `/administration/organizations/${organizationId}/users`,
    filterKey: 'orgSpecificUsers',
  },
  {
    title: 'EHA Assessment',
    path: '#',
    isActive: true,
  },
];

export const globalCoachOrganizationEhrResults = (
  isCoach: boolean,
  organizationId: number | null
) => [
  {
    title: 'Home',
    path: isCoach ? '/coach-dashboard' : '/global-coach-dashboard',
  },
  {
    title: 'Organizations',
    path: '/administration/organizations',
    filterKey: 'organizations',
  },
  {
    title: 'Users',
    path: `/administration/organizations/${organizationId}/users`,
    filterKey: 'orgSpecificUsers',
  },
  {
    title: 'EHA Results',
    path: '#',
    isActive: true,
  },
];

export const globalCoachOrganizationBiometricsHealthTable = (
  isCoach: boolean,
  organizationId: number | null
) => [
  {
    title: 'Home',
    path: isCoach ? '/coach-dashboard' : '/global-coach-dashboard',
  },
  {
    title: 'Organizations',
    path: '/administration/organizations',
    filterKey: 'organizations',
  },
  {
    title: 'Users',
    path: `/administration/organizations/${organizationId}/users`,
    filterKey: 'orgSpecificUsers',
  },
  {
    title: 'Health Data',
    path: '#',
    isActive: true,
  },
];

export const globalCoachOrganizationEventAttendanceTable = (
  isCoach: boolean,
  organizationId: number | null
) => [
  {
    title: 'Home',
    path: isCoach ? '/coach-dashboard' : '/global-coach-dashboard',
  },
  {
    title: 'Organizations',
    path: '/administration/organizations',
    filterKey: 'organizations',
  },
  {
    title: 'Users',
    path: `/administration/organizations/${organizationId}/users`,
    filterKey: 'orgSpecificUsers',
  },
  {
    title: 'Events List',
    path: '#',
    isActive: true,
  },
];

export const globalCoachOrganizationMyPlan = (
  isCoach: boolean,
  organizationId: number | null
) => [
  {
    title: 'Home',
    path: isCoach ? '/coach-dashboard' : '/global-coach-dashboard',
  },
  {
    title: 'Organizations',
    path: '/administration/organizations',
    filterKey: 'organizations',
  },
  {
    title: 'Users',
    path: `/administration/organizations/${organizationId}/users`,
    filterKey: 'orgSpecificUsers',
  },
  {
    title: 'Plans',
    path: '#',
    isActive: true,
  },
];

export const planLabelEdit = (isCoach: boolean) => [
  {
    title: 'Home',
    path: isCoach ? '/coach-dashboard' : '/global-coach-dashboard',
  },
  {
    title: 'Organizations',
    path: '/administration/organizations',
    filterKey: 'organizations',
  },
  {
    title: 'Edit Plan Label',
    path: '#',
    isActive: true,
  },
];

export const fitbitDeleteEmailAdd = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Fitbit Delete Email',
    path: '#',
    isActive: true,
  },
];

export const viewAndInviteAdd = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Post Detail',
    path: '/emotional-well-being/journey-videos/video-data-list',
  },
  {
    title: 'Assign Tag',
    path: '#',
    isActive: true,
  },
];

export const recipeViewAndInviteChallengeAdd = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Recipe Challenges',
    path: '/challenges/challenge-categories/recipe-challenges',
  },
  {
    title: 'Invite',
    path: '#',
    isActive: true,
  },
];

export const healthyHabitViewAndInviteChallengeAdd = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Healthy Habit Challenges',
    path: '/challenges/challenge-categories/healthy-habit-challenges',
  },
  {
    title: 'Invite',
    path: '#',
    isActive: true,
  },
];

export const externalLinkViewAndInviteChallengeAdd = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'External Link Challenges',
    path: '/challenges/challenge-categories/external-link-challenges',
  },
  {
    title: 'Invite',
    path: '#',
    isActive: true,
  },
];

export const biometricResultViewAndInviteChallengeAdd = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Biometric Result Challenges',
    path: '/challenges/challenge-categories/biometric-result-challenges',
  },
  {
    title: 'Invite',
    path: '#',
    isActive: true,
  },
];

export const activityViewAndInviteChallengeAdd = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Activity Challenges',
    path: '/challenges/challenge-categories/activity-challenges',
  },
  {
    title: 'Invite',
    path: '#',
    isActive: true,
  },
];

export const tagsAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Tag Detail',
    path: '/emotional-well-being/journey-videos/tag-list',
    filterKey: 'tags',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const reportDownloadTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Report Download',
    path: '#',
    isActive: true,
  },
];

export const automaticReportTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Automatic Report',
    path: '#',
    isActive: true,
  },
];

export const organizationCensusDetailsTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Organization Census Details',
    path: '#',
    isActive: true,
  },
];

export const addReport = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Report Download',
    path: '/report/report-download',
    filterKey: 'reportDownload',
  },
  {
    title: 'Add Report',
    path: '#',
    isActive: true,
  },
];

export const addAutomaticReport = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Automatic Report',
    path: '/report/automatic-report-setting',
    filterKey: 'automaticReport',
  },
  {
    title: 'Add Report',
    path: '#',
    isActive: true,
  },
];

export const importUsers = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Import Users',
    path: '#',
    isActive: true,
  },
];

export const importUsersDataMapping = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Import Users',
    path: '/health-checkup-program/import-health-data',
    filterKey: 'importUsers',
  },
  {
    title: 'Data Mapping',
    path: '#',
    isActive: true,
  },
];

export const importWeightLossData = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Import Weight Loss Data',
    path: '#',
    isActive: true,
  },
];

export const importWeightLossDataMapping = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Import Weight Loss Data',
    path: '/challenges/import-weight-loss-data',
    filterKey: 'importWeightLossData',
  },
  {
    title: 'Data Mapping',
    path: '#',
    isActive: true,
  },
];

export const importWightLossDataErrorCode = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Import Weight Loss Data',
    path: '/challenges/import-weight-loss-data',
    filterKey: 'importWeightLossData',
  },
  {
    title: 'Error Code',
    path: '#',
    isActive: true,
  },
];

export const importUsersErrorCode = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Import Users',
    path: '/health-checkup-program/import-health-data',
    filterKey: 'importUsers',
  },
  {
    title: 'Error Code',
    path: '#',
    isActive: true,
  },
];

export const importUsersUploadHistory = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Import Users',
    path: '/health-checkup-program/import-health-data',
  },
  {
    title: 'Upload History',
    path: '#',
    isActive: true,
  },
];

export const biometricAdd = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Assessment',
    path: '/hra/assessment',
    filterKey: 'hraAssessments',
  },
  {
    title: 'Add Biometric',
    path: '#',
    isActive: true,
  },
];

export const organizationTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Organizations',
    path: '#',
    isActive: true,
  },
];

export const diseaseTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Disease',
    path: '#',
    isActive: true,
  },
];

export const changeDiseaseTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Disease',
    path: '/disease-management/diseases',
    filterKey: 'diseases',
  },
  {
    title: 'Change Diseases Order',
    path: '#',
    isActive: true,
  },
];

export const emailConfigureTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Communication',
    path: '#',
    isActive: true,
  },
];

export const eventCategoriesTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Events',
    path: '/events/event-list',
  },
  {
    title: 'Event Categories',
    path: '#',
    isActive: true,
  },
];

export const categoriesTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Activity',
    path: '/activities/activity-list',
  },
  {
    title: 'Category List',
    path: '#',
    isActive: true,
  },
];

export const vaccinationTypeTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Vaccination Type',
    path: '#',
    isActive: true,
  },
];

export const vaccinationTypeViewTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Covid Vaccination Type',
    path: '/covid19/vaccination-type',
    filterKey: 'vaccinationType',
  },
  {
    title: 'View Vaccination Type List',
    path: '#',
    isActive: true,
  },
];

export const vaccinationTypeAdd = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Vaccination Type List',
    path: '/covid19/vaccination-type',
    filterKey: 'vaccinationType',
  },
  {
    title: 'Add Vaccination Type',
    path: '#',
    isActive: true,
  },
];

export const activityListTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Activity',
    path: '/activities/activity-list',
  },
  {
    title: 'Activity List',
    path: '#',
    isActive: true,
  },
];

export const coachAssignmentsTable = [
  {
    title: 'Home',
    path: '/global-coach-dashboard',
  },
  {
    title: 'Assignment Coach',
    path: '#',
    isActive: true,
  },
];

export const globalCoachOrganizationsTable = (isCoach: boolean) => [
  {
    title: 'Home',
    path: isCoach ? '/coach-dashboard' : '/global-coach-dashboard',
  },
  {
    title: 'All Organizations',
    path: '#',
    isActive: true,
  },
];

export const coachesTable = [
  {
    title: 'Home',
    path: '/global-coach-dashboard',
  },
  {
    title: 'All Coaches',
    path: '#',
    isActive: true,
  },
];

export const commentsTab = (isCoach: boolean) => [
  {
    title: 'Home',
    path: isCoach ? '/coach-dashboard' : '/global-coach-dashboard',
  },
  {
    title: 'Users',
    path: '/administration/users',
    filterKey: 'users',
  },
  {
    title: 'Task & Note List',
    path: '#',
    isActive: true,
  },
];

export const incentiveSummaryTable = (isCoach: boolean) => [
  {
    title: 'Home',
    path: isCoach ? '/coach-dashboard' : '/global-coach-dashboard',
  },
  {
    title: 'Users',
    path: '/administration/users',
    filterKey: 'users',
  },
  {
    title: 'Incentive Summary',
    path: '#',
    isActive: true,
  },
];

export const ehrAssessment = (isCoach: boolean) => [
  {
    title: 'Home',
    path: isCoach ? '/coach-dashboard' : '/global-coach-dashboard',
  },
  {
    title: 'Users',
    path: '/administration/users',
    filterKey: 'users',
  },
  {
    title: 'EHA Assessment',
    path: '#',
    isActive: true,
  },
];

export const ehrResults = (isCoach: boolean) => [
  {
    title: 'Home',
    path: isCoach ? '/coach-dashboard' : '/global-coach-dashboard',
  },
  {
    title: 'Users',
    path: '/administration/users',
    filterKey: 'users',
  },
  {
    title: 'EHA Results',
    path: '#',
    isActive: true,
  },
];

export const biometricsHealthTable = (isCoach: boolean) => [
  {
    title: 'Home',
    path: isCoach ? '/coach-dashboard' : '/global-coach-dashboard',
  },
  {
    title: 'Users',
    path: '/administration/users',
    filterKey: 'users',
  },
  {
    title: 'Health Data',
    path: '#',
    isActive: true,
  },
];

export const eventAttendanceTable = (isCoach: boolean) => [
  {
    title: 'Home',
    path: isCoach ? '/coach-dashboard' : '/global-coach-dashboard',
  },
  {
    title: 'Users',
    path: '/administration/users',
    filterKey: 'users',
  },
  {
    title: 'Events List',
    path: '#',
    isActive: true,
  },
];

export const myPlan = (isCoach: boolean) => [
  {
    title: 'Home',
    path: isCoach ? '/coach-dashboard' : '/global-coach-dashboard',
  },
  {
    title: 'Users',
    path: '/administration/users',
    filterKey: 'users',
  },
  {
    title: 'Plans',
    path: '#',
    isActive: true,
  },
];

export const globalCoachUsersTable = (isCoach: boolean) => [
  {
    title: 'Home',
    path: isCoach ? '/coach-dashboard' : '/global-coach-dashboard',
  },
  {
    title: 'All Users',
    path: '#',
    isActive: true,
  },
];

export const coachSlotListingTable = [
  {
    title: 'Home',
    path: '/coach-dashboard',
  },
  {
    title: 'Slot Listing',
    path: '#',
    isActive: true,
  },
];

export const assignedUsersTable = [
  {
    title: 'Home',
    path: '/coach-dashboard',
  },
  {
    title: 'Organizations List',
    path: '#',
    isActive: true,
  },
];

export const customPointsTable = [
  {
    title: 'Home',
    path: '/coach-dashboard',
  },
  {
    title: 'Custom Points',
    path: '#',
    isActive: true,
  },
];

export const coachAssessmentsTable = [
  {
    title: 'Home',
    path: '/global-coach-dashboard',
  },
  {
    title: 'Coaches',
    path: '/administration/coaches',
    filterKey: 'coaches',
  },
  {
    title: 'Assignment',
    path: '#',
    isActive: true,
  },
];

export const coachDetailsTable = [
  {
    title: 'Home',
    path: '/global-coach-dashboard',
  },
  {
    title: 'Assignments',
    path: '/coach/assignments',
    filterKey: 'coachAssignments',
  },
  {
    title: 'Coach Details',
    path: '#',
    isActive: true,
  },
];

export const cardDetailTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Healthy Habit Challenges',
    path: '/challenges/challenge-categories/healthy-habit-challenges',
    filterKey: 'healthyHabitChallenges',
  },
  {
    title: 'Card Detail',
    path: '#',
    isActive: true,
  },
];

export const squareDetailTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Healthy Habit Challenges',
    path: '/challenges/challenge-categories/healthy-habit-challenges',
    filterKey: 'healthyHabitChallenges',
  },
  {
    title: 'Square Detail',
    path: '#',
    isActive: true,
  },
];

export const challengeActivitiesListTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Activities',
    path: '#',
    isActive: true,
  },
];

export const activeChallengesListTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Schedule Challenges',
    path: '#',
    isActive: true,
  },
];

export const challengesListTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'View Challenges',
    path: '#',
    isActive: true,
  },
];

export const activityChallengesListTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Activity Challenges',
    path: '#',
    isActive: true,
  },
];

export const recipeChallengesListTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Recipe Challenges',
    path: '#',
    isActive: true,
  },
];

export const externalLinkChallengesListTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'External Link Challenges',
    path: '#',
    isActive: true,
  },
];

export const biometricResultChallengesListTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Biometric Result Challenges',
    path: '#',
    isActive: true,
  },
];

export const healthyHabitChallengesListTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Healthy Habit Challenges',
    path: '#',
    isActive: true,
  },
];

export const quizCategoryTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Quiz Category',
    path: '#',
    isActive: true,
  },
];

export const quizListTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Quiz List',
    path: '#',
    isActive: true,
  },
];

export const webinarQuizListTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Webinars',
    path: '/learning/webinars',
    filterKey: 'webinars',
  },
  {
    title: 'Webinar Quiz',
    path: '#',
    isActive: true,
  },
];

export const quizSchedulingTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Schedule List',
    path: '#',
    isActive: true,
  },
];

export const quizSectionsTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Quiz List',
    path: '/learning/quiz',
    filterKey: 'quizList',
  },
  {
    title: 'View Sections',
    path: '#',
    isActive: true,
  },
];

export const webinarQuizSectionsTable = (webinarId: number | null) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Webinars',
    path: '/learning/webinars',
    filterKey: 'webinars',
  },
  {
    title: 'Webinar Quiz',
    path: `/learning/webinars/${webinarId}/webinar-quiz`,
    filterKey: 'quizList',
  },
  {
    title: 'View Sections',
    path: '#',
    isActive: true,
  },
];

export const quizQuestionsTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Quiz List',
    path: '/learning/quiz',
    filterKey: 'quizList',
  },
  {
    title: 'View Questions',
    path: '#',
    isActive: true,
  },
];

export const webinarQuizQuestionsTable = (webinarId: number | null) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Webinars',
    path: '/learning/webinars',
    filterKey: 'webinars',
  },
  {
    title: 'Webinar Quiz',
    path: `/learning/webinars/${webinarId}/webinar-quiz`,
    filterKey: 'quizList',
  },
  {
    title: 'View Questions',
    path: '#',
    isActive: true,
  },
];

export const quizPreview = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Quiz List',
    path: '/learning/quiz',
    filterKey: 'quizList',
  },
  {
    title: 'Preview',
    path: '#',
    isActive: true,
  },
];

export const webinarQuizPreview = (webinarId: number | null) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Webinars',
    path: '/learning/webinars',
    filterKey: 'webinars',
  },
  {
    title: 'Webinar Quiz',
    path: `/learning/webinars/${webinarId}/webinar-quiz`,
    filterKey: 'quizList',
  },
  {
    title: 'Preview',
    path: '#',
    isActive: true,
  },
];

export const quizAssignAdd = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Schedule List',
    path: '/learning/scheduling',
    filterKey: 'quizScheduling',
  },
  {
    title: 'Assign Quiz',
    path: '#',
    isActive: true,
  },
];

export const webinarQuizAssignAdd = (webinarId: number | null) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Webinars',
    path: '/learning/webinars',
    filterKey: 'webinars',
  },
  {
    title: 'Webinar Quiz',
    path: `/learning/webinars/${webinarId}/webinar-quiz`,
    filterKey: 'quizList',
  },
  {
    title: 'Assign Quiz',
    path: '#',
    isActive: true,
  },
];

export const quizCategoryAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Quiz Category',
    path: '/learning/categories',
    filterKey: 'quizCategory',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const quizAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Quiz List',
    path: '/learning/quiz',
    filterKey: 'quizList',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const webinarQuizAdd = (
  webinarId: number | null,
  dynamicTitle: string
) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Webinars',
    path: '/learning/webinars',
    filterKey: 'webinars',
  },
  {
    title: 'Webinar Quiz',
    path: `/learning/webinars/${webinarId}/webinar-quiz`,
    filterKey: 'quizList',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const quizQuestionAdd = (
  quizId: number | null,
  dynamicTitle: string
) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Quiz List',
    path: '/learning/quiz',
    filterKey: 'quizList',
  },
  {
    title: 'View Questions',
    path: `/learning/quiz/${quizId}/view-questions`,
    filterKey: 'quizQuestions',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const webinarQuizQuestionAdd = (
  webinarId: number | null,
  quizId: number | null,
  dynamicTitle: string
) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Webinars',
    path: '/learning/webinars',
    filterKey: 'webinars',
  },
  {
    title: 'Webinar Quiz',
    path: `/learning/webinars/${webinarId}/webinar-quiz`,
    filterKey: 'quizList',
  },
  {
    title: 'View Questions',
    path: `/learning/webinars/${webinarId}/webinar-quiz/${quizId}/view-questions`,
    filterKey: 'quizQuestions',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const quizSectionAdd = (quizId: number | null, dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Quiz List',
    path: '/learning/quiz',
    filterKey: 'quizList',
  },
  {
    title: 'View Sections',
    path: `/learning/quiz/${quizId}/view-sections`,
    filterKey: 'quizSections',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const webinarQuizSectionAdd = (
  webinarId: number | null,
  quizId: number | null,
  dynamicTitle: string
) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Webinars',
    path: '/learning/webinars',
    filterKey: 'webinars',
  },
  {
    title: 'Webinar Quiz',
    path: `/learning/webinars/${webinarId}/webinar-quiz`,
    filterKey: 'quizList',
  },
  {
    title: 'View Sections',
    path: `/learning/webinars/${webinarId}/webinar-quiz/${quizId}/view-sections`,
    filterKey: 'quizSections',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const webinarsTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Webinars',
    path: '#',
    isActive: true,
  },
];

export const assignAllWebinar = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Webinars',
    path: '/learning/webinars',
    filterKey: 'webinars',
  },
  {
    title: 'Assign All Webinar Videos',
    path: '#',
    isActive: true,
  },
];

export const assignAllWebinarQuiz = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Webinars',
    path: '/learning/webinars',
    filterKey: 'webinars',
  },
  {
    title: 'Assign All Webinar Quiz',
    path: '#',
    isActive: true,
  },
];

export const webinarsAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Webinars',
    path: '/learning/webinars',
    filterKey: 'webinars',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const eventListTable = (isGlobalCoach: boolean) => [
  {
    title: 'Home',
    path: isGlobalCoach ? '/global-coach-dashboard' : '/dashboard',
  },
  {
    title: 'Events',
    path: '/events/event-list',
  },
  {
    title: 'Event List',
    path: '#',
    isActive: true,
  },
];

export const activitiesTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Activities',
    path: '#',
    isActive: true,
  },
];

export const activityTrackerFormTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Forms',
    path: '#',
    isActive: true,
  },
];

export const activityTrackerReviewTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Review',
    path: '#',
    isActive: true,
  },
];

export const insurancePlansTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Campaign',
    path: '/campaign/campaign-list',
  },
  {
    title: 'Insurance Plan List',
    path: '#',
    isActive: true,
  },
];

export const tagsTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Tag Detail',
    path: '#',
    isActive: true,
  },
];

export const videosTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Post Detail',
    path: '#',
    isActive: true,
  },
];

export const campaignsTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Campaign',
    path: '/campaign/campaign-list',
  },
  {
    title: 'Campaign List',
    path: '#',
    isActive: true,
  },
];

export const dueDateTextsTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Campaign',
    path: '/campaign/campaign-list',
  },
  {
    title: 'Due Date Text',
    path: '#',
    isActive: true,
  },
];

export const pointSliderSettingsTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Campaign',
    path: '/campaign/campaign-list',
  },
  {
    title: 'Point Slider Settings',
    path: '#',
    isActive: true,
  },
];

export const spouseSettingsTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Campaign',
    path: '/campaign/campaign-list',
  },
  {
    title: 'Spouse Settings',
    path: '#',
    isActive: true,
  },
];

export const tabSliderSettingsTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Campaign',
    path: '/campaign/campaign-list',
  },
  {
    title: 'Tab Slider Settings',
    path: '#',
    isActive: true,
  },
];

export const incentiveReportsTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Campaign',
    path: '/campaign/campaign-list',
  },
  {
    title: 'Incentive report request',
    path: '#',
    isActive: true,
  },
];

export const viewTimeSlotTable = (
  isGlobalCoach: boolean,
  catId: number | null
) => [
  {
    title: 'Home',
    path: isGlobalCoach ? '/global-coach-dashboard' : '/dashboard',
  },
  {
    title: 'Events',
    path: catId ? `/events/event-list?catId=${catId}` : '/events/event-list',
    filterKey: 'events',
  },
  {
    title: 'Slot Listing',
    path: '#',
    isActive: true,
  },
];

export const deviceConfigurationsTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Dynamic Text',
    path: '#',
    isActive: true,
  },
];

export const fitbitUsersTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Fitbit Users',
    path: '#',
    isActive: true,
  },
];

export const diseaseFormsTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Disease Forms',
    path: '#',
    isActive: true,
  },
];

export const quickLinkTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Quicklink',
    path: '#',
    isActive: true,
  },
];

export const quickLinksTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Quicklink',
    path: '#',
    isActive: true,
  },
];

export const changeQuickLinksOrderTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Quicklink',
    path: '/quicklink',
    filterKey: 'globalQuickLinksList',
  },
  {
    title: 'Change Quicklinks Order',
    path: '#',
    isActive: true,
  },
];

export const quickLinkFolderTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Quicklink',
    path: '/quicklink',
    filterKey: 'quickLink',
  },
  {
    title: 'Quicklink Folders',
    path: '#',
    isActive: true,
  },
];

export const generalSettingsTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Organizations',
    path: '/organizations',
    filterKey: 'organizations',
  },
  {
    title: 'General Settings',
    path: '#',
    isActive: true,
  },
];

export const widgetManagementTab = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Organizations',
    path: '/organizations',
    filterKey: 'organizations',
  },
  {
    title: 'Upcoming Activities',
    path: '#',
    isActive: true,
  },
];

export const organizationInfoTab = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Organizations',
    path: '/organizations',
    filterKey: 'organizations',
  },
  {
    title: 'Organization Info',
    path: '#',
    isActive: true,
  },
];

export const organizationAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Organizations',
    path: '/organizations',
    filterKey: 'organizations',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const organizationDashboard = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Organizations',
    path: '/organizations',
    filterKey: 'organizations',
  },
  {
    title: 'Customize Dashboard',
    path: '#',
    isActive: true,
  },
];

export const agreementSettingTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Users',
    path: '/users/users-list',
    filterKey: 'users',
  },
  {
    title: 'User Agreement Settings',
    path: '#',
    isActive: true,
  },
];

export const agreementSettingEdit = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Users',
    path: '/users/users-list',
    filterKey: 'users',
  },
  {
    title: 'User Agreement Settings ',
    path: '/users/agreement-settings',
  },
  {
    title: 'Login Agreement Settings',
    path: '#',
    isActive: true,
  },
];

export const importRequestTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Users',
    path: '/users/users-list',
    filterKey: 'users',
  },
  {
    title: 'Users Import Request',
    path: '#',
    isActive: true,
  },
];

export const permissions = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Users',
    path: '/users/users-list',
    filterKey: 'users',
  },
  {
    title: 'Permissions',
    path: '#',
    isActive: true,
  },
];

export const userRoleTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Users',
    path: '/users/users-list',
    filterKey: 'users',
  },
  {
    title: 'Roles',
    path: '#',
    isActive: true,
  },
];

export const userRoleAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Users',
    path: '/users/users-list',
    filterKey: 'users',
  },
  {
    title: 'Roles',
    path: '/users/roles',
    filterKey: 'roles',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const userTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Users',
    path: '#',
    isActive: true,
  },
];

export const userAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Users',
    path: '/users/users-list',
    filterKey: 'users',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const coachAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/global-coach-dashboard',
  },
  {
    title: 'Assignment Coach',
    path: '/coach/assignments',
    filterKey: 'coachAssignments',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const resetPassword = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Users',
    path: '/users/users-list',
    filterKey: 'users',
  },
  {
    title: 'Reset Password',
    path: '#',
    isActive: true,
  },
];

export const userTabSetting = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Users',
    path: '/users/users-list',
    filterKey: 'users',
  },
  {
    title: 'Tab Settings',
    path: '#',
    isActive: true,
  },
];

export const emotionalWellBeingCopy = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Emotional Well-Being Copy',
    path: '#',
    isActive: true,
  },
];

export const questionnaireUsers = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Questionnaire Users',
    path: '#',
    isActive: true,
  },
];

export const hraReset = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'HRA Reset',
    path: '#',
    isActive: true,
  },
];

export const hraPreventiveCare = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'HRA Preventive Care',
    path: '#',
    isActive: true,
  },
];

export const emotionalWellBeingSurveySettings = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Emotional Well-Being Survey Settings',
    path: '#',
    isActive: true,
  },
];

export const emotionalWellBeingSurveyLists = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Emotional Well-Being Survey Lists',
    path: '#',
    isActive: true,
  },
];

export const assessments = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'HRA',
    path: '#',
    isActive: true,
  },
];

export const assessmentTextSection = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Assessment Text',
    path: '#',
    isActive: true,
  },
];

export const biometricsTextSection = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Biometrics Text',
    path: '#',
    isActive: true,
  },
];

export const userAssessment = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Assessment',
    path: '/hra/assessment',
    filterKey: 'hraAssessments',
  },
  {
    title: 'User Assessment',
    path: '#',
    isActive: true,
  },
];

export const questionOptionTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Options',
    path: '#',
    isActive: true,
  },
];

export const changeQuestionOptionOrderTable = (questionId: number | null) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Options',
    path: `/hra/questions/options/${questionId}`,
    filterKey: 'questionOptions',
  },
  {
    title: 'Change Options Order',
    path: '#',
    isActive: true,
  },
];

export const physicianCreditRemove = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'HRA',
    path: '#',
    isActive: true,
  },
];

export const physicianCreditRemoveAdd = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'HRA',
    path: '#',
    isActive: true,
  },
];

export const availableLanguagesTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Languages',
    path: '#',
  },
  {
    title: 'Available Languages',
    path: '#',
    isActive: true,
  },
];

export const changeAvailableLanguagesOrderTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Languages',
    path: '#',
  },
  {
    title: 'Available Languages',
    path: '/languages/available-languages',
    filterKey: 'languages',
  },
  {
    title: 'Change Languages Order',
    path: '#',
    isActive: true,
  },
];

export const availableLanguagesAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Languages',
    path: '#',
  },
  {
    title: 'Available Languages',
    path: '/languages/available-languages',
    filterKey: 'languages',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const diseasesAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Disease',
    path: '/disease-management/diseases',
    filterKey: 'diseases',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const eventCategoryAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Events',
    path: '/events/event-list',
    filterKey: 'events',
  },
  {
    title: 'Event Categories',
    path: '/events/event-categories',
    filterKey: 'eventCategory',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const categoriesAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Activity',
    path: '/activities/activity-list',
    filterKey: 'activities',
  },
  {
    title: 'Category',
    path: '/activities/category-list',
    filterKey: 'categories',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const activityListAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Activity',
    path: '/activities/activity-list',
    filterKey: 'activities',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const commentsTypeAdd = (
  isCoach: boolean,
  userId: number | null,
  dynamicTitle: string,
  activeTab: string
) => [
  {
    title: 'Home',
    path: isCoach ? '/coach-dashboard' : '/global-coach-dashboard',
  },
  {
    title: 'Users',
    path: `/administration/users`,
    filterKey: 'users',
  },
  {
    title: 'Comments',
    path: `/administration/users/${userId}/comments?tab=${activeTab}`,
    filterKey: activeTab === '0' ? 'tasks' : 'notes',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const challengeActivitiesListAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Activities',
    path: '/challenges/activities',
    filterKey: 'challengeActivities',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const activityChallengeAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Activity Challenges',
    path: '/challenges/challenge-categories/activity-challenges',
    filterKey: 'activityChallenges',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const recipeChallengeAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Recipe Challenges',
    path: '/challenges/challenge-categories/recipe-challenges',
    filterKey: 'recipeChallenges',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const externalLinkChallengeAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'External Link Challenges',
    path: '/challenges/challenge-categories/external-link-challenges',
    filterKey: 'externalLinkChallenges',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const biometricResultChallengeAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Biometric Result Challenges',
    path: '/challenges/challenge-categories/biometric-result-challenges',
    filterKey: 'biometricResultChallenges',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const healthyHabitChallengeAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Healthy Habit Challenges',
    path: '/challenges/challenge-categories/healthy-habit-challenges',
    filterKey: 'healthyHabitChallenges',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const eventAdd = (
  isGlobalCoach: boolean,
  dynamicTitle: string,
  catId: number | null
) => [
  {
    title: 'Home',
    path: isGlobalCoach ? '/global-coach-dashboard' : '/dashboard',
  },
  {
    title: 'Events',
    path: catId ? `/events/event-list/${catId}` : '/events/event-list',
    filterKey: 'events',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const activitiesAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Activities',
    path: '/activity-tracker/activities',
    filterKey: 'activityTracker',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const reimbursementsActivitiesAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'List',
    path: '/reimbursements/activities',
    filterKey: 'reimbursements',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const insurancePlansAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Campaign',
    path: '/campaign/campaign-list',
    filterKey: 'campaigns',
  },
  {
    title: 'Insurance Plan List',
    path: '/campaign/insurance-plan-list',
    filterKey: 'insurancePlans',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const copyDataAdd = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Copy Data',
    path: '#',
    isActive: true,
  },
];

export const copySheetDataAdd = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Copy Sheet Data',
    path: '#',
    isActive: true,
  },
];

export const campaignAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Campaign',
    path: '/campaign/campaign-list',
    filterKey: 'campaigns',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const campaignAddReward = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Campaign',
    path: '/campaign/campaign-list',
    filterKey: 'campaigns',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const campaignViewReward = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Campaign',
    path: '/campaign/campaign-list',
    filterKey: 'campaigns',
  },
  {
    title: 'View Reward',
    path: '#',
    isActive: true,
  },
];

export const reviewAdd = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Review',
    path: '/activity-tracker/review',
    filterKey: 'review',
  },
  {
    title: 'View Submitted Form',
    path: '#',
    isActive: true,
  },
];

export const reimbursementsReviewAdd = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Review',
    path: '/reimbursements/review',
    filterKey: 'reimbursementReview',
  },
  {
    title: 'View Submitted Form',
    path: '#',
    isActive: true,
  },
];

export const creteFormAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Forms',
    path: '/activity-tracker/forms',
    filterKey: 'forms',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const reimbursementsCreteFormAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Forms',
    path: '/reimbursements/forms',
    filterKey: 'reimbursementForms',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const configurationAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Device Configuration',
    path: '/device-configurations',
    filterKey: 'deviceConfigurations',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const diseaseFormAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Disease Form',
    path: '/disease-management/disease-forms',
    filterKey: 'diseaseForms',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const translationLanguagesAdd = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Languages',
    path: '/languages/available-languages',
  },
  {
    title: 'Translation Language',
    path: '#',
    isActive: true,
  },
];

export const formInstructionsTable = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Form Instructions',
    path: '#',
    isActive: true,
  },
];

export const formInstructionsAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Form Instructions',
    path: '/health-checkup-program/form-instructions',
    filterKey: 'formInstructions',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const formInstructionsPhysician = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Form Instructions',
    path: '/health-checkup-program/form-instructions',
    filterKey: 'formInstructions',
  },
  {
    title: 'Physician Form Customization',
    path: '#',
    isActive: true,
  },
];

export const formInstructionsDental = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Form Instructions',
    path: '/health-checkup-program/form-instructions',
    filterKey: 'formInstructions',
  },
  {
    title: 'Dental Form Customization',
    path: '#',
    isActive: true,
  },
];

export const formInstructionsOptometrist = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Form Instructions',
    path: '/health-checkup-program/form-instructions',
    filterKey: 'formInstructions',
  },
  {
    title: 'Optometrist Form Customization',
    path: '#',
    isActive: true,
  },
];

export const formInstructionsTobacco = [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Form Instructions',
    path: '/health-checkup-program/form-instructions',
    filterKey: 'formInstructions',
  },
  {
    title: 'Tobacco Form Customization',
    path: '#',
    isActive: true,
  },
];

export const quickLinkAdd = (
  organizationId: number | null,
  dynamicTitle: string
) => {
  // Initialize the links array with the first three items
  const links: any = [
    {
      title: 'Home',
      path: '/dashboard',
    },
    {
      title: 'Quicklink',
      path: '/quicklink',
      filterKey: 'quickLink',
    },
    {
      title: organizationId ? 'Quicklinks' : 'Add Global Quicklink',
      path: organizationId ? `/quicklink/${organizationId}/quicklinks` : '#',
      filterKey: organizationId ? 'quickLinks' : EMPTY_STRING,
      isActive: !organizationId,
    },
  ];

  // Conditionally add the dynamic title link if it has a value
  if (organizationId) {
    links.push({
      title: dynamicTitle,
      path: '#',
      isActive: true,
    });
  }

  return links;
};

export const quickLinkFolderAdd = (
  organizationId: number | null,
  dynamicTitle: string
) => {
  // Initialize the links array with the first three items
  const links: any = [
    {
      title: 'Home',
      path: '/dashboard',
    },
    {
      title: 'Quicklink',
      path: '/quicklink',
      filterKey: 'quickLink',
    },
    {
      title: organizationId ? 'Quicklink Folders' : 'Add Global Folder',
      path: organizationId ? `/quicklink/${organizationId}/folders` : '#',
      filterKey: organizationId ? 'folders' : EMPTY_STRING,
      isActive: !organizationId,
    },
  ];

  // Conditionally add the dynamic title link if it has a value
  if (organizationId) {
    links.push({
      title: dynamicTitle,
      path: '#',
      isActive: true,
    });
  }

  return links;
};

export const vaccinationTypeViewAdd = (
  organizationId: number | null,
  dynamicTitle: string
) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Vaccination Type List',
    path: '/covid19/vaccination-type',
    filterKey: 'vaccinationType',
  },
  {
    title: 'Vaccination Type View',
    path: `/covid19/vaccination-type/${organizationId}/view`,
    filterKey: 'vaccinationTypeView',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const standardsCareTable = (diseaseDetails: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Disease',
    path: '/disease-management/diseases',
    filterKey: 'diseases',
  },
  {
    title: diseaseDetails,
    path: '#',
  },
  {
    title: 'Standards of Care',
    path: '#',
    isActive: true,
  },
];

export const standardsCareAdd = (
  diseaseId: number | null,
  diseaseDetails: string,
  dynamicTitle: string
) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Disease',
    path: '/disease-management/diseases',
    filterKey: 'diseases',
  },
  {
    title: diseaseDetails,
    path: `/disease-management/diseases/${diseaseId}/standards-care`,
    filterKey: 'standardsCare',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const timeSlotAdd = (
  isGlobalCoach: boolean,
  eventId: number | null,
  dynamicTitle: string,
  catId: number | null
) => [
  {
    title: 'Home',
    path: isGlobalCoach ? '/global-coach-dashboard' : '/dashboard',
  },
  {
    title: 'Events',
    path: catId ? `/events/event-list/${catId}` : '/events/event-list',
    filterKey: 'events',
  },
  {
    title: 'Slot Listing',
    path: `/events/event-list/${eventId}/view-time-slot`,
    filterKey: 'timeSlots',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const slotListingTable = (
  isGlobalCoach: boolean,
  eventId: number | null,
  catId: number | null
) => [
  {
    title: 'Home',
    path: isGlobalCoach ? '/global-coach-dashboard' : '/dashboard',
  },
  {
    title: 'Events',
    path: catId ? `/events/event-list/${catId}` : '/events/event-list',
    filterKey: 'events',
  },
  {
    title: 'Slot Listing',
    path: `/events/event-list/${eventId}/view-time-slot`,
    filterKey: 'timeSlots',
  },
  {
    title: 'Slots',
    path: '#',
    isActive: true,
  },
];

export const slotAttendeesListingTable = (
  isGlobalCoach: boolean,
  eventId: number | null,
  timeSlotId: number | null
) => [
  {
    title: 'Home',
    path: isGlobalCoach ? '/global-coach-dashboard' : '/dashboard',
  },
  {
    title: 'Events',
    path: '/events/event-list',
    filterKey: 'events',
  },
  {
    title: 'Slot Listing',
    path: `/events/event-list/${eventId}/view-time-slot`,
    filterKey: 'timeSlots',
  },
  {
    title: 'Slots',
    path: `/events/event-list/${eventId}/view-time-slot/${timeSlotId}/slot-listing`,
    filterKey: 'slots',
  },
  {
    title: 'Attendee List',
    path: '#',
    isActive: true,
  },
];

export const questionOptionAdd = (
  questionId: number | null,
  dynamicTitle: string
) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Options',
    path: `/hra/questions/options/${questionId}`,
    filterKey: 'questionOptions',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const communicationCampaignsTable = [
  {
    title: 'Communication',
    path: '/communication/campaigns',
    filterKey: 'campaigns',
  },
  {
    title: 'Campaigns',
    path: '#',
    isActive: true,
  },
];

export const communicationCampaignsAdd = (dynamicTitle: string) => [
  {
    title: 'Communication',
    path: '/communication/campaigns',
    filterKey: 'campaigns',
  },
  {
    title: 'Campaigns',
    path: '/communication/campaigns',
    filterKey: 'campaigns',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const templatesTable = [
  {
    title: 'Communication',
    path: '/communication/campaigns',
    filterKey: 'campaigns',
  },
  {
    title: 'Templates',
    path: '#',
    isActive: true,
  },
];

export const mailingGroupsTable = [
  {
    title: 'Communication',
    path: '/communication/campaigns',
    filterKey: 'campaigns',
  },
  {
    title: 'Mailing Groups',
    path: '#',
    isActive: true,
  },
];

export const emailConfigureAdd = (dynamicTitle: string) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'Communication',
    path: '/communication/email-configure',
    filterKey: 'communication',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const templatesAdd = (dynamicTitle: string) => [
  {
    title: 'Communication',
    path: '/communication/campaigns',
    filterKey: 'campaigns',
  },
  {
    title: 'Communication',
    path: '/communication/templates',
    filterKey: 'templates',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const mailingGroupsAdd = (dynamicTitle: string) => [
  {
    title: 'Communication',
    path: '/communication/campaigns',
    filterKey: 'campaigns',
  },
  {
    title: 'Mailing Groups',
    path: '/communication/mailing-groups',
    filterKey: 'mailingGroups',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const assetsTable = [
  {
    title: 'Communication',
    path: '/communication/campaigns',
    filterKey: 'campaigns',
  },
  {
    title: 'Assets',
    path: '#',
    isActive: true,
  },
];

export const assetsAdd = [
  {
    title: 'Communication',
    path: '/communication/campaigns',
    filterKey: 'campaigns',
  },
  {
    title: 'Assets',
    path: '/communication/assets/add',
    filterKey: 'assets',
  },
  {
    title: 'Add',
    path: '#',
    isActive: true,
  },
];

export const plansTable = (isGlobalCoach: boolean) => [
  {
    title: 'Home',
    path: isGlobalCoach ? '/global-coach-dashboard' : '/dashboard',
  },
  {
    title: 'Plans',
    path: '#',
    isActive: true,
  },
];

export const blocksTable = (isGlobalCoach: boolean) => [
  {
    title: 'Home',
    path: isGlobalCoach ? '/global-coach-dashboard' : '/dashboard',
  },
  {
    title: 'Plans',
    path: '/my-plan/plans',
    filterKey: 'plans',
  },
  {
    title: 'Blocks',
    path: '#',
    isActive: true,
  },
];

export const changeBlocksOrderTable = (
  isGlobalCoach: boolean,
  planId: number | null
) => [
  {
    title: 'Home',
    path: isGlobalCoach ? '/global-coach-dashboard' : '/dashboard',
  },
  {
    title: 'Plans',
    path: '/my-plan/plans',
    filterKey: 'plans',
  },
  {
    title: 'Blocks',
    path: `/my-plan/plans/${planId}/view-blocks`,
    filterKey: 'blocks',
  },
  {
    title: 'Change Blocks Order',
    path: '#',
    isActive: true,
  },
];

export const blockActivitiesTable = (
  isGlobalCoach: boolean,
  planId: number | null
) => [
  {
    title: 'Home',
    path: isGlobalCoach ? '/global-coach-dashboard' : '/dashboard',
  },
  {
    title: 'Plans',
    path: '/my-plan/plans',
    filterKey: 'plans',
  },
  {
    title: 'Blocks',
    path: `/my-plan/plans/${planId}/view-blocks`,
    filterKey: 'blocks',
  },
  {
    title: 'Activities',
    path: '#',
    isActive: true,
  },
];

export const changeBlockActivitiesOrderTable = (
  isGlobalCoach: boolean,
  planId: number | null,
  blockId: number | null
) => [
  {
    title: 'Home',
    path: isGlobalCoach ? '/global-coach-dashboard' : '/dashboard',
  },
  {
    title: 'Plans',
    path: '/my-plan/plans',
    filterKey: 'plans',
  },
  {
    title: 'Blocks',
    path: `/my-plan/plans/${planId}/view-blocks`,
    filterKey: 'blocks',
  },
  {
    title: 'Activities',
    path: `/my-plan/plans/${planId}/view-blocks/${blockId}/view-activities`,
    filterKey: 'blockActivities',
  },
  {
    title: 'Change Activities Order',
    path: '#',
    isActive: true,
  },
];

export const blockActivitiesAdd = (
  isGlobalCoach: boolean,
  planId: number | null,
  blockId: number | null,
  dynamicTitle: string
) => [
  {
    title: 'Home',
    path: isGlobalCoach ? '/global-coach-dashboard' : '/dashboard',
  },
  {
    title: 'Blocks',
    path: `/my-plan/plans/${planId}/view-blocks`,
    filterKey: 'blocks',
  },
  {
    title: 'Activities',
    path: `/my-plan/plans/${planId}/view-blocks/${blockId}/view-activities`,
    filterKey: 'blockActivities',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const businessRulesTable = (isGlobalCoach: boolean) => [
  {
    title: 'Home',
    path: isGlobalCoach ? '/global-coach-dashboard' : '/dashboard',
  },
  {
    title: 'Business Rules',
    path: '#',
    isActive: true,
  },
];

export const businessRuleAdd = (
  isGlobalCoach: boolean,
  dynamicTitle: string
) => [
  {
    title: 'Home',
    path: isGlobalCoach ? '/global-coach-dashboard' : '/dashboard',
  },
  {
    title: 'Business Rules',
    path: '/my-plan/business-rules',
    filterKey: 'businessRules',
  },
  {
    title: dynamicTitle,
    path: '#',
    isActive: true,
  },
];

export const managerOrganizationTable = (isGlobalCoach: boolean) => [
  {
    title: 'Home',
    path: isGlobalCoach ? '/global-coach-dashboard' : '/dashboard',
  },
  {
    title: 'All Organization',
    path: '#',
    isActive: true,
  },
];

export const assignPlanAdd = (data: any) => [
  {
    title: 'Home',
    path: data?.isRole ? '/global-coach-dashboard' : '/dashboard',
  },
  {
    title: 'All Organization',
    path: '/my-plan/assign-plan',
    filterKey: 'managerOrganization',
  },
  {
    title: 'Assign Plans',
    path: '#',
    isActive: true,
  },
  {
    title: data?.organizationName,
    path: '#',
    isActive: true,
  },
];

export const assignCoach = (isCoach: boolean) => [
  {
    title: 'Home',
    path: '/global-coach-dashboard',
  },
  {
    title: isCoach ? 'All Organizations' : 'Assignments',
    path: isCoach ? '/administration/organizations' : '/coach/assignments',
    filterKey: isCoach ? 'organizations' : 'coachAssignments',
  },
  {
    title: 'Assign Coach',
    path: '#',
    isActive: true,
  },
];

export const allAssignedPlansTable = (data: any) => [
  {
    title: 'Home',
    path: data?.isRole ? '/global-coach-dashboard' : '/dashboard',
  },
  {
    title: 'All Organization',
    path: '/my-plan/assign-plan',
    filterKey: 'managerOrganization',
  },
  {
    title: 'All Assigned Plans',
    path: '#',
  },
  {
    title: data?.organizationName,
    path: '#',
    isActive: true,
  },
];

export const assignBusinessRuleAdd = (organizationId: number | null) => [
  {
    title: 'Home',
    path: '/dashboard',
  },
  {
    title: 'All Organization',
    path: '/my-plan/assign-plan',
    filterKey: 'managerOrganization',
  },
  {
    title: 'All Assigned Plans',
    path: `/my-plan/assign-plan/${organizationId}/view-plan`,
    filterKey: 'allAssignedPlansTable',
  },
  {
    title: 'Assigned Business Rules',
    path: '#',
    isActive: true,
  },
];

export const defaultDescriptionTable = (isGlobalCoach: boolean) => [
  {
    title: 'Home',
    path: isGlobalCoach ? '/global-coach-dashboard' : '/dashboard',
  },
  {
    title: 'Default Description',
    path: '#',
    isActive: true,
  },
];

export const importActivitiesUsers = (isGlobalCoach: boolean) => [
  {
    title: 'Home',
    path: isGlobalCoach ? '/global-coach-dashboard' : '/dashboard',
  },
  {
    title: 'Import Activities',
    path: '#',
    isActive: true,
  },
];

export const completionsListTable = (isGlobalCoach: boolean) => [
  {
    title: 'Home',
    path: isGlobalCoach ? '/global-coach-dashboard' : '/dashboard',
  },
  {
    title: 'Completion List',
    path: '#',
    isActive: true,
  },
];

export const completionsListViewTable = (isGlobalCoach: boolean) => [
  {
    title: 'Home',
    path: isGlobalCoach ? '/global-coach-dashboard' : '/dashboard',
  },
  {
    title: 'Completion List',
    path: '/my-plan/custom-completion/completion-list',
    filterKey: 'completionsList',
  },
  {
    title: 'View',
    path: '#',
    isActive: true,
  },
];

export const customCompletionAddTable = (isGlobalCoach: boolean) => [
  {
    title: 'Home',
    path: isGlobalCoach ? '/global-coach-dashboard' : '/dashboard',
  },
  {
    title: 'Custom Completion Add',
    path: '#',
    isActive: true,
  },
];

export const activityApprovalsTable = (isGlobalCoach: boolean) => [
  {
    title: 'Home',
    path: isGlobalCoach ? '/global-coach-dashboard' : '/dashboard',
  },
  {
    title: 'Activity Approvals',
    path: '#',
    isActive: true,
  },
];

export const activityApprovalsView = (isGlobalCoach: boolean) => [
  {
    title: 'Home',
    path: isGlobalCoach ? '/global-coach-dashboard' : '/dashboard',
  },
  {
    title: 'Review',
    path: '/my-plan/activity-approvals',
    filterKey: 'activityApprovals',
  },
  {
    title: 'View',
    path: '#',
    isActive: true,
  },
];

export const physicianDashboard = [
  {
    title: 'Home',
    path: '/physician-dashboard',
  },
  {
    title: 'Dashboard',
    path: '#',
    isActive: true,
  },
];

export const globalCoachDashboard = [
  {
    title: 'Home',
    path: '/global-coach-dashboard',
  },
  {
    title: 'Dashboard',
    path: '#',
    isActive: true,
  },
];

export const coachDashboard = [
  {
    title: 'Home',
    path: '/coach-dashboard',
  },
  {
    title: 'Dashboard',
    path: '#',
    isActive: true,
  },
];

export const globalDataManagerDashboardReviewTable = [
  {
    title: 'Home',
    path: '/global-data-manager-dashboard',
  },
  {
    title: 'Review',
    path: '#',
    isActive: true,
  },
];

export const globalDataManagerDashboardViewFormAdd = [
  {
    title: 'Home',
    path: '/global-data-manager-dashboard',
    filterKey: 'users',
  },
  {
    title: 'View Submitted Form',
    path: '#',
    isActive: true,
  },
];

export const globalDataManagerDashboardEditFormFormAdd = [
  {
    title: 'Home',
    path: '/global-data-manager-dashboard',
    filterKey: 'users',
  },
  {
    title: 'Edit Form',
    path: '#',
    isActive: true,
  },
];

export const globalDataManagerAssessmentsReviewTable = (
  organizationName: string
) => [
  {
    title: 'Home',
    path: '/global-data-manager-dashboard',
  },
  {
    title: 'Assessments',
    path: '/data-management/global-data-manager-assignments',
    filterKey: 'organizations',
  },
  {
    title: organizationName,
    path: '#',
  },
  {
    title: 'Review',
    path: '#',
    isActive: true,
  },
];

export const globalDataManagerAssessmentsReviewEditFormTable = (
  organizationId: number | null
) => [
  {
    title: 'Home',
    path: '/global-data-manager-dashboard',
  },
  {
    title: 'Assessments',
    path: '/data-management/global-data-manager-assignments',
    filterKey: 'organizations',
  },
  {
    title: 'Review',
    path: `/data-management/global-data-manager-assignments/${organizationId}/users`,
    filterKey: 'orgSpecificUsers',
  },
  {
    title: 'Edit Form',
    path: '#',
    isActive: true,
  },
];

export const globalDataManagerAssessmentsReviewViewFormTable = (
  organizationId: number | null
) => [
  {
    title: 'Home',
    path: '/global-data-manager-dashboard',
  },
  {
    title: 'Assessments',
    path: '/data-management/global-data-manager-assignments',
    filterKey: 'organizations',
  },
  {
    title: 'Review',
    path: `/data-management/global-data-manager-assignments/${organizationId}/users`,
    filterKey: 'orgSpecificUsers',
  },
  {
    title: 'View Submitted Form',
    path: '#',
    isActive: true,
  },
];

export const dataManagerDashboardReviewTable = [
  {
    title: 'Home',
    path: '/data-manager-dashboard',
  },
  {
    title: 'Manage Organization',
    path: '#',
    isActive: true,
  },
];

export const dataManagerForm = [
  {
    title: 'Home',
    path: '/data-manager-dashboard',
  },
  {
    title: 'Form',
    path: '#',
    isActive: true,
  },
];

export const dataManagerSubmittedFormsTable = [
  {
    title: 'Home',
    path: '/data-manager-dashboard',
  },
  {
    title: 'All Submitted Form',
    path: '#',
    isActive: true,
  },
];

export const coachMyProfile = (isGlobalCoach: boolean) => [
  {
    title: 'Home',
    path: isGlobalCoach ? '/global-coach-dashboard' : '/coach-dashboard',
  },
  {
    title: 'Edit Profile',
    path: '#',
    isActive: true,
  },
];

export const coachEditPassword = (isGlobalCoach: boolean) => [
  {
    title: 'Home',
    path: isGlobalCoach ? '/global-coach-dashboard' : '/coach-dashboard',
  },
  {
    title: 'Change Password',
    path: '#',
    isActive: true,
  },
];

export const dataManagerMyProfile = (isGlobalDataManager: boolean) => [
  {
    title: 'Home',
    path: isGlobalDataManager
      ? '/global-data-manager-dashboard'
      : '/data-manager-dashboard',
  },
  {
    title: 'Edit Profile',
    path: '#',
    isActive: true,
  },
];

export const dataManagerEditPassword = (isGlobalDataManager: boolean) => [
  {
    title: 'Home',
    path: isGlobalDataManager
      ? '/global-data-manager-dashboard'
      : '/data-manager-dashboard',
  },
  {
    title: 'Change Password',
    path: '#',
    isActive: true,
  },
];

export const globalDataManagerOrganizationsTable = [
  {
    title: 'Home',
    path: '/global-data-manager-dashboard',
  },
  {
    title: 'All Organizations',
    path: '#',
    isActive: true,
  },
];

export const dataManagerOrganizationsTable = [
  {
    title: 'Home',
    path: '/data-manager-dashboard',
  },
  {
    title: 'All Organizations',
    path: '#',
    isActive: true,
  },
];

export const dataManagerAssessmentsReviewTable = (data: any) => [
  {
    title: 'Home',
    path: '/data-manager-dashboard',
  },
  {
    title: 'Assessments',
    path: '/data-management/data-manager-assignments',
    filterKey: 'organizations',
  },
  {
    title: data?.organizationName,
    path: '#',
  },
  {
    title: 'All Users',
    path: '#',
    isActive: true,
  },
];

export const biometricsAllPatientsTable = [
  {
    title: 'Home',
    path: '/physician-dashboard',
  },
  {
    title: 'All Patients',
    path: '#',
    isActive: true,
  },
];

export const viewUserBiometricTable = (userName: string) => [
  {
    title: 'Home',
    path: '/physician-dashboard',
  },
  {
    title: 'Biometrics',
    path: '/biometrics/all-patients',
    filterKey: 'biometrics',
  },
  {
    title: userName,
    path: '#',
  },
  {
    title: 'Biometrics Details',
    path: '#',
    isActive: true,
  },
];

export const biometricAllPatientsForm = [
  {
    title: 'Home',
    path: '/physician-dashboard',
  },
  {
    title: `Add Patient's Biometrics`,
    path: '#',
    isActive: true,
  },
];

export const dentalVisitsAllPatientsTable = [
  {
    title: 'Home',
    path: '/physician-dashboard',
  },
  {
    title: 'All Patients',
    path: '#',
    isActive: true,
  },
];

export const dentalVisitAllPatientsForm = [
  {
    title: 'Home',
    path: '/physician-dashboard',
  },
  {
    title: 'Add Dental Visit',
    path: '#',
    isActive: true,
  },
];

export const optometryVisitsAllPatientsTable = [
  {
    title: 'Home',
    path: '/physician-dashboard',
  },
  {
    title: 'All Patients',
    path: '#',
    isActive: true,
  },
];

export const optometryVisitAllPatientsForm = [
  {
    title: 'Home',
    path: '/physician-dashboard',
  },
  {
    title: 'Optometrist Visit',
    path: '#',
    isActive: true,
  },
];

export const diseasesAllPatientsTable = [
  {
    title: 'Home',
    path: '/physician-dashboard',
  },
  {
    title: 'All Patients',
    path: '#',
    isActive: true,
  },
];

export const diseasesAllPatientsForm = [
  {
    title: 'Home',
    path: '/physician-dashboard',
  },
  {
    title: `Add Patient's Diseases`,
    path: '#',
    isActive: true,
  },
];

export const managerProfileEditProfile = [
  {
    title: 'Home',
    path: '/physician-dashboard',
  },
  {
    title: 'Edit Profile',
    path: '#',
    isActive: true,
  },
];

export const managerProfileEditPassword = [
  {
    title: 'Home',
    path: '/physician-dashboard',
  },
  {
    title: 'Change Password',
    path: '#',
    isActive: true,
  },
];
