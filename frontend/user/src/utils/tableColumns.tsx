// Utils
import { numberFormatter } from '@common/helpers/setCurrency';

interface Column {
  title: string;
  style: { width: string } | any;
  type?: 'checkbox';
  attributes?: { align: string } | any;
  event_type?: number[];
  key?: string;
  render?: (value: any, row: any) => React.ReactNode;
}

export const errorReportingColumns: Column[] = [
  {
    title: 'Error Code',
    style: { width: '20%' },
  },
  {
    title: 'Field',
    style: { width: '20%' },
  },
  {
    title: 'Description',
    style: { width: '60%' },
    attributes: {
      align: 'center',
    },
  },
];

//Dashboard start
export const dashboardColumns: Column[] = [
  {
    title: 'Task/Activity',
    style: { width: '40%' },
  },
  {
    title: 'Completed',
    style: { width: '15%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: '% Completed',
    style: { width: '15%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Not Completed',
    style: { width: '15%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: '% Not Completed',
    style: { width: '15%' },
    attributes: {
      align: 'center',
    },
  },
];

export const dashboardPointSummaryColumns: Column[] = [
  {
    title: 'Points',
    style: { width: '40%' },
  },
  {
    title: 'Completed',
    style: { width: '15%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: '% Completed',
    style: { width: '15%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Not Completed',
    style: { width: '15%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: '% Not Completed',
    style: { width: '15%' },
    attributes: {
      align: 'center',
    },
  },
];
export const dashboardActivityDeadlineColumns: Column[] = [
  {
    title: 'Task/Activity',
    style: { width: '50%' },
  },
  {
    title: 'Start Date',
    style: { width: '25%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Completion Deadline',
    style: { width: '25%' },
    attributes: {
      align: 'center',
    },
  },
];
//Dashboard end

// organization start
export const departmentColumns: Column[] = [
  {
    title: 'ID',
    style: { width: '15%' },
  },
  {
    title: 'Department_Name',
    style: { width: '50%' },
  },
  {
    title: 'Department_ID',
    style: { width: '25%' },
  },
  {
    title: 'Actions',
    style: { width: '10%' },
  },
];

export const locationColumns: Column[] = [
  {
    title: 'ID',
    style: { width: '15%' },
  },
  {
    title: 'Location Name',
    style: { width: '50%' },
  },
  {
    title: 'Location ID',
    style: { width: '25%' },
  },
  {
    title: 'Actions',
    style: { width: '10%' },
  },
];

export const locationUsersColumns: Column[] = [
  {
    title: 'Name',
    style: { width: '20%' },
  },
  {
    title: 'User ID',
    style: { width: '20%' },
  },
  {
    title: 'Role',
    style: { width: '20%' },
  },
  {
    title: 'Username',
    style: { width: '20%' },
  },
  {
    title: 'Active',
    style: { width: '10%' },
  },
  {
    title: 'Actions',
    style: { width: '10%' },
  },
];
// organization end

// user start

export const usersColumns: Column[] = [
  {
    title: 'All Users',
    style: { width: '90%' },
  },
  {
    title: 'Action',
    style: { width: '5%' },
  },
  {
    title: '',
    style: { width: '5%' },
  },
];

export const customFieldCol: Column[] = [
  {
    title: 'Title',
    style: { width: '60%' },
  },
  {
    title: 'Status',
    style: { width: '20%' },
  },
  {
    title: 'Actions',
    style: { width: '20%' },
  },
];

export const importUserTableCol: Column[] = [
  {
    title: '#',
    style: { width: '5%' },
  },
  {
    title: 'Request Date',
    style: { width: '20%' },
  },
  {
    title: 'Uploaded Type',
    style: { width: '20%' },
  },
  {
    title: 'Uploaded File',
    style: { width: '5%' },
  },
  {
    title: 'Created',
    style: { width: '5%' },
  },
  {
    title: 'Terminated',
    style: { width: '5%' },
  },
  {
    title: 'Updated',
    style: { width: '5%' },
  },
  {
    title: 'Partial',
    style: { width: '5%' },
  },
  {
    title: 'Rejected',
    style: { width: '5%' },
  },
  {
    title: 'Skip',
    style: { width: '5%' },
  },
  {
    title: 'Status',
    style: { width: '10%' },
  },
  {
    title: 'Actions',
    style: { width: '10%' },
  },
];

export const assignChampionCol: Column[] = [
  {
    title: 'Assign Champion Assignment Name',
    style: { width: '40%' },
  },
  {
    title: 'Organization',
    style: { width: '10%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Location',
    style: { width: '10%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Department',
    style: { width: '10%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'City',
    style: { width: '10%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'State',
    style: { width: '10%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Actions',
    style: { width: '10%' },
    attributes: {
      align: 'center',
    },
  },
];
// user ends

// event start
export const eventColumns: Column[] = [
  {
    title: 'Sort Order',
    style: { width: '5%' },
  },
  {
    title: 'Event/Category Name',
    style: { width: '25%' },
  },
  {
    title: 'Unregistered',
    style: { width: '10%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Events',
    style: { width: '15%' },
  },
  {
    title: 'Time Slots',
    style: { width: '10%' },
  },
  {
    title: 'Status',
    style: { width: '10%' },
  },
  {
    title: 'Chat',
    style: { width: '5%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Actions',
    style: { width: '10%' },
  },
];
export const reOrderEventColumns: Column[] = [
  {
    title: '',
    style: { width: '5%' },
  },
  {
    title: 'Sort Order',
    style: { width: '5%' },
  },
  {
    title: 'Event/Category Name',
    style: { width: '25%' },
  },
  {
    title: 'Unregistered',
    style: { width: '10%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Events',
    style: { width: '15%' },
  },
  {
    title: 'Time Slots',
    style: { width: '10%' },
  },
  // {
  //   title: 'Status',
  //   style: { width: '10%' },
  // },
  // {
  //   title: 'Chat',
  //   style: { width: '5%' },
  //   attributes: {
  //     align: 'center',
  //   },
  // },
  // {
  //   title: 'Actions',
  //   style: { width: '10%' },
  // },
];

export const MoreEventColumns: Column[] = [
  // {
  //   title: '',
  //   style: { width: '5%' },
  // },
  {
    title: 'Sort Order',
    style: { width: '5%' },
  },
  {
    title: 'Event/Category Name',
    style: { width: '30%' },
  },
  {
    title: 'Unregistered',
    style: { width: '15%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Time Slots',
    style: { width: '15%' },
  },
  {
    title: 'Status',
    style: { width: '10%' },
  },
  {
    title: 'Chat',
    style: { width: '10%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Actions',
    style: { width: '10%' },
  },
];

export const timeSlotColumns: Column[] = [
  {
    title: 'Date',
    style: { width: '30%' },
  },
  {
    title: 'Time',
    style: { width: '30%' },
  },
  {
    title: 'Attendees Slot List',
    style: { width: '20%' },
  },
  {
    title: 'Actions',
    style: { width: '20%' },
  },
];

export const slotListingColumns: Column[] = [
  {
    title: '',
    type: 'checkbox',
    style: { width: '10%' },
  },
  {
    title: 'Slot Timing',
    style: { width: '50%' },
  },
  {
    title: 'Total Registration',
    style: { width: '20%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Status',
    style: { width: '10%' },
  },
  {
    title: 'Actions',
    style: { width: '10%' },
  },
];

export const attendeeListColumns: Column[] = [
  {
    title: 'Attendee',
    style: { width: '40%' },
  },
  {
    title: 'Status',
    style: { width: '30%' },
  },
  {
    title: 'Check-in Attendee',
    style: { width: '30%' },
  },
];

export const removeUsersColumns: Column[] = [
  {
    title: 'Full Name',
    style: { width: '30%' },
  },
  {
    title: 'Email',
    style: { width: '30%' },
  },
  {
    title: 'Slot Time',
    style: { width: '15%' },
  },
  {
    title: 'Users Unregistered',
    style: { width: '15%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Action',
    style: { width: '10%' },
  },
];
// event End

// covid start
export const covidQuestionsColumns: Column[] = [
  {
    title: 'Title',
    style: { width: '50%' },
  },
  {
    title: 'Status',
    style: { width: '25%' },
  },
  {
    title: 'Actions',
    style: { width: '25%' },
  },
];

export const covidAnswersColumns: Column[] = [
  {
    title: 'Title',
    style: { width: '20%' },
  },
  {
    title: 'Question',
    style: { width: '50%' },
  },
  {
    title: 'Status',
    style: { width: '15%' },
  },
  {
    title: 'Actions',
    style: { width: '15%' },
  },
];

export const covidSurveyUsersColumns: Column[] = [
  {
    title: 'ID',
    style: { width: '10%' },
  },
  {
    title: 'User Name',
    style: { width: '20%' },
  },
  {
    title: 'Date & Time',
    style: { width: '20%' },
  },
  {
    title: 'Vaccinated',
    style: { width: '20%' },
  },
  {
    title: 'Certificate',
    style: { width: '15%' },
    // attributes: {
    //   align: 'center',
    // },
  },
  {
    title: 'Actions',
    style: { width: '15%' },
  },
];

export const covidOrgVaccinationTypeColumns: Column[] = [
  {
    title: 'Vaccination Type Title',
    style: { width: '50%' },
  },
  {
    title: 'Status',
    style: { width: '30%' },
  },
  {
    title: 'Actions',
    style: { width: '20%' },
  },
];

export const covidGlobalVaccinationTypeColumns: Column[] = [
  {
    title: 'Vaccination Type Title',
    style: { width: '70%' },
  },
  {
    title: 'Status',
    style: { width: '30%' },
  },
];

export const covidPassportColumns: Column[] = [
  {
    title: 'ID',
    style: { width: '10%' },
  },
  {
    title: 'Title',
    style: { width: '20%' },
  },
  {
    title: 'Name',
    style: { width: '20%' },
  },
  {
    title: 'User Code',
    style: { width: '10%' },
  },
  {
    title: 'Submitted Date',
    style: { width: '10%' },
  },
  {
    title: 'Status',
    style: { width: '10%' },
  },
  {
    title: 'Attachments',
    style: { width: '10%' },
  },
  {
    title: 'Actions',
    style: { width: '10%' },
  },
];
// covid end

// chat start
export const chatColumns: Column[] = [
  {
    title: 'Chat With',
    style: { width: '40%' },
  },
  {
    title: 'Unread Messages',
    style: { width: '30%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Action',
    style: { width: '30%' },
  },
];

export const chatBannedWordsColumns: Column[] = [
  {
    title: 'Words/Phrases',
    style: { width: '60%' },
  },
  {
    title: 'Status',
    style: { width: '20%' },
  },
  {
    title: 'Actions',
    style: { width: '20%' },
  },
];

export const chatSettingsColumns: Column[] = [
  {
    title: 'User',
    style: { width: '25%' },
  },
  {
    title: 'All Department',
    key: 'chat_with_dept',
    style: { width: '15%' },
    type: 'checkbox',
  },
  {
    title: 'All Location',
    key: 'chat_with_loc',
    style: { width: '15%' },
    type: 'checkbox',
  },
  {
    title: 'All Teams',
    key: 'chat_with_team',
    style: { width: '15%' },
    type: 'checkbox',
  },
  {
    title: 'Only User Team',
    key: 'chat_own_team',
    style: { width: '15%' },
    type: 'checkbox',
  },
  {
    title: 'All User',
    key: 'chat_with_users',
    style: { width: '15%' },
    type: 'checkbox',
  },
];
// chat end

// incentive start
export const customPointColumns: Column[] = [
  {
    title: 'ID',
    style: { width: '10%' },
  },
  {
    title: 'Username',
    style: { width: '15%' },
  },
  {
    title: 'Name',
    style: { width: '15%' },
  },
  {
    title: 'Reward Name',
    style: { width: '15%' },
  },
  {
    title: 'Activity Name',
    style: { width: '15%' },
  },
  {
    title: 'Point',
    style: { width: '10%' },
  },
  {
    title: 'Date',
    style: { width: '10%' },
  },
  {
    title: 'Action',
    style: { width: '10%' },
  },
];

export const importedPointColumns: Column[] = [
  {
    title: 'ID',
    style: { width: '10%' },
  },
  {
    title: 'Request Date',
    style: { width: '15%' },
  },
  {
    title: 'Uploaded File',
    style: { width: '10%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Success File',
    style: { width: '10%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Rejected File',
    style: { width: '10%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Status',
    style: { width: '20%' },
  },
  {
    title: 'Actions',
    style: { width: '25%' },
  },
];

export const customPointSyncColumns: Column[] = [
  {
    title: 'Users',
    style: { width: '30%' },
  },
  {
    title: 'From Campaign',
    style: { width: '25%' },
  },
  {
    title: 'To Campaign',
    style: { width: '25%' },
  },
  {
    title: 'Date',
    style: { width: '10%' },
  },
  {
    title: 'Points',
    style: { width: '10%' },
  },
];
// incentive end

export const activityApprovalColumns: Column[] = [
  {
    title: 'User Code',
    style: { width: '5%' },
  },
  {
    title: 'Username',
    style: { width: '15%' },
  },
  {
    title: 'Name',
    style: { width: '15%' },
  },
  {
    title: 'Plan Name',
    style: { width: '15%' },
  },
  {
    title: 'Block Name',
    style: { width: '15%' },
  },
  {
    title: 'Activity Name',
    style: { width: '15%' },
  },
  {
    title: 'Upload Date',
    style: { width: '10%' },
  },
  {
    title: 'Status',
    style: { width: '5%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Actions',
    style: { width: '5%' },
  },
];

export const manualActivitiesColumns: Column[] = [
  {
    title: 'Title',
    style: { width: '30%' },
  },
  {
    title: 'Link Description',
    style: { width: '50%' },
  },
  {
    title: 'Upto Date	',
    style: { width: '10%' },
  },
  {
    title: 'Actions',
    style: { width: '10%' },
  },
];

export const mailRequestColums: Column[] = [
  {
    title: 'Request Id',
    style: { width: '5%' },
  },
  {
    title: 'Request Date',
    style: { width: '5%' },
  },
  {
    title: 'Departments',
    style: { width: '20%' },
  },
  {
    title: 'Locations',
    style: { width: '20%' },
  },
  {
    title: 'States',
    style: { width: '20%' },
  },
  {
    title: 'Cities',
    style: { width: '20%' },
  },
  {
    title: 'Status',
    style: { width: '5%' },
  },
  {
    title: 'Actions',
    style: { width: '5%' },
  },
];

// eha start
export const ehaSurveyTabColumns: Column[] = [
  {
    title: 'Sort Order',
    style: { width: '5%' },
  },
  {
    title: 'Title',
    style: { width: '55%' },
  },

  {
    title: 'Status',
    style: { width: '20%' },
  },
  {
    title: 'Actions',
    style: { width: '20%' },
  },
];

export const ehaSurveyQuestionsColumns: Column[] = [
  {
    title: 'Sort Order',
    style: { width: '10%' },
  },
  {
    title: 'Question Title',
    style: { width: '40%' },
  },
  {
    title: 'Type',
    style: { width: '30%' },
  },
  {
    title: 'Status',
    style: { width: '10%' },
  },
  {
    title: 'Actions',
    style: { width: '10%' },
  },
];

export const ehaSurveyOptionsColumns: Column[] = [
  {
    title: 'Sort Order',
    style: { width: '10%' },
  },
  {
    title: 'Option Title',
    style: { width: '30%' },
  },
  {
    title: 'Option Level',
    style: { width: '20%' },
  },
  {
    title: 'Status',
    style: { width: '20%' },
  },
  {
    title: 'Actions',
    style: { width: '20%' },
  },
];

export const ehaSurveyResultsColumns: Column[] = [
  {
    title: 'No',
    style: { width: '15%' },
  },
  {
    title: 'Title',
    style: { width: '45%' },
  },
  {
    title: 'Status',
    style: { width: '20%' },
  },
  {
    title: 'Actions',
    style: { width: '20%' },
  },
];

export const ehaSurveyResultsOrderColumns: Column[] = [
  {
    title: 'Arrange',
    style: { width: '20%' },
  },
  {
    title: 'Sort Order',
    style: { width: '30%' },
  },
  {
    title: 'Title',
    style: { width: '50%' },
  },
];

export const ehaResetColumns: Column[] = [
  {
    title: 'ID',
    style: { width: '10%' },
  },
  {
    title: 'Full Name',
    style: { width: '15%' },
  },
  {
    title: 'Company',
    style: { width: '15%' },
  },
  {
    title: 'Department',
    style: { width: '20%' },
  },
  {
    title: 'Location',
    style: { width: '40%' },
  },
];
// eha end

// forms start
export const activitiesColumns: Column[] = [
  {
    title: 'ID',
    style: { width: '10%' },
  },
  {
    title: 'Activity',
    style: { width: '40%' },
  },
  {
    title: 'Activity Type',
    style: { width: '30%' },
  },
  {
    title: 'Activity Display',
    style: { width: '10%' },
  },
  {
    title: 'Actions',
    style: { width: '10%' },
    attributes: {
      align: 'center',
    },
  },
];

export const activityFormColumns: Column[] = [
  {
    title: 'ID',
    style: { width: '10%' },
  },
  {
    title: 'Title',
    style: { width: '30%' },
  },
  {
    title: 'Approval',
    style: { width: '20%' },
  },
  {
    title: 'Activity Date',
    style: { width: '10%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Attachments',
    style: { width: '10%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Status',
    style: { width: '10%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Actions',
    style: { width: '10%' },
  },
];

export const activityTrackerReviewColumns: Column[] = [
  {
    title: '',
    type: 'checkbox',
    style: { width: '5%' },
  },
  {
    title: 'ID',
    style: { width: '5%' },
  },
  {
    title: 'Title',
    style: { width: '15%' },
  },
  {
    title: 'Name',
    style: { width: '10%' },
  },
  {
    title: 'Activities',
    style: { width: '10%' },
  },
  {
    title: 'Activity Completion Date',
    style: { width: '10%' },
  },
  {
    title: 'Submitted Date',
    style: { width: '10%' },
  },
  {
    title: 'Approval',
    style: { width: '10%' },
  },
  {
    title: 'Attachment',
    style: { width: '5%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Comment',
    style: { width: '5%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Status',
    style: { width: '5%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Actions',
    style: { width: '10%' },
  },
];

export const reimbursementReviewColumns: Column[] = [
  {
    title: '',
    type: 'checkbox',
    style: { width: '4%' },
  },
  {
    title: 'ID',
    style: { width: '5%' },
  },
  {
    title: 'Title',
    style: { width: '15%' },
  },
  {
    title: 'Name',
    style: { width: '10%' },
  },
  {
    title: 'Activities',
    style: { width: '15%' },
  },
  {
    title: 'Activity Completion Date',
    style: { width: '10%' },
  },
  {
    title: 'Submitted Date',
    style: { width: '10%' },
  },
  {
    title: 'Attachment',
    style: { width: '5%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Amount',
    style: { width: '5%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Approval',
    style: { width: '6%' },
  },
  {
    title: 'Comment',
    style: { width: '5%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Status',
    style: { width: '5%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Actions',
    style: { width: '5%' },
  },
];
// forms start

// program start
export const additionalQuestionnaireColumns: Column[] = [
  {
    title: 'Name',
    style: { width: '20%' },
  },
  {
    title: 'User ID',
    style: { width: '20%' },
  },
  {
    title: 'Role',
    style: { width: '20%' },
  },
  {
    title: 'Username',
    style: { width: '20%' },
  },
  {
    title: 'Active',
    style: { width: '10%' },
  },
  {
    title: 'Action',
    style: { width: '10%' },
  },
];

export const zipRequestColumns: Column[] = [
  {
    title: 'Requested Date',
    style: { width: '25%' },
  },
  {
    title: 'Form Type',
    style: { width: '25%' },
  },
  {
    title: 'Email',
    style: { width: '30%' },
  },
  {
    title: 'Status',
    style: { width: '10%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Action',
    style: { width: '10%' },
    attributes: {
      align: 'center',
    },
  },
];

export const formSendColumns: Column[] = [
  {
    title: '',
    type: 'checkbox',
    style: { width: '5%' },
  },
  {
    title: 'Name',
    style: { width: '15%' },
  },
  {
    title: 'On Health Plan',
    style: { width: '10%' },
  },
  {
    title: 'Department',
    style: { width: '20%' },
  },
  {
    title: 'Location',
    style: { width: '25%' },
  },
  {
    title: 'Email',
    style: { width: '25%' },
  },
];

export const formSendRequestColumns: Column[] = [
  {
    title: 'Sr.No',
    style: { width: '10%' },
  },
  {
    title: 'Request Date',
    style: { width: '30%' },
  },
  {
    title: 'Status',
    style: { width: '30%' },
  },
  {
    title: 'Action',
    style: { width: '30%' },
  },
];

export const formSendRequestDetailsColumns: Column[] = [
  {
    title: 'Sr.No',
    style: { width: '10%' },
  },
  {
    title: 'Name',
    style: { width: '30%' },
  },
  {
    title: 'Email',
    style: { width: '30%' },
  },
  {
    title: 'Status',
    style: { width: '30%' },
  },
];
// program end

// challenge start
export const activateTeamsColumn: Column[] = [
  {
    title: 'Team Id',
    style: { width: '20%' },
  },
  {
    title: 'Team Name',
    style: { width: '30%' },
  },
  {
    title: 'Added Date',
    style: { width: '25%' },
  },
  {
    title: 'Actions',
    style: { width: '25%' },
  },
];

export const manageTeamsColumns: Column[] = [
  {
    title: '',
    style: { width: '5%' },
  },
  {
    title: 'Team Name',
    style: { width: '30%' },
  },
  {
    title: 'Team Size',
    style: { width: '10%' },
  },
  {
    title: 'Team Members',
    style: { width: '10%' },
  },
  {
    title: 'Cancel Registration',
    style: { width: '10%' },
  },
  {
    title: 'Status',
    style: { width: '10%' },
  },
  {
    title: 'Actions',
    style: { width: '20%' },
  },
];

export const manageMembersColumns: Column[] = [
  {
    title: 'Name',
    style: { width: '30%' },
  },
  {
    title: 'User Status',
    style: { width: '30%' },
  },
  {
    title: 'Status',
    style: { width: '10%' },
  },
  {
    title: 'Actions',
    style: { width: '10%' },
  },
  {
    title: 'Captain',
    style: { width: '20%' },
  },
];

export const manageMembersReorderingColumns: Column[] = [
  {
    title: '',
    style: { width: '10%' },
  },
  {
    title: 'Name',
    style: { width: '45%' },
  },
  {
    title: 'User Status',
    style: { width: '45%' },
  },
];

export const manageMembers1Columns: Column[] = [
  {
    title: 'Name',
    style: { width: '20%' },
  },
  {
    title: 'User Status',
    style: { width: '20%' },
  },
  {
    title: 'Status',
    style: { width: '20%' },
  },
  {
    title: 'Actions',
    style: { width: '20%' },
  },
  {
    title: 'Captain',
    style: { width: '20%' },
  },
];

export const activateGroupsColumns: Column[] = [
  {
    title: 'Group Name',
    style: { width: '50%' },
  },
  {
    title: 'Added Date',
    style: { width: '25%' },
  },
  {
    title: 'Actions',
    style: { width: '25%' },
  },
];

export const manageGroupsColumns: Column[] = [
  {
    title: 'Group Name',
    style: { width: '40%' },
  },
  {
    title: 'Group Teams',
    style: { width: '20%' },
  },
  {
    title: 'Status',
    style: { width: '20%' },
  },
  {
    title: 'Actions',
    style: { width: '20%' },
  },
];

export const scheduledChallengesColumns: Column[] = [
  {
    title: 'Challenge Name',
    style: { width: '80%' },
  },
  {
    title: 'Actions',
    style: { width: '15%' },
  },
  { title: '', style: { width: '5%' } },
];

export const activityCreditColumns: Column[] = [
  {
    title: 'Username',
    style: { width: '15%' },
  },
  {
    title: 'Name',
    style: { width: '15%' },
  },
  {
    title: 'Activity Name',
    style: { width: '25%' },
  },
  {
    title: 'Miles',
    style: { width: '15%' },
  },
  {
    title: 'Date',
    style: { width: '15%' },
  },
  {
    title: 'Action',
    style: { width: '15%' },
  },
];

export const inviteUsersColumns: Column[] = [
  {
    title: 'Name',
    style: { width: '70%' },
  },
  {
    title: 'Action',
    style: { width: '30%' },
  },
];

export const manageActivitiesColumns: Column[] = [
  {
    title: '',
    type: 'checkbox',
    style: { width: '5%' },
  },
  {
    title: 'Activities Name',
    style: { width: '25%' },
  },
  {
    title: 'Value',
    style: { width: '10%' },
  },
  {
    title: 'Max Value',
    style: { width: '10%' },
  },
  {
    title: 'Type',
    style: { width: '10%' },
  },
  {
    title: 'Frequency',
    style: { width: '10%' },
  },
  {
    title: 'Track Auto',
    style: { width: '10%' },
  },
  {
    title: 'Status',
    style: { width: '10%' },
  },
  {
    title: 'Actions',
    style: { width: '10%' },
  },
];

export const manageCardColumns: Column[] = [
  {
    title: 'Card Name',
    style: { width: '50%' },
  },
  {
    title: 'Order Number',
    style: { width: '10%' },
  },
  {
    title: 'Total Squares',
    style: { width: '10%' },
  },
  {
    title: 'Status',
    style: { width: '10%' },
  },
  {
    title: 'Actions',
    style: { width: '20%' },
  },
];

export const manageSquaresColumns: Column[] = [
  {
    title: 'Square Logo',
    style: { width: '10%' },
  },
  {
    title: 'Square Name',
    style: { width: '30%' },
  },
  {
    title: 'Square Order',
    style: { width: '10%' },
  },
  {
    title: 'Card Name',
    style: { width: '30%' },
  },
  {
    title: 'Status',
    style: { width: '10%' },
  },
  {
    title: 'Actions',
    style: { width: '10%' },
  },
];

export const viewSquaresModalColumns: Column[] = [
  {
    title: 'Logo',
    style: { width: '30%' },
  },
  {
    title: 'Name',
    style: { width: '40%' },
  },
  {
    title: 'Action',
    style: { width: '30%' },
  },
];

export const recipeSubmissionColumns: Column[] = [
  {
    title: 'ID',
    style: { width: '10%' },
  },
  {
    title: 'User Name',
    style: { width: '20%' },
  },
  {
    title: 'Recipe Name',
    style: { width: '20%' },
  },
  {
    title: 'Recipe Type',
    style: { width: '20%' },
  },
  {
    title: 'Date',
    style: { width: '20%' },
  },
  {
    title: 'Actions',
    style: { width: '10%' },
  },
];

export const uploadActivitiesCreditColumns: Column[] = [
  {
    title: 'Request Date',
    style: { width: '20%' },
  },
  {
    title: 'Original Records',
    style: { width: '20%' },
  },
  {
    title: 'Created Records',
    style: { width: '20%' },
  },
  {
    title: 'Rejected Records',
    style: { width: '20%' },
  },
  {
    title: 'Status',
    style: { width: '20%' },
  },
];
// Challenge End

// Media start

export const mediaCategoriesColumns: Column[] = [
  {
    title: 'Title',
    style: { width: '25%' },
  },
  {
    title: 'Layout Type',
    style: { width: '15%' },
  },
  {
    title: 'Categories Hierarchy',
    style: { width: '40%' },
  },
  {
    title: 'Status',
    style: { width: '10%' },
  },
  {
    title: 'Actions',
    style: { width: '10%' },
  },
];

export const mediaContentColumns: Column[] = [
  {
    title: 'Title',
    style: { width: '25%' },
  },
  {
    title: 'Display Type',
    style: { width: '15%' },
  },
  {
    title: 'Categories Hierarchy',
    style: { width: '40%' },
  },
  {
    title: 'Status',
    style: { width: '10%' },
  },
  {
    title: 'Actions',
    style: { width: '10%' },
  },
];

// Media End

// menu settings Columms
export const menuSettingsColumns: Column[] = [
  {
    title: 'Menu Name',
    style: { width: '20%' },
  },
  {
    title: 'Order',
    style: { width: '30%' },
  },
  {
    title: 'Custom Name Field',
    style: { width: '45%' },
  },
  {
    title: 'Hide / Show',
    style: { width: '10%' },
  },
  // {
  //   title: '',
  //   style: { width: '5%' },
  // },
];
// menu settings Columns end

// report start
interface ReportColumn {
  title: string;
  key?: string;
  style: { width: string } | any;
  type?: 'checkbox';
  attributes?: { align: string } | any;
  render?: (value: any, extraParam?: any) => void;
}

export const covidReportColumns: ReportColumn[] = [
  {
    key: 'fullName',
    title: 'Full Name',
    style: { width: '20%' },
  },
  {
    key: 'code',
    title: 'User Code',
    style: { width: '20%' },
  },
  {
    key: 'result',
    title: 'Result',
    style: { width: '20%' },
  },
  {
    key: 'date',
    title: 'Date',
    style: { width: '20%' },
  },
  {
    key: 'time',
    title: 'Time',
    style: { width: '20%' },
  },
];

export const emotionalwellbeingReportColumns: ReportColumn[] = [
  {
    key: 'name',
    title: 'Full Name',
    style: { width: '20%' },
  },
  {
    key: 'code',
    title: 'User Code',
    style: { width: '20%' },
  },
  {
    key: 'title',
    title: 'Title',
    style: { width: '20%' },
  },
  {
    key: 'date',
    title: 'Date',
    style: { width: '20%' },
  },
  {
    key: 'time',
    title: 'Time',
    style: { width: '20%' },
  },
];

export const surveyReportColumns: ReportColumn[] = [
  {
    key: 'fullName',
    title: 'Full Name',
    style: { width: '25%' },
  },
  {
    key: 'code',
    title: 'User Code',
    style: { width: '25%' },
  },
  {
    key: 'date',
    title: 'Date',
    style: { width: '25%' },
  },
  {
    key: 'time',
    title: 'Time',
    style: { width: '25%' },
  },
];

export const quicklinkReportColumns: ReportColumn[] = [
  {
    key: 'code',
    title: 'User Code',
    style: { minWidth: 200 },
  },
  {
    key: 'employeeid',
    title: 'Employee ID',
    style: { minWidth: 200 },
  },
  {
    key: 'first_name',
    title: 'First Name',
    style: { minWidth: 200 },
  },
  {
    key: 'last_name',
    title: 'Last Name',
    style: { minWidth: 200 },
  },
  {
    key: 'email',
    title: 'Email',
    style: { minWidth: 300 },
  },
  {
    key: 'title',
    title: 'Title',
    style: { minWidth: 300 },
  },
  {
    key: 'is_video',
    title: 'Is Video',
    style: { minWidth: 100 },
  },
  {
    key: 'created_date',
    title: 'Date',
    style: { minWidth: 150 },
  },
];

export const quizReportColumns: Column[] = [
  {
    key: 'name',
    title: 'Full Name',
    style: { width: '20%' },
  },
  {
    key: 'department',
    title: 'Deapartment',
    style: { width: '20%' },
  },
  {
    key: 'score',
    title: 'Score',
    style: { width: '20%' },
    render: (value: number) => value || 0,
  },
  {
    key: 'date',
    title: 'Date',
    style: { width: '20%' },
  },
  {
    key: 'met_req',
    title: 'Met Requirements',
    style: { width: '20%' },
  },
];

export const fitnessVideoReportColumns: ReportColumn[] = [
  {
    key: 'code',
    title: 'Usercode',
    style: { minWidth: 200 },
  },
  {
    key: 'employeeid',
    title: 'Employee ID',
    style: { minWidth: 200 },
  },
  {
    key: 'first_name',
    title: 'First Name',
    style: { minWidth: 200 },
  },
  {
    key: 'last_name',
    title: 'Last Name',
    style: { minWidth: 200 },
  },
  {
    key: 'email',
    title: 'Email',
    style: { minWidth: 300 },
  },
  {
    key: 'title',
    title: 'Title',
    style: { minWidth: 300 },
  },
  {
    key: 'created',
    title: 'Date',
    style: { minWidth: 150 },
  },
];

export const automaticReportColumns: Column[] = [
  {
    title: 'Sr. No',
    style: { width: '5%' },
  },
  {
    title: 'Report',
    style: { width: '20%' },
  },
  {
    title: 'Report Type',
    style: { width: '30%' },
  },
  {
    title: 'Frequency',
    style: { width: '25%' },
  },
  {
    title: 'Status',
    style: { width: '10%' },
  },
  {
    title: 'Actions',
    style: { width: '10%' },
  },
];
// report end

// quick link start
export const quickLinkColumns: Column[] = [
  {
    title: 'Sort Order',
    style: { width: '20%' },
  },
  {
    title: 'Title',
    style: { width: '40%' },
  },
  {
    title: 'Is Video?',
    style: { width: '20%' },
  },
  {
    title: 'Actions',
    style: { width: '20%' },
  },
];

export const quickLinkReorderColumns: Column[] = [
  {
    title: '',
    style: { width: '10%' },
  },
  {
    title: 'Sort Order',
    style: { width: '30%' },
  },
  {
    title: 'Title',
    style: { width: '40%' },
  },
  {
    title: 'Is Video?',
    style: { width: '20%' },
  },
];

export const globalQuickLinkColumns: Column[] = [
  {
    title: 'Sr. No',
    style: { width: '20%' },
  },
  {
    title: 'Title',
    style: { width: '60%' },
  },
  {
    title: 'Is Video?',
    style: { width: '20%' },
  },
];
// quick link ends

// fitness video start
export const fitnessVideoColumns: Column[] = [
  {
    title: 'Title',
    style: { width: '40%' },
  },
  {
    title: 'Provider Name',
    style: { width: '30%' },
  },
  {
    title: 'Status',
    style: { width: '15%' },
  },
  {
    title: 'Actions',
    style: { width: '15%' },
  },
];

export const fitnessVideoModuleColumns: Column[] = [
  {
    title: 'Title',
    style: { width: '40%' },
  },
  {
    title: 'Code',
    style: { width: '30%' },
  },
  {
    title: 'Status',
    style: { width: '15%' },
  },
  {
    title: 'Actions',
    style: { width: '15%' },
  },
];

export const fitnessInstructorColumns: Column[] = [
  {
    title: 'Title',
    style: { width: '70%' },
  },
  {
    title: 'Status',
    style: { width: '15%' },
  },
  {
    title: 'Actions',
    style: { width: '15%' },
  },
];
// fitness video end

//reimbursement report start
export const reimbursementReportColumns: ReportColumn[] = [
  {
    key: 'full_name',
    title: 'Full Name',
    style: { minWidth: 200 },
  },
  {
    key: 'department',
    title: 'Department',
    style: { minWidth: 200 },
  },
  {
    key: 'reimbursement_type',
    title: 'Reimbursement Type',
    style: { minWidth: 200 },
  },
  {
    key: 'reim_amount',
    title: 'Dollar Amount Submitted For Reimbursement',
    style: { minWidth: 200 },
  },
  {
    key: 'act_reim_amount',
    title: 'Actual Dollar Amount Reimbursed',
    style: { minWidth: 200 },
  },
  {
    key: 'date',
    title: 'Reimbursement Submission Date',
    style: { minWidth: 200 },
  },
  {
    key: 'status',
    title: 'Reimbursement Status',
    style: { minWidth: 200 },
  },
];
//reimbursement report end

// document start
export const documentColumns: Column[] = [
  {
    title: 'Title',
    style: { width: '30%' },
  },
  {
    title: 'Description',
    style: { width: '30%' },
  },
  {
    title: 'Link',
    style: { width: '20%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Access',
    style: { width: '10%' },
  },
  {
    title: 'Actions',
    style: { width: '10%' },
  },
];

export const gobalDocumentColumns: Column[] = [
  {
    title: 'Title',
    style: { width: '30%' },
  },
  {
    title: 'Description',
    style: { width: '40%' },
  },
  {
    title: 'Link',
    style: { width: '20%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Access',
    style: { width: '10%' },
  },
];
export const documentFileColumns: Column[] = [
  {
    title: 'Title',
    style: { width: '30%' },
  },
  {
    title: 'Description',
    style: { width: '40%' },
  },
  {
    title: 'Link',
    style: { width: '20%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Actions',
    style: { width: '10%' },
  },
];

export const documentModalColumns: Column[] = [
  {
    title: 'Title',
    style: { width: '40%' },
  },
  {
    title: 'Link',
    style: { width: '50%' },
  },
  {
    title: 'Action',
    style: { width: '10%' },
  },
];
// document end

// champion role start
export const assignOrganizationColumns: Column[] = [
  {
    title: 'Organization ID',
    style: { width: '20%' },
  },
  {
    title: 'Organization ID',
    style: { width: '20%' },
  },
  {
    title: 'Organization Name',
    style: { width: '40%' },
  },
  {
    title: 'Actions',
    style: { width: '20%' },
  },
];

export const assignLocationsColumns: Column[] = [
  {
    title: 'Organization ID',
    style: { width: '20%' },
  },
  {
    title: 'Location ID',
    style: { width: '20%' },
  },
  {
    title: 'Location Name',
    style: { width: '40%' },
  },
  {
    title: 'Actions',
    style: { width: '20%' },
  },
];

export const assignDepartmentsColumns: Column[] = [
  {
    title: 'Organization ID',
    style: { width: '20%' },
  },
  {
    title: 'Department ID',
    style: { width: '20%' },
  },
  {
    title: 'Department Name',
    style: { width: '40%' },
  },
  {
    title: 'Actions',
    style: { width: '20%' },
  },
];

export const assignStatesColumns: Column[] = [
  {
    title: 'Organization ID',
    style: { width: '20%' },
  },
  {
    title: 'State ID',
    style: { width: '20%' },
  },
  {
    title: 'State Name',
    style: { width: '40%' },
  },
  {
    title: 'Actions',
    style: { width: '20%' },
  },
];

export const assignCityColumns: Column[] = [
  {
    title: 'Organization ID',
    style: { width: '20%' },
  },
  {
    title: 'City ID',
    style: { width: '20%' },
  },
  {
    title: 'City Name',
    style: { width: '40%' },
  },
  {
    title: 'Actions',
    style: { width: '20%' },
  },
];
// champion role end

// Broker Admin
export const regionsColumns: Column[] = [
  {
    title: 'Region Name',
    style: { width: '20%' },
  },
  {
    title: 'Region Name',
    style: { width: '30%' },
  },
  {
    title: 'Number of Clients',
    style: { width: '20%' },
  },
  {
    title: 'Assign Organizations',
    style: { width: '20%' },
  },
  {
    title: 'Actions',
    style: { width: '10%' },
  },
];

export const regionsStatesColumns: Column[] = [
  {
    title: 'Assigned States',
    style: { width: '80%' },
  },
  {
    title: 'Action',
    style: { width: '20%' },
  },
];

export const regionsCitiesColumns: Column[] = [
  {
    title: 'Assigned Cities',
    style: { width: '80%' },
  },
  {
    title: 'Action',
    style: { width: '20%' },
  },
];

export const regionalAdministratorsAndBrokersColumns: Column[] = [
  {
    title: 'Name',
    style: { width: '20%' },
  },
  {
    title: 'User ID',
    style: { width: '15%' },
  },
  {
    title: 'Role',
    style: { width: '15%' },
  },
  {
    title: 'Username',
    style: { width: '20%' },
  },
  {
    title: 'Active',
    style: { width: '10%' },
  },
  {
    title: 'Status',
    style: { width: '10%' },
  },
  {
    title: 'Action',
    style: { width: '10%' },
  },
];

export const clientListColumns: Column[] = [
  {
    title: 'Org Name',
    style: { width: '25%' },
  },
  {
    title: 'State',
    style: { width: '10%' },
  },
  {
    title: 'Region',
    style: { width: '10%' },
  },
  {
    title: 'Regional Administrator',
    style: { width: '15%' },
  },
  {
    title: 'View Organization',
    style: { width: '10%' },
  },
  {
    title: 'View Users',
    style: { width: '10%' },
  },
  {
    title: 'Broker',
    style: { width: '10%' },
  },
  {
    title: 'Action',
    style: { width: '10%' },
  },
];

export const brokerUserColumns: Column[] = [
  {
    title: 'Name',
    style: { width: '30%' },
  },
  {
    title: 'User ID',
    style: { width: '15%' },
  },
  {
    title: 'Role',
    style: { width: '15%' },
  },
  {
    title: 'Username',
    style: { width: '20%' },
  },
  {
    title: 'Status',
    style: { width: '10%' },
  },
  {
    title: 'Action',
    style: { width: '10%' },
  },
];

export const assignBrokersListColumns: Column[] = [
  {
    title: 'Assigned Broker Name',
    style: { width: '40%' },
  },
  {
    title: 'Organization',
    style: { width: '10%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Location',
    style: { width: '10%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Department',
    style: { width: '10%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'City',
    style: { width: '10%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'State',
    style: { width: '10%' },
    attributes: {
      align: 'center',
    },
  },
  {
    title: 'Actions',
    style: { width: '10%' },
    attributes: {
      align: 'center',
    },
  },
];

export const programAdministrationColumns: Column[] = [
  {
    title: 'ID',
    style: { width: '10%' },
  },
  {
    title: 'Organization ID',
    style: { width: '10%' },
  },
  {
    title: 'Organization Name',
    style: { width: '15%' },
  },
  {
    title: 'Organization Type',
    style: { width: '15%' },
  },
  {
    title: 'City',
    style: { width: '10%' },
  },
  {
    title: 'State',
    style: { width: '10%' },
  },
  {
    title: 'County',
    style: { width: '10%' },
  },
];

export const clientManagementDepartmentColumns: Column[] = [
  {
    title: 'ID',
    style: { width: '15%' },
  },
  {
    title: 'Department Name',
    style: { width: '50%' },
  },
  {
    title: 'Department ID',
    style: { width: '25%' },
  },
];

export const clientManagementLocationColumns: Column[] = [
  {
    title: 'ID',
    style: { width: '15%' },
  },
  {
    title: 'Location Name',
    style: { width: '50%' },
  },
  {
    title: 'Location ID',
    style: { width: '25%' },
  },
  {
    title: 'Action',
    style: { width: '10%' },
  },
];

export const clientManagementLocationUserColumns: Column[] = [
  {
    title: 'Name',
    style: { width: '30%' },
  },
  {
    title: 'User ID',
    style: { width: '20%' },
  },
  {
    title: 'Role',
    style: { width: '20%' },
  },
  {
    title: 'Username',
    style: { width: '20%' },
  },
  {
    title: 'Active',
    style: { width: '10%' },
  },
];

export const fileListColumns: Column[] = [
  {
    title: 'Organization Name',
    style: { width: '80%' },
  },
  {
    title: 'Action',
    style: { width: '20%' },
  },
];

export const eventReportColumns: Column[] = [
  {
    key: 'user.username',
    title: 'Username',
    event_type: [0, 2, 3],
    style: { minWidth: 200 },
  },
  {
    key: 'user.full_name',
    title: 'Full Name',
    event_type: [0, 2, 3],
    style: { minWidth: 200 },
  },
  {
    key: 'event.event_name',
    title: 'Event Title',
    event_type: [3],
    style: { minWidth: 200 },
  },
  {
    key: 'user.email',
    title: 'Email',
    event_type: [0],
    style: { minWidth: 200 },
  },
  {
    key: 'ev_extension',
    title: 'Ext.',
    event_type: [0, 3],
    style: { minWidth: 100 },
  },
  {
    key: 'ev_contact',
    title: 'Phone Number',
    event_type: [0, 3],
    style: { minWidth: 150 },
  },
  {
    key: 'event.event_name',
    title: 'Event Title',
    event_type: [0, 2],
    style: { minWidth: 200 },
  },
  {
    key: 'click_date',
    title: 'Click Date',
    event_type: [2],
    style: { minWidth: 200 },
  },
  {
    key: 'click_time',
    title: 'Click Time',
    event_type: [2],
    style: { minWidth: 200 },
  },
  {
    key: 'event.event_timezone',
    title: 'Event Time Zone',
    event_type: [0, 2, 3],
    style: { minWidth: 200 },
  },
  {
    key: 'user.user_timezone',
    title: 'User Time Zone',
    event_type: [0, 2, 3],
    style: { minWidth: 200 },
  },
  {
    key: 'ev_attend_status',
    title: 'Attended',
    event_type: [0],
    style: { minWidth: 100 },
    render: (val: number) => (val === 0 ? 'No' : 'Yes'),
  },
];
export const challengeReportColumns: any = [
  {
    id: 1,
    challengeType: 'H',
    bioChallengeType: [
      {
        id: 11,
        title: 'Bingo_layout',
        column: [
          {
            key: 'department_name',
            title: 'Department',
            style: { minWidth: 250 },
          },
          {
            key: 'employee_id',
            title: 'Employee ID',
            style: { minWidth: 125 },
          },
          {
            key: 'first_name',
            title: 'First Name',
            style: { minWidth: 125 },
          },
          {
            key: 'last_name',
            title: 'Last Name',
            style: { minWidth: 125 },
          },
          {
            key: 'completed_cards',
            title: 'Card Completed',
            style: { minWidth: 125 },
            render: (value: number) => value || 0,
          },
        ],
      },
      {
        id: 12,
        title: 'Healthy_habit_activity_layout',
        column: [
          {
            key: 'department.dept_name',
            title: 'Department',
            style: { minWidth: 250 },
          },
          {
            key: 'employeeid',
            title: 'Employee ID',
            style: { minWidth: 125 },
          },
          {
            key: 'first_name',
            title: 'First Name',
            style: { minWidth: 125 },
          },
          {
            key: 'last_name',
            title: 'Last Name',
            style: { minWidth: 125 },
          },
          {
            key: 'Meet',
            title: 'Requirement Completed',
            style: { minWidth: 125 },
          },
        ],
      },
    ],
    column: [
      {
        key: 'department.dept_name',
        title: 'Department',
        style: { minWidth: 250 },
      },
      {
        key: 'employeeid',
        title: 'Employee ID',
        style: { minWidth: 125 },
      },
      {
        key: 'first_name',
        title: 'First Name',
        style: { minWidth: 125 },
      },
      {
        key: 'last_name',
        title: 'Last Name',
        style: { minWidth: 125 },
      },
      {
        key: 'TotalWeeks',
        title: 'Weekly Tasks',
        style: { minWidth: 125 },
        render: (value: number) => value || 0,
      },
      {
        key: 'Completedweeks',
        title: 'Weekly Tasks Completed',
        style: { minWidth: 125 },
        render: (value: number) => value || 0,
      },
      {
        key: 'Totaldays',
        title: 'Daily  Tasks',
        style: { minWidth: 125 },
        render: (value: number) => value || 0,
      },
      {
        key: 'Completeddays',
        title: 'Daily  Tasks Completed',
        style: { minWidth: 125 },
        render: (value: number) => value || 0,
      },
      {
        key: 'Percentage',
        title: 'Total % Completion',
        style: { minWidth: 125 },
        render: (value: number) => `${value}%`,
      },
    ],
  },
  {
    id: 2,
    challengeType: 'A',
    bioChallengeType: [
      {
        id: 21,
        title: 'Olympics',
        column: [
          {
            key: 'dept_name',
            title: 'Department',
            style: { minWidth: 250 },
          },
          {
            key: 'employee_id',
            title: 'Employee ID',
            style: { minWidth: 125 },
          },
          {
            key: 'first_name',
            title: 'First Name',
            style: { minWidth: 125 },
          },
          {
            key: 'last_name',
            title: 'Last Name',
            style: { minWidth: 125 },
          },
          {
            key: 'group_name',
            title: 'Group Name',
            style: { minWidth: 125 },
          },
          {
            key: 'team_name',
            title: 'Team Name',
            style: { minWidth: 125 },
          },
          {
            key: 'week',
            title: 'Weekly Tasks',
            style: { minWidth: 125 },
            render: (value: number) => value || 0,
          },
          {
            key: 'score',
            title: 'Weekly Tasks Completed',
            style: { minWidth: 125 },
            render: (value: number) => value || 0,
          },
          {
            key: 'percentage',
            title: 'Total % Completion',
            style: { minWidth: 125 },
          },
        ],
      },
      {
        id: 22,
        title: 'Fitness',
        column: [
          {
            key: 'dept_name',
            title: 'Department',
            style: { minWidth: 250 },
          },
          {
            key: 'employee_id',
            title: 'Employee ID',
            style: { minWidth: 125 },
          },
          {
            key: 'first_name',
            title: 'First Name',
            style: { minWidth: 125 },
          },
          {
            key: 'last_name',
            title: 'Last Name',
            style: { minWidth: 125 },
          },
          {
            key: 'group_name',
            title: 'Group Name',
            style: { minWidth: 125 },
          },
          {
            key: 'team_name',
            title: 'Team Name',
            style: { minWidth: 125 },
          },
          {
            key: 'total_activity',
            title: 'Total Activities',
            style: { minWidth: 125 },
            render: (value: number) => value || 0,
          },
          {
            key: 'total',
            title: 'Total Completed Activities',
            style: { minWidth: 125 },
            render: (value: number) => value || 0,
          },
          {
            key: 'completed',
            title: 'Total % Completion',
            style: { minWidth: 125 },
            render: (value: number) => `${value}%`,
          },
        ],
      },
      {
        id: 23,
        title: 'Hydrate',
        column: [
          {
            key: 'department_name',
            title: 'Department',
            style: { minWidth: 250 },
          },
          {
            key: 'employee_id',
            title: 'Employee ID',
            style: { minWidth: 125 },
          },
          {
            key: 'first_name',
            title: 'First Name',
            style: { minWidth: 125 },
          },
          {
            key: 'last_name',
            title: 'Last Name',
            style: { minWidth: 125 },
          },
          {
            key: 'group_name',
            title: 'Group Name',
            style: { minWidth: 125 },
          },
          {
            key: 'team_name',
            title: 'Team Name',
            style: { minWidth: 125 },
          },
          {
            key: 'required_water',
            title: 'Total Oz Required',
            style: { minWidth: 125 },
            render: (val: number) => val || 0,
          },
          {
            id: 8,
            key: 'total_water',
            title: 'Total Oz Completed',
            style: { minWidth: 125 },
            render: (val: number) => val || 0,
          },
          {
            key: 'percent',
            title: 'Total % Completion',
            style: { minWidth: 125 },
            render: (val: number) => `${val}%`,
          },
          {
            key: 'day_log',
            title: 'Days Logged',
            style: { minWidth: 125 },
            render: (val: number) => val || 0,
          },
        ],
      },
      {
        id: 24,
        title: 'Sleep_Tracking',
        column: [
          {
            key: 'department_name',
            title: 'Department',
            style: { minWidth: 250 },
          },
          {
            key: 'employee_id',
            title: 'Employee ID',
            style: { minWidth: 125 },
          },
          {
            key: 'first_name',
            title: 'First Name',
            style: { minWidth: 125 },
          },
          {
            key: 'last_name',
            title: 'Last Name',
            style: { minWidth: 125 },
          },
          {
            key: 'group_name',
            title: 'Group Name',
            style: { minWidth: 125 },
          },
          {
            key: 'team_name',
            title: 'Team Name',
            style: { minWidth: 125 },
          },
          {
            key: 'required_sleep_text',
            title: 'Total Sleep Required',
            style: { minWidth: 125 },
          },
          {
            key: 'total_sleep_text',
            title: 'Total Sleep Completed',
            style: { minWidth: 125 },
          },
          {
            key: 'percent',
            title: 'Total % Completion',
            style: { minWidth: 125 },
            render: (val: number) => `${val}%`,
          },
          {
            key: 'day_log',
            title: 'Days Logged',
            style: { minWidth: 125 },
            render: (val: number) => val || 0,
          },
        ],
      },
      {
        id: 25,
        title: 'Football_step',
        column: [
          {
            key: 'department_name',
            title: 'Department',
            style: { minWidth: 250 },
          },
          {
            key: 'employee_id',
            title: 'Employee ID',
            style: { minWidth: 125 },
          },
          {
            key: 'first_name',
            title: 'First Name',
            style: { minWidth: 125 },
          },
          {
            key: 'last_name',
            title: 'Last Name',
            style: { minWidth: 125 },
          },
          {
            key: 'group.name',
            title: 'Group Name',
            style: { minWidth: 125 },
          },
          {
            key: 'team.tname',
            title: 'Team Name',
            style: { minWidth: 125 },
          },
        ],
      },
      {
        id: 26,
        title: 'Trek_step',
        column: [
          {
            key: 'department.dept_name',
            title: 'Department',
            style: { minWidth: 250 },
          },
          {
            key: 'employeeid',
            title: 'Employee ID',
            style: { minWidth: 125 },
          },
          {
            key: 'first_name',
            title: 'First Name',
            style: { minWidth: 125 },
          },
          {
            key: 'last_name',
            title: 'Last Name',
            style: { minWidth: 125 },
          },
          {
            key: 'group.name',
            title: 'Group Name',
            style: { minWidth: 125 },
          },
          {
            key: 'team.tname',
            title: 'Team Name',
            style: { minWidth: 125 },
          },
          {
            key: 'totalstepscompleted',
            title: 'Total Steps',
            style: { minWidth: 125 },
            render: (value: number) => value || 0,
          },
          {
            key: 'averagesteps',
            title: 'Average Steps',
            style: { minWidth: 125 },
            render: (value: number) => value || 0,
          },
        ],
      },
      {
        id: 27,
        title: 'Move_more',
        column: [
          {
            key: 'department.dept_name',
            title: 'Department',
            style: { minWidth: 250 },
          },
          {
            key: 'employeeid',
            title: 'Employee ID',
            style: { minWidth: 125 },
          },
          {
            key: 'first_name',
            title: 'First Name',
            style: { minWidth: 125 },
          },
          {
            key: 'last_name',
            title: 'Last Name',
            style: { minWidth: 125 },
          },
          {
            key: 'group.name',
            title: 'Group Name',
            style: { minWidth: 125 },
          },
          {
            key: 'team.tname',
            title: 'Team Name',
            style: { minWidth: 125 },
          },
          {
            key: 'steps',
            title: 'Total Steps',
            style: { minWidth: 125 },
            render: (value: number) => numberFormatter(value || 0),
          },
          {
            key: 'averagestep',
            title: 'Average Steps',
            style: { minWidth: 125 },
            render: (value: number) => numberFormatter(value || 0),
          },
        ],
      },
      {
        id: 28,
        title: 'Random_Acts_of_Kindness',
        column: [
          {
            key: 'all.department.dept_name',
            title: 'Department',
            style: { minWidth: 250 },
          },
          {
            key: 'all.employeeid',
            title: 'Employee ID',
            style: { minWidth: 125 },
          },
          {
            key: 'all.first_name',
            title: 'First Name',
            style: { minWidth: 125 },
          },
          {
            key: 'all.last_name',
            title: 'Last Name',
            style: { minWidth: 125 },
          },
          {
            key: 'all.group.name',
            title: 'Group Name',
            style: { minWidth: 125 },
          },
          {
            key: 'all.team.tname',
            title: 'Team Name',
            style: { minWidth: 125 },
          },
          {
            key: 'total_earn',
            title: 'Earned Tokens',
            style: { minWidth: 125 },
            render: (value: number) => `${value}%`,
          },
          {
            key: 'total_given',
            title: 'Given Tokens',
            style: { minWidth: 125 },
            render: (value: number) => `${value}%`,
          },
        ],
      },
      {
        id: 29,
        title: 'Relay_race',
        column: [
          {
            key: 'department_name',
            title: 'Department',
            style: { minWidth: 250 },
          },
          {
            key: 'employee_id',
            title: 'Employee ID',
            style: { minWidth: 125 },
          },
          {
            key: 'first_name',
            title: 'First Name',
            style: { minWidth: 125 },
          },
          {
            key: 'last_name',
            title: 'Last Name',
            style: { minWidth: 125 },
          },
          {
            key: 'group_name',
            title: 'Group Name',
            style: { minWidth: 125 },
          },
          {
            key: 'team_name',
            title: 'Team Name',
            style: { minWidth: 125 },
          },
          {
            key: 'totalSteps',
            title: 'Total Steps',
            style: { minWidth: 125 },
            render: (value: number) => value || 0,
          },
          {
            key: 'percent',
            title: 'Total % Completion',
            style: { minWidth: 125 },
            render: (value: number) => value || 0,
          },
          {
            key: 'avrageSteps',
            title: 'Average Steps',
            style: { minWidth: 125 },
            render: (value: number) => value || 0,
          },
          {
            key: 'rank',
            title: 'Racer Number Within Team',
            style: { minWidth: 125 },
            render: (value: number) => value || 0,
          },
        ],
      },
      {
        id: 30,
        title: 'Mile_layout',
        column: [
          {
            key: 'department.dept_name',
            title: 'Department',
            style: { minWidth: 250 },
          },
          {
            key: 'employeeid',
            title: 'Employee ID',
            style: { minWidth: 125 },
          },
          {
            key: 'first_name',
            title: 'First Name',
            style: { minWidth: 125 },
          },
          {
            key: 'last_name',
            title: 'Last Name',
            style: { minWidth: 125 },
          },
          {
            key: 'group.name',
            title: 'Group Name',
            style: { minWidth: 125 },
          },
          {
            key: 'team.tname',
            title: 'Team Name',
            style: { minWidth: 125 },
          },
          {
            key: 'realtotalstepscompleted',
            title: 'Total Miles - No Max',
            style: { minWidth: 125 },
            render: (value: number) => value || 0,
          },
          {
            key: 'totalstepscompleted',
            title: 'Total Miles - Max',
            style: { minWidth: 125 },
            render: (value: number) => value || 0,
          },
          {
            key: 'percentage',
            title: 'Total % Completion - Max',
            style: { minWidth: 125 },
            render: (value: number) => `${value}%`,
          },
          {
            key: 'averagesteps',
            title: 'Average Miles',
            style: { minWidth: 125 },
            render: (value: number) => value || 0,
          },
        ],
      },
    ],
    column: [
      {
        key: 'department.dept_name',
        title: 'Department',
        style: { minWidth: 250 },
      },
      {
        key: 'employeeid',
        title: 'Employee ID',
        style: { minWidth: 125 },
      },
      {
        key: 'first_name',
        title: 'First Name',
        style: { minWidth: 125 },
      },
      {
        key: 'last_name',
        title: 'Last Name',
        style: { minWidth: 125 },
      },
      {
        key: 'group.name',
        title: 'Group Name',
        style: { minWidth: 125 },
      },
      {
        key: 'team.tname',
        title: 'Team Name',
        style: { minWidth: 125 },
      },
      {
        key: 'realtotalstepscompleted',
        title: 'Total Steps - No Max',
        style: { minWidth: 125 },
        render: (value: number) => numberFormatter(value || 0),
      },
      {
        key: 'totalstepscompleted',
        title: 'Total Steps - Max',
        style: { minWidth: 125 },
        render: (value: number) => numberFormatter(value || 0),
      },
      {
        key: 'percentage',
        title: 'Total % Completion - Max',
        style: { minWidth: 125 },
        render: (value: number) => `${value}%`,
      },
      {
        key: 'averagesteps',
        title: 'Average Steps',
        style: { minWidth: 125 },
        render: (value: number) => numberFormatter(value || 0),
      },
    ],
  },
  {
    id: 3,
    challengeType: 'B',
    bioChallengeType: [
      {
        id: 31,
        title: 'Football',
        column: [
          {
            key: 'department.dept_name',
            title: 'Department',
            style: { minWidth: 250 },
          },
          {
            key: 'employeeid',
            title: 'Employee ID',
            style: { minWidth: 125 },
          },
          {
            key: 'first_name',
            title: 'First Name',
            style: { minWidth: 125 },
          },
          {
            key: 'last_name',
            title: 'Last Name',
            style: { minWidth: 125 },
          },
          {
            key: 'group.name',
            title: 'Group Name',
            style: { minWidth: 125 },
          },
          {
            key: 'team.tname',
            title: 'Team Name',
            style: { minWidth: 125 },
          },
        ],
      },
      {
        id: 32,
        title: 'Weight_progress',
        column: [
          {
            key: 'department.dept_name',
            title: 'Department',
            style: { minWidth: 250 },
          },
          {
            key: 'employeeid',
            title: 'Employee ID',
            style: { minWidth: 125 },
          },
          {
            key: 'first_name',
            title: 'First Name',
            style: { minWidth: 125 },
          },
          {
            key: 'last_name',
            title: 'Last Name',
            style: { minWidth: 125 },
          },
          {
            key: 'group.name',
            title: 'Group Name',
            style: { minWidth: 125 },
          },
          {
            key: 'team.tname',
            title: 'Team Name',
            style: { minWidth: 125 },
          },
        ],
      },
      {
        id: 33,
        title: 'Weight_progress_withoutTeam',
        column: [
          {
            key: 'department.dept_name',
            title: 'Department',
            style: { minWidth: 250 },
          },
          {
            key: 'employeeid',
            title: 'Employee ID',
            style: { minWidth: 125 },
          },
          {
            key: 'first_name',
            title: 'First Name',
            style: { minWidth: 125 },
          },
          {
            key: 'last_name',
            title: 'Last Name',
            style: { minWidth: 125 },
          },
          {
            key: 'group.name',
            title: 'Group Name',
            style: { minWidth: 125 },
          },
          {
            key: 'team.tname',
            title: 'Team Name',
            style: { minWidth: 125 },
          },
          {
            key: 'totalweightloss',
            title: 'Total Weight Loss',
            style: { minWidth: 125 },
            render: (value: number) => value || 0,
          },
        ],
      },
    ],
  },
  {
    id: 4,
    challengeType: 'R',
    column: [
      {
        key: 'department_name',
        title: 'Department',
        style: { minWidth: 250 },
      },
      {
        key: 'employee_id',
        title: 'Employee ID',
        style: { minWidth: 125 },
      },
      {
        key: 'first_name',
        title: 'First Name',
        style: { minWidth: 125 },
      },
      {
        key: 'last_name',
        title: 'Last Name',
        style: { minWidth: 125 },
      },
      {
        key: 'recipe_name',
        title: 'Recipe Name',
        style: { minWidth: 125 },
      },
      {
        key: 'recipe_type',
        title: 'Recipe Type',
        style: { minWidth: 125 },
      },
      {
        key: 'recipe_created',
        title: 'Added Date',
        style: { minWidth: 125 },
      },
    ],
  },
  {
    id: 5,
    challengeType: 'E',
    column: [
      {
        key: 'department.dept_name',
        title: 'Department',
        style: { minWidth: 250 },
      },
      {
        key: 'employeeid',
        title: 'Employee ID',
        style: { minWidth: 125 },
      },
      {
        key: 'first_name',
        title: 'First Name',
        style: { minWidth: 125 },
      },
      {
        key: 'last_name',
        title: 'Last Name',
        style: { minWidth: 125 },
      },
      {
        key: 'count',
        title: 'Click Count',
        style: { minWidth: 125 },
      },
    ],
  },
];
