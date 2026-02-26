// Libraries
import { Fragment } from 'react';
import Box from '@mui/material/Box';

// Utils
import ROLE from '@common/constants/roles';
import { REPORT_TYPE } from '@/components/Report/mockData';

// Icons
import { CloseIcon, CircleCheckIcon } from '@/images/table';
import { ZomoHealthLogo, PreventionCloudLogo } from '@common/icons/logo';

export const organizationColumns = [
  {
    id: 1,
    title: 'Organization',
    width: '80%',
  },
  {
    id: 2,
    title: 'Actions',
    width: '15%',
  },
  {
    id: 3,
    width: '5%',
  },
];

export const coachDashboardClientInformationColumns = [
  {
    id: 1,
    title: '',
    minWidth: 50,
  },
  {
    id: 2,
    title: 'Name',
    minWidth: 150,
  },
  {
    id: 3,
    title: 'User Org',
    minWidth: 300,
  },
  {
    id: 4,
    title: 'Username',
    minWidth: 200,
  },
  {
    id: 5,
    title: 'Event Name',
    minWidth: 300,
  },
  {
    id: 6,
    title: 'Event Date',
    minWidth: 150,
  },
  {
    id: 7,
    title: 'Event Time',
    minWidth: 150,
  },
  {
    id: 8,
    title: 'Lang',
    minWidth: 150,
  },
  {
    id: 9,
    title: 'Contact Info',
    minWidth: 200,
  },
  {
    id: 10,
    title: 'Ext.',
    minWidth: 150,
  },
  {
    id: 11,
    title: 'User Timezone',
    minWidth: 150,
  },
  {
    id: 12,
    title: 'Event Timezone',
    minWidth: 150,
  },
  {
    id: 13,
    title: 'Attendance',
    minWidth: 150,
  },
];

export const globalCoachDashboardClientInformationColumns = [
  {
    id: 1,
    title: 'Name',
    minWidth: 300,
  },
  {
    id: 2,
    title: 'No. of Users',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 3,
    title: 'Events Completed',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 4,
    title: 'Assigned Lives',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 5,
    title: 'Average HRA Score',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 6,
    title: 'Average Biometric Score',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 7,
    title: 'High Risk Users Coached',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 8,
    title: 'Users Who Earned Incentives',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 9,
    title: 'Active/ Inactive',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 10,
    title: 'Total task',
    align: 'center',
    minWidth: 100,
  },
];

export const globalCoachDashboardOrganizationInformationColumns = [
  {
    id: 1,
    title: 'Company',
    minWidth: 300,
  },
  {
    id: 2,
    title: 'Employees',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 3,
    title: 'HRA Score',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 4,
    title: 'Biometric Score',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 5,
    title: 'Low Risk',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 6,
    title: 'Moderate',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 7,
    title: 'High Risk',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 8,
    title: 'Very High Risk',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 9,
    title: 'Total %',
    align: 'center',
    minWidth: 100,
  },
];

export const departmentColumns = [
  {
    id: 1,
    title: 'ID',
    width: '15%',
  },
  {
    id: 2,
    title: 'Department ID',
    width: '15%',
  },
  {
    id: 3,
    title: 'Department Name',
    width: '40%',
  },
  {
    id: 4,
    title: 'Default Department',
    width: '10%',
  },
  {
    id: 5,
    title: 'Status',
    align: 'center',
    width: '10%',
  },
  {
    id: 6,
    title: 'Actions',
    width: '10%',
  },
];

export const locationColumns = [
  {
    id: 1,
    title: 'ID',
    width: '15%',
  },
  {
    id: 2,
    title: 'Location ID',
    width: '15%',
  },
  {
    id: 3,
    title: 'Location',
    width: '40%',
  },
  {
    id: 4,
    title: 'Default Location',
    width: '10%',
  },
  {
    id: 5,
    title: 'Status',
    align: 'center',
    width: '10%',
  },
  {
    id: 6,
    title: 'Actions',
    width: '10%',
  },
];

export const documentColumns = [
  {
    id: 1,
    title: 'Title',
    width: '20%',
  },
  {
    id: 2,
    title: 'Link',
    width: '60%',
  },
  {
    id: 3,
    title: 'Access',
    width: '10%',
  },
  {
    id: 4,
    title: 'Actions',
    width: '10%',
  },
];

export const bannedWordsColumns = [
  {
    id: 1,
    title: 'Words/Phrases',
    width: '60%',
  },
  {
    id: 2,
    title: 'Status',
    align: 'center',
    width: '20%',
  },
  {
    id: 3,
    title: 'Actions',
    width: '20%',
  },
];

export const documentForQuickLinkColumns = [
  {
    id: 1,
    title: 'Title',
    width: '30%',
  },
  {
    id: 2,
    title: 'Link',
    width: '60%',
  },
  {
    id: 3,
    title: 'Action',
    width: '10%',
  },
];

export const assignChampionColumns = [
  {
    id: 1,
    title: 'Assign Champion Assignment Name',
    width: '40%',
  },
  {
    id: 2,
    title: 'Organization',
    align: 'center',
    width: '10%',
  },
  {
    id: 3,
    title: 'Location',
    align: 'center',
    width: '10%',
  },
  {
    id: 4,
    title: 'Department',
    align: 'center',
    width: '10%',
  },
  {
    id: 5,
    title: 'State',
    align: 'center',
    width: '10%',
  },
  {
    id: 6,
    title: 'City',
    align: 'center',
    width: '10%',
  },
  {
    id: 7,
    title: 'Actions',
    width: '10%',
  },
];

export const assignCoachColumns = [
  {
    id: 1,
    title: 'Assign Coach Assignment Name',
    width: '40%',
  },
  {
    id: 2,
    title: 'Organization',
    align: 'center',
    width: '10%',
  },
  {
    id: 3,
    title: 'Location',
    align: 'center',
    width: '10%',
  },
  {
    id: 4,
    title: 'Department',
    align: 'center',
    width: '10%',
  },
  {
    id: 5,
    title: 'State',
    align: 'center',
    width: '10%',
  },
  {
    id: 6,
    title: 'City',
    align: 'center',
    width: '10%',
  },
  {
    id: 7,
    title: 'Actions',
    width: '10%',
  },
];

export const internalLinkColumns = [
  {
    id: 1,
    title: 'Link Title',
    width: '50%',
  },
  {
    id: 2,
    title: 'Status',
    align: 'center',
    width: '30%',
  },
  {
    id: 3,
    title: 'Actions',
    width: '20%',
  },
];

export const careersColumns = [
  {
    id: 1,
    title: 'Name',
    minWidth: 200,
  },
  {
    id: 2,
    title: 'Email',
    minWidth: 250,
  },
  {
    id: 3,
    title: 'Role',
    minWidth: 200,
  },
  {
    id: 4,
    title: 'Mobile',
    minWidth: 200,
  },
  {
    id: 5,
    title: 'Resume / CV',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 6,
    title: 'Cover Letter',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 7,
    title: 'Created',
    minWidth: 150,
  },
];

export const inquiriesColumns = [
  {
    id: 1,
    title: 'Name',
    minWidth: 200,
  },
  {
    id: 2,
    title: 'Email',
    minWidth: 250,
  },
  {
    id: 3,
    title: 'Company Name',
    minWidth: 250,
  },
  {
    id: 4,
    title: 'Mobile',
    minWidth: 200,
  },
  {
    id: 5,
    title: 'Messages',
    minWidth: 350,
  },
  {
    id: 6,
    title: 'Subscribed',
    minWidth: 150,
  },
  {
    id: 7,
    title: 'Created',
    minWidth: 150,
  },
];

export const standardsCareColumns = [
  {
    id: 1,
    title: 'ID',
    width: '10%',
  },
  {
    id: 2,
    title: 'Title',
    width: '30%',
  },
  {
    id: 3,
    title: 'Description',
    width: '50%',
  },
  {
    id: 4,
    title: 'Actions',
    width: '10%',
  },
];

export const activitiesColumns = [
  {
    id: 1,
    title: 'ID',
    width: '10%',
  },
  {
    id: 2,
    title: 'Activities',
    width: '20%',
  },
  {
    id: 3,
    title: 'Activity Type',
    width: '20%',
  },
  {
    id: 4,
    title: 'Visibility',
    width: '20%',
  },
  {
    id: 5,
    title: 'Visibility Action',
    align: 'center',
    width: '20%',
  },
  {
    id: 6,
    title: 'Actions',
    width: '10%',
  },
];

export const reimbursementsColumns = [
  {
    id: 1,
    title: 'ID',
    width: '10%',
  },
  {
    id: 2,
    title: 'Activities',
    width: '40%',
  },
  {
    id: 3,
    title: 'Visibility',
    width: '20%',
  },
  {
    id: 4,
    title: 'Visibility Action',
    align: 'center',
    width: '20%',
  },
  {
    id: 5,
    title: 'Actions',
    width: '10%',
  },
];

export const reportDownloadColumns: any = {
  [REPORT_TYPE.INCENTIVE]: [
    {
      id: 1,
      title: 'Organization Name',
      key: 'companies',
      width: '30%',
      render: (value: number, row: any) => (
        <Box className='flex-align-center' gap={1}>
          {row?.system_type === '1' ? (
            <ZomoHealthLogo />
          ) : (
            <PreventionCloudLogo />
          )}
          {value}
        </Box>
      ),
    },
    {
      id: 2,
      title: 'Report Type',
      key: 'report_type',
      width: '30%',
      render: (value: number, row: any) => (
        <Fragment>
          {value}
          <br />
          {row?.campaignNameList}
        </Fragment>
      ),
    },
    {
      id: 3,
      title: 'Request Date',
      key: 'request_date',
      width: '10%',
    },
    {
      id: 4,
      title: 'Status',
      key: 'label_status',
      width: '10%',
    },
    {
      id: 5,
      title: 'Download',
      key: 'file_name',
      align: 'center',
      width: '10%',
    },
  ],
  [REPORT_TYPE.MY_PLAN]: [
    {
      id: 1,
      title: 'Organization Name',
      key: 'companies',
      width: '30%',
    },
    {
      id: 2,
      title: 'Request Date',
      width: '20%',
      key: 'request_date',
    },
    {
      id: 3,
      title: 'Name',
      key: 'plan',
      width: '20%',
    },
    {
      id: 4,
      title: 'Status',
      key: 'label_status',
      width: '15%',
    },
    {
      id: 5,
      title: 'Download',
      key: 'file_name',
      align: 'center',
      width: '15%',
    },
  ],
  [REPORT_TYPE.ANNUAL_COHORT]: [
    {
      id: 1,
      title: 'Organization Name',
      key: 'company.company_name',
      width: '30%',
    },
    {
      id: 2,
      title: 'Requested By',
      key: 'user.full_name',
      width: '30%',
    },
    {
      id: 3,
      title: 'Total Downloads',
      key: 'total_download',
      render: (value: number) => value || 0,
      align: 'center',
      width: '10%',
    },
    {
      id: 4,
      title: 'Request Date',
      key: 'request_date',
      width: '10%',
    },
    {
      id: 5,
      title: 'Status',
      key: 'status',
      render: (value: number) => (value === 1 ? 'Completed' : 'In Progress'),
      width: '10%',
    },
    {
      id: 6,
      title: 'Download',
      align: 'center',
      key: 'file_name',
      width: '10%',
    },
  ],
  [REPORT_TYPE.HRA_COHORT]: [
    {
      id: 1,
      title: 'Organization Name',
      key: 'company.company_name',
      width: '30%',
    },
    {
      id: 2,
      title: 'Request Date',
      key: 'request_date',
      width: '30%',
    },
    {
      id: 3,
      title: 'Status',
      key: 'status',
      // align: 'center',
      render: (value: number) => (
        <Box
        // className='flex-justify-align'
        >
          {value === 1 ? <CircleCheckIcon /> : 'In Progress'}
        </Box>
      ),
      width: '20%',
    },
    {
      id: 4,
      title: 'Download',
      key: 'file',
      align: 'center',
      width: '20%',
    },
  ],
};

export const automaticReportColumns = [
  {
    id: 1,
    title: 'Sr No.',
    minWidth: 100,
  },
  {
    id: 2,
    title: 'Organization Name',
    minWidth: 250,
  },
  {
    id: 3,
    title: 'Report',
    minWidth: 250,
  },
  {
    id: 4,
    title: 'Report Type',
    minWidth: 250,
  },
  {
    id: 5,
    title: 'Frequency',
    minWidth: 300,
  },
  {
    id: 6,
    title: 'Status',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 7,
    title: 'Actions',
    minWidth: 100,
  },
];

export const organizationCensusDetailsColumns = [
  {
    id: 1,
    title: 'Sr No.',
    width: '25%',
  },
  {
    id: 2,
    title: 'Report Date',
    width: '25%',
  },
  {
    id: 2,
    title: 'Status',
    width: '25%',
  },
  {
    id: 2,
    title: 'Action',
    width: '25%',
  },
];

export const insurancePlansColumns = [
  {
    id: 1,
    title: 'Organization',
    width: '50%',
  },
  {
    id: 2,
    title: 'Plan Name',
    width: '20%',
  },
  {
    id: 3,
    title: 'Visibility Action',
    align: 'center',
    width: '15%',
  },
  {
    id: 4,
    title: 'Actions',
    width: '15%',
  },
];

export const tagsColumns = [
  {
    id: 1,
    title: 'Name',
    width: '35%',
  },
  {
    id: 2,
    title: 'Created',
    width: '35%',
  },
  {
    id: 4,
    title: 'Action',
    width: '30%',
  },
];

export const videosColumns = [
  {
    id: 1,
    title: 'Company Name',
    width: '50%',
  },
  {
    id: 2,
    title: 'Name',
    width: '25%',
  },
  {
    id: 3,
    title: 'Created',
    width: '15%',
  },
  {
    id: 4,
    title: 'Action',
    width: '10%',
  },
];

export const campaignColumns = [
  {
    id: 1,
    title: 'Organization Name',
    width: '15%',
  },
  {
    id: 2,
    title: 'Campaign Name',
    width: '15%',
  },
  {
    id: 3,
    title: 'Count Start Date',
    width: '12%',
  },
  {
    id: 3,
    title: 'Count End Date',
    width: '12%',
  },
  {
    id: 3,
    title: 'Display Start Date',
    width: '13%',
  },
  {
    id: 3,
    title: 'Display End Date',
    width: '13%',
  },
  {
    id: 3,
    title: 'Actions',
    width: '20%',
  },
];

export const dueDateTextsColumns = [
  {
    id: 1,
    title: 'Organization Id',
    width: '15%',
  },
  {
    id: 2,
    title: 'Organization Name',
    width: '55%',
  },
  {
    id: 3,
    title: 'Due Date Text',
    width: '20%',
  },
  {
    id: 4,
    title: 'Actions',
    width: '10%',
  },
];

export const pointSliderSettingsColumns = [
  {
    id: 1,
    title: 'Organization',
    width: '85%',
  },
  {
    id: 2,
    title: 'Visibility Action',
    align: 'center',
    width: '15%',
  },
];

export const spouseSettingsColumns = [
  {
    id: 1,
    title: 'Organization',
    width: '85%',
  },
  {
    id: 2,
    title: 'Visibility Action',
    align: 'center',
    width: '15%',
  },
];

export const tabSliderSettingsColumns = [
  {
    id: 1,
    title: 'Organization',
    width: '70%',
  },
  {
    id: 2,
    title: 'Activity Page action',
    align: 'center',
    width: '15%',
  },
  {
    id: 3,
    title: 'Dashboard action',
    align: 'center',
    width: '15%',
  },
];

export const incentiveReportColumns = [
  {
    id: 1,
    title: 'Request Id',
    width: '10%',
  },
  {
    id: 2,
    title: 'Organization Name',
    width: '45%',
  },
  {
    id: 3,
    title: 'Request Date',
    width: '15%',
  },
  {
    id: 4,
    title: 'Report Type',
    width: '15%',
  },
  {
    id: 5,
    title: 'Action',
    width: '15%',
  },
];

export const fitbitUsersColumns = [
  {
    id: 1,
    title: 'User Id',
  },
  {
    id: 2,
    title: 'First Name',
  },
  {
    id: 3,
    title: 'Last Name',
  },
  {
    id: 4,
    title: 'Profile Email',
  },
  {
    id: 5,
    title: 'Organization Name',
  },
  {
    id: 6,
    title: 'Fitbit Email',
  },
  {
    id: 7,
    title: 'Actions',
  },
];

export const reviewColumns = [
  {
    id: 1,
    title: 'ID',
    minWidth: 100,
  },
  {
    id: 2,
    title: 'Title',
    minWidth: 200,
  },
  {
    id: 3,
    title: 'Name',
    minWidth: 250,
  },
  {
    id: 4,
    title: 'Organization',
    minWidth: 250,
  },
  {
    id: 5,
    title: 'Activities',
    minWidth: 250,
  },
  {
    id: 6,
    title: 'Submitted Date',
    minWidth: 100,
  },
  {
    id: 7,
    title: 'Attachments',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 8,
    title: 'Approval',
    minWidth: 100,
  },
  {
    id: 9,
    title: 'Status',
    minWidth: 180,
  },
  {
    id: 10,
    title: 'Actions',
    minWidth: 100,
  },
];

export const customPointsColumns = [
  {
    id: 1,
    title: 'ID',
    minWidth: 150,
  },
  {
    id: 2,
    title: 'Username',
    minWidth: 200,
  },
  {
    id: 3,
    title: 'Name',
    minWidth: 200,
  },
  {
    id: 4,
    title: 'Reward Name',
    minWidth: 200,
  },
  {
    id: 5,
    title: 'Activity Name',
    minWidth: 200,
  },
  {
    id: 6,
    title: 'Point',
    minWidth: 100,
  },
  {
    id: 7,
    title: 'Date',
    minWidth: 150,
  },
  {
    id: 8,
    title: 'Action',
    minWidth: 100,
  },
];

export const reimbursementReviewColumns = [
  {
    id: 1,
    title: 'ID',
    minWidth: 100,
  },
  {
    id: 2,
    title: 'Title',
    minWidth: 200,
  },
  {
    id: 3,
    title: 'Name',
    minWidth: 250,
  },
  {
    id: 4,
    title: 'Organization',
    minWidth: 250,
  },
  {
    id: 5,
    title: 'Reimbursements',
    minWidth: 250,
  },
  {
    id: 6,
    title: 'Submitted Date',
    minWidth: 100,
  },
  {
    id: 7,
    title: 'Attachments',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 8,
    title: 'Amount',
    minWidth: 200,
  },
  {
    id: 9,
    title: 'Approval',
    minWidth: 100,
  },
  {
    id: 10,
    title: 'Status',
    minWidth: 180,
  },
  {
    id: 11,
    title: 'Actions',
    minWidth: 100,
  },
];

export const slotListingColumns = [
  {
    id: 1,
    title: 'checkbox',
    width: '5%',
  },
  {
    id: 2,
    title: 'Slot Timing',
    width: '55%',
  },
  {
    id: 3,
    title: 'Total Registration',
    align: 'center',
    width: '15%',
  },
  {
    id: 4,
    title: 'Status',
    align: 'center',
    width: '15%',
  },
  {
    id: 5,
    title: 'Actions',
    width: '10%',
  },
];

export const slotAttendeeListingColumns = [
  {
    id: 1,
    title: 'Attendee',
    width: '50%',
  },
  {
    id: 2,
    title: 'Status',
    width: '30%',
  },
  {
    id: 3,
    title: 'Check-in Attendee',
    width: '20%',
  },
];

export const globalDataManagerReviewColumns = [
  {
    id: 1,
    title: 'checkbox',
    minWidth: 50,
  },
  {
    id: 2,
    title: 'ID',
    minWidth: 100,
  },
  {
    id: 3,
    title: 'Client Name',
    minWidth: 200,
  },
  {
    id: 4,
    title: 'Title',
    minWidth: 200,
  },
  {
    id: 5,
    title: 'Name',
    minWidth: 200,
  },
  {
    id: 6,
    title: 'Activities',
    minWidth: 200,
  },
  {
    id: 7,
    title: 'Activity Completion Date',
    minWidth: 100,
  },
  {
    id: 8,
    title: 'Submitted Date',
    minWidth: 100,
  },
  {
    id: 9,
    title: 'Attachment',
    minWidth: 300,
  },
  {
    id: 10,
    title: 'Approval',
    minWidth: 150,
  },
  {
    id: 11,
    title: 'Comment',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 12,
    title: 'Status',
    minWidth: 100,
  },
  {
    id: 13,
    title: 'Actions',
    minWidth: 110,
  },
];

export const createFormsColumns = [
  {
    id: 1,
    title: 'ID',
    minWidth: 100,
  },
  {
    id: 2,
    title: 'Title',
    minWidth: 200,
  },
  {
    id: 3,
    title: 'Approval',
    minWidth: 100,
  },
  {
    id: 4,
    title: 'Organization',
    minWidth: 200,
  },
  {
    id: 5,
    title: 'Activity Date',
    align: 'center',
    minWidth: 150,
  },
  {
    id: 6,
    title: 'Attachments',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 7,
    title: 'Status',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 8,
    title: 'Actions',
    minWidth: 110,
  },
];

export const reimbursementCreateFormsColumns = [
  {
    id: 1,
    title: 'ID',
    minWidth: 100,
  },
  {
    id: 2,
    title: 'Title',
    minWidth: 200,
  },
  {
    id: 3,
    title: 'Approval',
    minWidth: 100,
  },
  {
    id: 4,
    title: 'Organization',
    minWidth: 200,
  },
  {
    id: 5,
    title: 'Reimbursement Date',
    align: 'center',
    minWidth: 150,
  },
  {
    id: 6,
    title: 'Attachments',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 7,
    title: 'Status',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 8,
    title: 'Actions',
    minWidth: 110,
  },
];

export const timeSlotColumns = [
  {
    id: 1,
    title: 'Date',
    width: '25%',
  },
  {
    id: 2,
    title: 'Time',
    width: '25%',
  },
  {
    id: 3,
    title: 'Attendees Slot List',
    align: 'center',
    width: '30%',
  },
  {
    id: 4,
    title: 'Actions',
    width: '20%',
  },
];

export const deviceConfigurationColumns = [
  {
    id: 1,
    title: 'ID',
    width: '25%',
  },
  {
    id: 2,
    title: 'Device Provider',
    width: '25%',
  },
  {
    id: 3,
    title: 'Status',
    align: 'center',
    width: '25%',
  },
  {
    id: 4,
    title: 'Actions',
    width: '25%',
  },
];

export const diseaseFormsColumns = [
  {
    id: 1,
    title: 'ID',
    width: '10%',
  },
  {
    id: 2,
    title: 'Form Id',
    width: '20%',
  },
  {
    id: 3,
    title: 'Title',
    width: '30%',
  },
  {
    id: 4,
    title: 'Diseases',
    width: '30%',
  },
  {
    id: 5,
    title: 'Actions',
    width: '10%',
  },
];

export const quickLinkColumns = [
  {
    id: 1,
    title: 'Company',
    width: '55%',
  },
  {
    id: 2,
    title: 'Link Count',
    align: 'center',
    width: '15%',
  },
  {
    id: 3,
    title: 'Folder Count',
    align: 'center',
    width: '15%',
  },
  {
    id: 4,
    title: '',
    align: 'center',
    width: '15%',
  },
];

export const quickLinksColumns = [
  {
    id: 1,
    title: 'Sort Order',
    width: '15%',
  },
  {
    id: 2,
    title: 'Title',
    width: '20%',
  },
  {
    id: 3,
    title: 'Link Description',
    width: '40%',
  },
  {
    id: 4,
    title: 'Is Video?',
    align: 'center',
    width: '10%',
  },
  {
    id: 5,
    title: 'Actions',
    width: '15%',
  },
];

export const changeQuickLinksOrderColumns = [
  {
    id: 1,
    width: '5%',
  },
  {
    id: 2,
    title: 'Sort Order',
    width: '15%',
  },
  {
    id: 3,
    title: 'Title',
    width: '30%',
  },
  {
    id: 4,
    title: 'Link Description',
    width: '40%',
  },
  {
    id: 5,
    title: 'Is Video?',
    align: 'center',
    width: '10%',
  },
];

export const quickLinkFolderColumns = [
  {
    id: 1,
    title: 'Folder Name',
    width: '40%',
  },
  {
    id: 2,
    title: 'Organization Name',
    width: '50%',
  },
  {
    id: 3,
    title: 'Actions',
    width: '10%',
  },
];

export const viewManualActivitiesColumns = [
  {
    id: 1,
    title: 'Title',
    width: '25%',
  },
  {
    id: 2,
    title: 'Link Description',
    width: '35%',
  },
  {
    id: 3,
    title: 'Upto Date',
    width: '25%',
  },
  {
    id: 4,
    title: 'Actions',
    width: '15%',
  },
];

export const taskColumns = [
  {
    id: 1,
    title: 'Subject',
    width: '30%',
  },
  {
    id: 2,
    title: 'Description',
    width: '30%',
  },
  {
    id: 3,
    title: 'Status',
    width: '30%',
  },
  {
    id: 4,
    title: 'Actions',
    width: '10%',
  },
];

export const notesColumns = [
  {
    id: 1,
    title: 'Subject',
    width: '20%',
  },
  {
    id: 2,
    title: 'Note',
    width: '20%',
  },
  {
    id: 3,
    title: 'Start Date',
    width: '15%',
  },
  {
    id: 4,
    title: 'Start Time',
    width: '15%',
  },
  {
    id: 5,
    title: 'Interaction Type',
    width: '10%',
  },
  {
    id: 6,
    title: 'Status',
    align: 'center',
    width: '10%',
  },
  {
    id: 7,
    title: 'Actions',
    width: '10%',
  },
];

export const errorCodeImportHealthDataColumns = [
  {
    id: 1,
    title: 'Error Code',
    width: '25%',
  },
  {
    id: 2,
    title: 'Field',
    width: '25%',
  },
  {
    id: 3,
    title: 'Descriptions',
    width: '50%',
  },
];

export const uploadHistoryImportHealthDataColumns = [
  {
    id: 1,
    title: 'Sr No.',
  },
  {
    id: 2,
    title: 'File Names',
  },
  {
    id: 3,
    title: 'Date',
  },
];

export const questionnaireUserColumns = [
  {
    id: 1,
    title: 'Org Name',
    minWidth: 250,
  },
  {
    id: 2,
    title: 'User Code',
    minWidth: 150,
  },
  {
    id: 3,
    title: 'First Name',
    minWidth: 150,
  },
  {
    id: 4,
    title: 'Last Name',
    minWidth: 150,
  },
  {
    id: 5,
    title: 'Email',
    minWidth: 300,
  },
  {
    id: 6,
    title: 'WPN',
    minWidth: 150,
  },
  {
    id: 7,
    title: 'HPN',
    minWidth: 150,
  },
  {
    id: 8,
    title: 'Date',
    minWidth: 130,
  },
  {
    id: 9,
    title: 'Actions',
    minWidth: 110,
  },
];

export const importWeightLossDataColumns = [
  {
    id: 1,
    title: 'ID',
    minWidth: 100,
  },
  {
    id: 2,
    title: 'Request Date',
    minWidth: 150,
  },
  {
    id: 3,
    title: 'Uploaded File',
    minWidth: 100,
  },
  {
    id: 4,
    title: 'Success File',
    minWidth: 100,
  },
  {
    id: 5,
    title: 'Rejected File',
    minWidth: 100,
  },
  {
    id: 6,
    title: 'Status',
    minWidth: 180,
  },
  {
    id: 7,
    title: 'Delete',
    minWidth: 100,
  },
  {
    id: 8,
    title: 'Actions',
    minWidth: 250,
  },
];

export const agreementSettingColumns = [
  {
    id: 1,
    title: 'Organization',
  },
  {
    id: 2,
    title: 'Visibility Actions',
    align: 'center',
  },
  {
    id: 3,
    title: 'Actions',
  },
];

export const videoSettingColumns = [
  {
    id: 1,
    title: 'Organization',
    width: '50%',
  },
  {
    id: 2,
    title: 'Video Setting',
    align: 'center',
    width: '20%',
  },
  {
    id: 3,
    title: 'Display Setting',
    width: '30%',
  },
];

export const importRequestColumns = [
  {
    id: 1,
    title: 'Organization Name',
    minWidth: 200,
  },
  {
    id: 2,
    title: 'Request Date',
    minWidth: 130,
  },
  {
    id: 3,
    title: 'Uploaded Type',
    minWidth: 130,
  },
  {
    id: 4,
    title: 'Original',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 5,
    title: 'Created',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 6,
    title: 'Updated',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 7,
    title: 'Partial',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 8,
    title: 'Rejected',
    align: 'center',
    minWidth: 105,
  },
  {
    id: 9,
    title: 'Terminated',
    align: 'center',
    minWidth: 125,
  },
  {
    id: 10,
    title: 'Skip',
    align: 'center',
    minWidth: 125,
  },
  {
    id: 11,
    title: 'Status',
    align: 'center',
    minWidth: 170,
  },
  {
    id: 12,
    title: 'System Request',
    align: 'center',
    minWidth: 150,
  },
];

export const userRoleColumns = [
  {
    id: 1,
    title: 'Title',
    width: '35%',
  },
  {
    id: 2,
    title: 'Description',
    width: '35%',
  },
  {
    id: 4,
    title: 'Alias',
    width: '20%',
  },
];

export const userColumns = [
  {
    id: 1,
    title: 'ID',
    minWidth: 150,
  },
  {
    id: 2,
    title: 'Code',
    minWidth: 150,
  },
  {
    id: 3,
    title: 'Role',
    minWidth: 200,
  },
  {
    id: 4,
    title: 'Username',
    minWidth: 200,
  },
  {
    id: 5,
    title: 'Full Name',
    minWidth: 150,
  },
  {
    id: 6,
    title: 'Organization Name',
    minWidth: 200,
  },
  {
    id: 7,
    title: 'Department Name',
    minWidth: 200,
  },
  {
    id: 8,
    title: 'Status',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 9,
    title: 'Actions',
    minWidth: 200,
  },
];

export const emotionalWellBeingSurveySettingsColumns = [
  {
    id: 1,
    title: 'Organization',
    width: '80%',
  },
  {
    id: 2,
    title: 'Action',
    align: 'center',
    width: '20%',
  },
];

export const emotionalWellBeingSurveyListsColumns = [
  {
    id: 1,
    title: 'From Organization',
    width: '40%',
  },
  {
    id: 2,
    title: 'To Organization',
    width: '40%',
  },
  {
    id: 3,
    title: 'Action',
    width: '20%',
  },
];

export const assessmentsColumns = [
  {
    id: 1,
    title: 'ID',
    minWidth: 150,
  },
  {
    id: 2,
    title: 'User ID',
    minWidth: 150,
  },
  {
    id: 3,
    title: 'Username',
    minWidth: 200,
  },
  {
    id: 4,
    title: 'First Name',
    minWidth: 150,
  },
  {
    id: 5,
    title: 'Last Name',
    minWidth: 150,
  },
  {
    id: 6,
    title: 'Organization Name',
    minWidth: 200,
  },
  {
    id: 7,
    title: 'Status',
    minWidth: 100,
  },
  {
    id: 8,
    title: 'Actions',
    minWidth: 120,
  },
];

export const questionColumns = [
  {
    id: 1,
    title: 'Sr. No.',
    width: '10%',
  },
  {
    id: 2,
    title: 'Question',
    width: '40%',
  },
  {
    id: 3,
    title: 'Type',
    width: '15%',
  },
  {
    id: 4,
    title: 'Show',
    width: '10%',
  },
  {
    id: 5,
    title: 'Options',
    align: 'center',
    width: '10%',
  },
  {
    id: 6,
    title: 'Actions',
    width: '10%',
  },
];

export const changeQuestionOrderColumns = [
  {
    id: 1,
    width: '5%',
  },
  {
    id: 2,
    title: 'Sr. No.',
    width: '15%',
  },
  {
    id: 3,
    title: 'Question',
    width: '40%',
  },
  {
    id: 4,
    title: 'Type',
    width: '20%',
  },
  {
    id: 5,
    title: 'Show',
    width: '20%',
  },
];

export const questionOptionColumns = [
  {
    id: 1,
    title: 'Option Title',
    width: '35%',
  },
  {
    id: 2,
    title: 'Algo Value',
    align: 'center',
    width: '35%',
  },
  {
    id: 3,
    title: 'Actions',
    width: '30%',
  },
];

export const changeQuestionOptionOrderColumns = [
  {
    id: 1,
    width: '5%',
  },
  {
    id: 2,
    title: 'Option Title',
    width: '50%',
  },
  {
    id: 3,
    title: 'Algo Value',
    align: 'center',
    width: '45%',
  },
];

export const questionMultiDropDownOptionColumns = [
  {
    id: 1,
    title: 'Option Title',
    width: '30%',
  },
  {
    id: 2,
    title: 'Algo Value',
    align: 'center',
    width: '30%',
  },
  {
    id: 2,
    title: 'Type',
    width: '20%',
  },
  {
    id: 3,
    title: 'Actions',
    width: '20%',
  },
];

export const physicianCreditRemoveColumns = [
  {
    id: 1,
    title: 'Code',
    minWidth: 150,
  },
  {
    id: 2,
    title: 'Name',
    minWidth: 150,
  },
  {
    id: 3,
    title: 'BMI',
    minWidth: 150,
  },
  {
    id: 4,
    title: 'Blood Pressure',
    minWidth: 230,
  },
  {
    id: 5,
    title: 'Glucose',
    minWidth: 150,
  },
  {
    id: 6,
    title: 'ALC Levels',
    minWidth: 150,
  },
  {
    id: 7,
    title: 'Total Cholesterol',
    minWidth: 165,
  },
  {
    id: 8,
    title: 'HDL',
    minWidth: 150,
  },
  {
    id: 9,
    title: 'LDL',
    minWidth: 150,
  },
  {
    id: 10,
    title: 'Triglycerides',
    minWidth: 150,
  },
  {
    id: 11,
    title: 'Waist',
    minWidth: 150,
  },
  {
    id: 12,
    title: 'Entered By',
    minWidth: 150,
  },
  {
    id: 13,
    title: 'Created',
    width: '10%',
    minWidth: 130,
  },
  {
    id: 14,
    title: 'Actions',
    minWidth: 110,
  },
];

export const availableLanguagesColumns = [
  {
    id: 1,
    title: 'Title',
    width: '30%',
  },
  {
    id: 2,
    title: 'Native',
    width: '30%',
  },
  {
    id: 3,
    title: 'Alias',
    width: '20%',
  },
  {
    id: 4,
    title: 'Status',
    align: 'center',
    width: '10%',
  },
  {
    id: 5,
    title: 'Actions',
    width: '10%',
  },
];

export const changeAvailableLanguagesOrderColumns = [
  {
    id: 1,
    width: '5%',
  },
  {
    id: 2,
    title: 'Title',
    width: '31.66%',
  },
  {
    id: 3,
    title: 'Native',
    width: '31.66%',
  },
  {
    id: 4,
    title: 'Alias',
    width: '31.66%',
  },
];

export const diseaseColumns = [
  {
    id: 1,
    title: 'ID',
    width: '10%',
  },
  {
    id: 2,
    title: 'Title',
    width: '30%',
  },
  {
    id: 3,
    title: 'Description',
    width: '45%',
  },
  {
    id: 4,
    title: 'Actions',
    width: '15%',
  },
];

export const changeDiseaseOrderColumns = [
  {
    id: 1,
    width: '5%',
  },
  {
    id: 2,
    title: 'ID',
    width: '20%',
  },
  {
    id: 3,
    title: 'Title',
    width: '30%',
  },
  {
    id: 4,
    title: 'Description',
    width: '45%',
  },
];

export const emailConfigureColumns = [
  {
    id: 1,
    title: 'ID',
    width: '10%',
  },
  {
    id: 2,
    title: 'Sender First Name',
    width: '15%',
  },
  {
    id: 3,
    title: 'Sender Last Name',
    width: '15%',
  },
  {
    id: 4,
    title: 'Email',
    minWidth: 250,
  },
  {
    id: 5,
    title: 'Type',
    minWidth: 175,
  },
  {
    id: 6,
    title: 'Status',
    align: 'center',
    width: '10%',
  },
  {
    id: 7,
    title: 'Actions',
    width: '10%',
  },
];

export const eventCategoriesColumns = [
  {
    id: 1,
    title: 'ID',
    width: '30%',
  },
  {
    id: 2,
    title: 'Category',
    width: '60%',
  },
  {
    id: 3,
    title: 'Actions',
    width: '10%',
  },
];

export const categoriesColumns = [
  {
    id: 1,
    title: 'Category Name',
    width: '70%',
  },
  {
    id: 2,
    title: 'Status',
    align: 'center',
    width: '15%',
  },
  {
    id: 3,
    title: 'Actions',
    width: '15%',
  },
];

export const vaccinationTypeColumns = [
  {
    id: 1,
    title: 'Company',
    width: '80%',
  },
  {
    id: 2,
    title: 'Vaccination Type Count',
    align: 'center',
    width: '20%',
  },
];

export const vaccinationTypeViewColumns = [
  {
    id: 1,
    title: 'Vaccination Type Title',
    width: '80%',
  },
  {
    id: 2,
    title: 'Status',
    align: 'center',
    width: '10%',
  },
  {
    id: 3,
    title: 'Actions',
    width: '10%',
  },
];

export const activityListColumns = [
  {
    id: 1,
    title: 'Global or Org Specific',
    width: '20%',
  },
  {
    id: 2,
    title: 'Activity Type',
    width: '20%',
  },
  {
    id: 3,
    title: 'Activity Name',
    width: '40%',
  },
  {
    id: 4,
    title: 'Status',
    align: 'center',
    width: '10%',
  },
  {
    id: 5,
    title: 'Actions',
    width: '10%',
  },
];

export const coachSlotListingColumns = [
  {
    id: 1,
    title: 'Organization',
    width: '25%',
  },
  {
    id: 2,
    title: 'Event',
    width: '25%',
  },
  {
    id: 3,
    title: 'Date',
    width: '20%',
  },
  {
    id: 4,
    title: 'Time',
    width: '20%',
  },
  {
    id: 5,
    title: 'Status',
    align: 'center',
    width: '10%',
  },
];

export const assignmentsColumns: any = {
  0: [
    {
      id: 1,
      title: 'ID',
      width: '10%',
      key: 'company.id',
    },
    {
      id: 2,
      title: 'Organization ID',
      width: '15%',
      key: 'company.code',
    },
    {
      id: 3,
      title: 'Organization Name',
      width: '20%',
      key: 'company.company_name',
    },
    {
      id: 4,
      title: 'Organization Type',
      width: '20%',
      key: 'company.company_type.company_type',
    },
    {
      id: 5,
      title: 'City',
      width: '10%',
      key: 'company.city',
    },
    {
      id: 6,
      title: 'State',
      width: '10%',
      key: 'company.state',
    },
    {
      id: 7,
      title: 'Country',
      width: '10%',
      key: 'company.country',
    },
  ],
  1: [
    {
      id: 1,
      title: 'Organization ID',
      width: '30%',
      key: 'company.id',
    },
    {
      id: 2,
      title: 'Location ID',
      width: '30%',
      key: 'location.id',
    },
    {
      id: 3,
      title: 'Location Name',
      width: '40%',
      key: 'location.location_name',
    },
  ],
  2: [
    {
      id: 1,
      title: 'Organization ID',
      width: '30%',
      key: 'company.id',
    },
    {
      id: 2,
      title: 'Department ID',
      width: '30%',
      key: 'department.id',
    },
    {
      id: 3,
      title: 'Department Name',
      width: '40%',
      key: 'department.dept_name',
    },
  ],
  3: [
    {
      id: 1,
      title: 'Organization ID',
      width: '50%',
      key: 'company.id',
    },
    {
      id: 2,
      title: 'State',
      width: '50%',
      key: 'state',
    },
  ],
  4: [
    {
      id: 1,
      title: 'Organization ID',
      width: '50%',
      key: 'company.id',
    },
    {
      id: 2,
      title: 'City',
      width: '50%',
      key: 'city',
    },
  ],
};

export const coachAssignmentsColumns = [
  {
    id: 1,
    title: 'Organization ID',
    width: '15%',
  },
  {
    id: 2,
    title: 'Organization Name',
    width: '15%',
  },
  {
    id: 3,
    title: 'City',
    width: '15%',
  },
  {
    id: 4,
    title: 'State',
    width: '15%',
  },
  {
    id: 5,
    title: 'Country',
    width: '15%',
  },
  {
    id: 6,
    title: 'Coach',
    width: '15%',
  },
  {
    id: 7,
    title: 'Action',
    width: '10%',
  },
];

export const globalCoachOrganizationsColumns = [
  {
    id: 1,
    title: 'Organization ID',
    width: '15%',
  },
  {
    id: 2,
    title: 'Organization Name',
    width: '25%',
  },
  {
    id: 3,
    title: 'City',
    width: '10%',
  },
  {
    id: 4,
    title: 'State',
    width: '10%',
  },
  {
    id: 5,
    title: 'Country',
    width: '15%',
  },
  {
    id: 6,
    title: 'My Plan Order',
    width: '15%',
  },
  {
    id: 7,
    title: 'Actions',
    width: '10%',
  },
];

export const coachesColumns = [
  {
    id: 1,
    title: 'Name',
    width: '20%',
  },
  {
    id: 2,
    title: 'Username',
    width: '20%',
  },
  {
    id: 3,
    title: 'Communication Type',
    width: '20%',
  },
  {
    id: 4,
    title: 'User View',
    width: '20%',
    align: 'center',
  },
  {
    id: 5,
    title: 'Status',
    align: 'center',
    width: '10%',
  },
  {
    id: 6,
    title: 'Action',
    width: '10%',
  },
];

export const eventAttendanceColumns = [
  {
    id: 1,
    title: 'Event Name',
    width: '25%',
  },
  {
    id: 2,
    title: 'Event Attend',
    align: 'center',
    width: '25%',
  },
  {
    id: 3,
    title: 'Event Status',
    align: 'center',
    width: '25%',
  },
  {
    id: 4,
    title: 'Event Action',
    align: 'center',
    width: '25%',
  },
];

export const biometricsColumns = [
  {
    id: 1,
    title: 'BMI',
    minWidth: 150,
  },
  {
    id: 2,
    title: 'Blood Pressure',
    minWidth: 230,
  },
  {
    id: 3,
    title: 'Glucose',
    minWidth: 150,
  },
  {
    id: 4,
    title: 'ALC Levels',
    minWidth: 150,
  },
  {
    id: 5,
    title: 'Total Cholesterol',
    minWidth: 165,
  },
  {
    id: 6,
    title: 'HDL',
    minWidth: 150,
  },
  {
    id: 7,
    title: 'LDL',
    minWidth: 150,
  },
  {
    id: 8,
    title: 'Triglycerides',
    minWidth: 150,
  },
  {
    id: 9,
    title: 'Waist',
    minWidth: 150,
  },
  {
    id: 10,
    title: 'Entered By',
    minWidth: 150,
  },
  {
    id: 11,
    title: 'Created',
    width: '10%',
    minWidth: 130,
  },
  {
    id: 12,
    title: 'Actions',
    minWidth: 110,
  },
];

export const globalCoachUsersColumns = [
  {
    id: 1,
    title: 'Sr. No.',
    width: '10%',
  },
  {
    id: 2,
    title: 'Name',
    width: '20%',
  },
  {
    id: 3,
    title: 'User ID',
    width: '15%',
  },
  {
    id: 4,
    title: 'Company Name',
    width: '20%',
  },
  {
    id: 5,
    title: 'Email',
    width: '15%',
  },
  {
    id: 6,
    title: 'Username',
    width: '15%',
  },
  {
    id: 7,
    title: 'Actions',
    width: '20%',
  },
];

export const coachDetailsColumns = [
  {
    id: 1,
    title: 'Coach Name',
    width: '15%',
  },
  {
    id: 2,
    title: 'Organization Name',
    width: '15%',
  },
  {
    id: 3,
    title: 'Department',
    width: '15%',
  },
  {
    id: 4,
    title: 'Location',
    width: '15%',
  },
  {
    id: 5,
    title: 'City',
    width: '15%',
  },
  {
    id: 6,
    title: 'State',
    width: '15%',
  },
  {
    id: 7,
    title: 'Country',
    width: '15%',
  },
  {
    id: 8,
    title: 'Action',
    width: '10%',
  },
];

export const coachAssessmentsColumns = [
  {
    id: 1,
    title: 'Organization Name',
    width: '25%',
  },
  {
    id: 2,
    title: 'Department',
    width: '15%',
  },
  {
    id: 3,
    title: 'Location',
    width: '15%',
  },
  {
    id: 4,
    title: 'City',
    width: '15%',
  },
  {
    id: 5,
    title: 'State',
    width: '15%',
  },
  {
    id: 6,
    title: 'Country',
    width: '15%',
  },
];

export const cardDetailColumns = [
  {
    id: 1,
    title: 'Card Name',
    width: '45%',
  },
  {
    id: 2,
    title: 'Order number',
    align: 'center',
    width: '15%',
  },
  {
    id: 3,
    title: 'Total Squares',
    align: 'center',
    width: '15%',
  },
  {
    id: 4,
    title: 'Status',
    align: 'center',
    width: '10%',
  },
  {
    id: 5,
    title: 'Actions',
    width: '15%',
  },
];

export const squareDetailColumns = [
  {
    id: 1,
    title: 'Square Logo',
    width: '15%',
  },
  {
    id: 2,
    title: 'Square Name',
    width: '30%',
  },
  {
    id: 3,
    title: 'Card Name',
    width: '20%',
  },
  {
    id: 4,
    title: 'Square Order',
    align: 'center',
    width: '15%',
  },
  {
    id: 5,
    title: 'Status',
    align: 'center',
    width: '10%',
  },
  {
    id: 6,
    title: 'Actions',
    width: '10%',
  },
];

export const challengeActivitiesListColumns = [
  {
    id: 1,
    title: 'Activity Name',
    width: '80%',
  },
  {
    id: 2,
    title: 'Actions',
    width: '20%',
  },
];

export const activeChallengesListColumns = [
  {
    id: 1,
    title: 'Organization Name',
    width: '20%',
  },
  {
    id: 2,
    title: 'Challenge Name',
    width: '20%',
  },
  {
    id: 3,
    title: 'Schedule Challenge Name',
    width: '20%',
  },
  {
    id: 4,
    title: 'Start Date',
    minWidth: 130,
  },
  {
    id: 5,
    title: 'End Date',
    minWidth: 130,
  },
  {
    id: 6,
    title: 'Status',
    align: 'center',
    width: '10%',
  },
  {
    id: 7,
    title: 'Actions',
    width: '10%',
  },
];

export const challengesListColumns = [
  {
    id: 1,
    title: 'Challenge Name',
    width: '80%',
  },
  {
    id: 2,
    title: 'Actions',
    width: '20%',
  },
];

export const healthyHabitChallengesListColumns = [
  {
    id: 1,
    title: 'Challenge Name',
    width: '40%',
  },
  {
    id: 2,
    title: 'Challenge Type',
    width: '20%',
  },
  {
    id: 3,
    title: 'Actions',
    width: '20%',
  },
];

export const biometricResultChallengesListColumns = [
  {
    id: 1,
    title: 'Challenge Name',
    width: '40%',
  },
  {
    id: 2,
    title: 'Challenge Type',
    width: '20%',
  },
  {
    id: 3,
    title: 'Actions',
    width: '20%',
  },
];

export const activityChallengesListColumns = [
  {
    id: 1,
    title: 'Challenge Name',
    width: '40%',
  },
  {
    id: 2,
    title: 'Challenge Type',
    width: '20%',
  },
  {
    id: 3,
    title: 'Actions',
    width: '20%',
  },
];

export const quizCategoryColumns = [
  {
    id: 1,
    title: 'ID',
    width: '10%',
  },
  {
    id: 2,
    title: 'Category Name',
    width: '35%',
  },
  {
    id: 3,
    title: 'Category Type',
    width: '35%',
  },
  {
    id: 4,
    title: 'Status',
    align: 'center',
    width: '10%',
  },
  {
    id: 5,
    title: 'Actions',
    width: '10%',
  },
];

export const quizListColumns = [
  {
    id: 1,
    title: 'Quiz Name',
    width: '70%',
  },
  {
    id: 2,
    title: '',
    width: '10%',
  },
  {
    id: 3,
    title: 'Actions',
    width: '15%',
  },
  {
    id: 4,
    width: '5%',
  },
];

export const quizSchedulingColumns = [
  {
    id: 1,
    title: 'Quiz Name',
    width: '40%',
  },
  {
    id: 2,
    title: 'Organization Name',
    width: '40%',
  },
  {
    id: 3,
    title: 'Status',
    align: 'center',
    width: '10%',
  },
  {
    id: 4,
    title: 'Actions',
    width: '10%',
  },
];

export const assignWebinarQuizColumns = [
  {
    id: 1,
    title: 'ID',
    width: '20%',
  },
  {
    id: 2,
    title: 'Assigned Organization',
    width: '70%',
  },
  {
    id: 3,
    title: 'Actions',
    width: '10%',
  },
];

export const quizSectionsColumns = [
  {
    id: 1,
    title: 'Section Name',
    width: '80%',
  },
  {
    id: 2,
    title: 'Actions',
    width: '20%',
  },
];

export const quizQuestionsColumns = [
  {
    id: 1,
    title: 'Question',
    width: '40%',
  },
  {
    id: 2,
    title: 'Quiz',
    width: '40%',
  },
  {
    id: 3,
    title: 'Status',
    align: 'center',
    width: '15%',
  },
  {
    id: 5,
    title: 'Actions',
    width: '15%',
  },
];

export const webinarsColumns = [
  {
    id: 1,
    title: 'ID',
    width: '10%',
  },
  {
    id: 2,
    title: 'Title',
    width: '45%',
  },
  {
    id: 3,
    title: 'Watch Video',
    align: 'center',
    width: '10%',
  },
  {
    id: 4,
    title: '',
    width: '25%',
  },
  {
    id: 5,
    title: 'Actions',
    width: '10%',
  },
];

export const eventListColumns = [
  {
    id: 1,
    title: 'Organization Name',
    width: '25%',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ROLE.GLOBAL_COACH,
    ],
  },
  {
    id: 2,
    title: 'Event Name',
    width: '20%',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ROLE.GLOBAL_COACH,
    ],
  },
  {
    id: 3,
    title: 'Users Unregistered',
    align: 'center',
    width: '15%',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ROLE.GLOBAL_COACH,
    ],
  },
  {
    id: 4,
    title: 'Timeslots',
    align: 'center',
    width: '15%',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ROLE.GLOBAL_COACH,
    ],
  },
  {
    id: 5,
    title: 'Chat',
    align: 'center',
    width: '10%',
    authorized: [ROLE.GLOBAL_COACH],
  },
  {
    id: 6,
    title: 'Status',
    align: 'center',
    width: '10%',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ROLE.GLOBAL_COACH,
    ],
  },
  {
    id: 7,
    title: 'Actions',
    width: '15%',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ROLE.GLOBAL_COACH,
    ],
  },
];

export const formInstructionsColumns = [
  {
    id: 1,
    title: 'Organization ID',
    minWidth: 150,
  },
  {
    id: 2,
    title: 'Organization Name',
    minWidth: 250,
  },
  {
    id: 3,
    title: 'Physician Form',
    align: 'center',
  },
  {
    id: 4,
    title: 'Dental Visit Form',
    align: 'center',
  },
  {
    id: 5,
    title: 'Optometry Visit Form',
    align: 'center',
  },
  {
    id: 6,
    title: 'Tobacco Affidavit Form',
    align: 'center',
  },
  {
    id: 7,
    title: 'Actions',
  },
];

export const communicationCampaignsColumns = [
  {
    id: 1,
    title: 'Sr.No',
  },
  {
    id: 2,
    title: 'Campaign Name',
  },
  {
    id: 3,
    title: 'Recipient',
  },
  {
    id: 4,
    title: 'Group Name',
  },
  {
    id: 5,
    title: 'Status',
  },
  {
    id: 6,
    title: 'Created By',
  },
  {
    id: 7,
    title: 'Actions',
  },
];

export const templatesColumns = [
  {
    id: 1,
    title: 'Sr.No',
  },
  {
    id: 2,
    title: 'Title',
  },
  {
    id: 3,
    title: 'Type',
  },
  {
    id: 4,
    title: 'Template Type',
  },
  {
    id: 5,
    title: 'Created By',
  },
  {
    id: 6,
    title: 'Status',
    align: 'center',
  },
  {
    id: 7,
    title: 'Actions',
  },
];

export const mailingGroupsColumns = [
  {
    id: 1,
    title: 'Sr.No',
  },
  {
    id: 2,
    title: 'Group Name',
  },
  {
    id: 3,
    title: 'Status',
    align: 'center',
  },
  {
    id: 4,
    title: 'Actions',
  },
];

export const assetsColumns = [
  {
    id: 1,
    title: 'Image',
  },
  {
    id: 2,
    title: 'Name',
  },
  {
    id: 3,
    title: 'Uploaded Date',
  },
  {
    id: 4,
    title: 'Actions',
  },
];

export const plansColumns = [
  {
    id: 1,
    title: 'Plans Name',
    width: '30%',
  },
  {
    id: 2,
    title: 'Global Coach Name',
    minWidth: '30%',
  },
  {
    id: 3,
    title: 'Icon',
    width: '10%',
  },
  {
    id: 4,
    title: 'Status',
    align: 'center',
    width: '10%',
  },
  {
    id: 5,
    title: 'Actions',
    width: '20%',
  },
];

export const blocksColumns = [
  {
    id: 1,
    title: 'Order',
    width: '10%',
  },
  {
    id: 2,
    title: 'Block Name',
    width: '40%',
  },
  {
    id: 3,
    title: 'Icon',
    width: '20%',
  },
  {
    id: 4,
    title: 'Status',
    align: 'center',
    width: '10%',
  },
  {
    id: 5,
    title: 'Actions',
    width: '20%',
  },
];

export const changeBlocksOrderColumns = [
  {
    id: 1,
    width: '5%',
  },
  {
    id: 2,
    title: 'Order',
    width: '30%',
  },
  {
    id: 3,
    title: 'Block Name',
    width: '40%',
  },
  {
    id: 4,
    title: 'Icon',
    width: '25%',
  },
];

export const blockActivitiesColumns = [
  {
    id: 1,
    title: 'Order',
    width: '10%',
  },
  {
    id: 2,
    title: 'Activities Name',
    width: '40%',
  },
  {
    id: 3,
    title: 'Icon',
    width: '10%',
  },
  {
    id: 4,
    title: 'Days',
    width: '10%',
  },
  {
    id: 5,
    title: 'Org Specific',
    width: '10%',
  },
  {
    id: 6,
    title: 'Status',
    align: 'center',
    width: '10%',
  },
  {
    id: 7,
    title: 'Actions',
    width: '10%',
  },
];

export const changeBlockActivitiesOrderColumns = [
  {
    id: 1,
    width: '5%',
  },
  {
    id: 2,
    title: 'Order',
    width: '10%',
  },
  {
    id: 3,
    title: 'Activities Name',
    width: '40%',
  },
  {
    id: 4,
    title: 'Icon',
    width: '15%',
  },
  {
    id: 5,
    title: 'Days',
    width: '15%',
  },
  {
    id: 6,
    title: 'Org Specific',
    width: '15%',
  },
];

export const businessRulesColumns = [
  {
    id: 1,
    title: 'Name',
    width: '30%',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ROLE.GLOBAL_COACH,
    ],
  },
  {
    id: 2,
    title: 'Global Coach Name',
    width: '20%',
    authorized: [ROLE.SUPER_ADMIN, ROLE.CLIENT_ENGAGEMENT_MANAGER],
  },
  {
    id: 3,
    title: 'Type',
    width: '20%',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ROLE.GLOBAL_COACH,
    ],
  },
  {
    id: 4,
    title: 'Module',
    width: '15%',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ROLE.GLOBAL_COACH,
    ],
  },
  {
    id: 5,
    title: 'Activity Name',
    width: '15%',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ROLE.GLOBAL_COACH,
    ],
  },
  {
    id: 6,
    title: 'Status',
    align: 'center',
    width: '10%',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ROLE.GLOBAL_COACH,
    ],
  },
  {
    id: 7,
    title: 'Actions',
    width: '10%',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ROLE.GLOBAL_COACH,
    ],
  },
];

export const managerOrganizationColumns = [
  {
    id: 1,
    title: 'Organization ID',
    width: '15%',
  },
  {
    id: 2,
    title: 'Organization Name',
    width: '30%',
  },
  {
    id: 3,
    title: 'City',
    width: '15%',
  },
  {
    id: 4,
    title: 'State',
    width: '15%',
  },
  {
    id: 5,
    title: 'Country',
    width: '15%',
  },
  {
    id: 6,
    title: 'Actions',
    width: '10%',
  },
];

export const assignmentColumns = [
  {
    id: 1,
    title: 'Assign Plan Assignment Name',
    width: '40%',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ROLE.GLOBAL_COACH,
    ],
  },
  {
    id: 2,
    title: 'Name',
    width: '25%',
    authorized: [ROLE.SUPER_ADMIN, ROLE.CLIENT_ENGAGEMENT_MANAGER],
  },
  {
    id: 3,
    title: 'Custom Plan Name',
    width: '25%',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ROLE.GLOBAL_COACH,
    ],
  },
  {
    id: 4,
    title: 'Actions',
    width: '10%',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ROLE.GLOBAL_COACH,
    ],
  },
];

export const allAssignedPlansColumns = [
  {
    id: 1,
    title: 'Plan Name',
    width: '50%',
  },
  {
    id: 3,
    title: 'Based On',
    width: '30%',
  },
  {
    id: 4,
    title: 'Is display Block',
    align: 'center',
    width: '10%',
  },
  {
    id: 5,
    title: 'Action',
    align: 'center',
    width: '10%',
  },
];

export const assignBusinessRuleColumns = [
  {
    id: 1,
    title: 'Assigned Business Rule Name',
    width: '70%',
  },
  {
    id: 2,
    title: 'Option Type',
    width: '80%',
  },
  {
    id: 3,
    title: 'Actions',
    width: '10%',
  },
];

export const defaultDescriptionColumns = [
  {
    id: 1,
    title: 'Organization',
    width: '40%',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ROLE.GLOBAL_COACH,
    ],
  },
  {
    id: 2,
    title: 'Global Coach Name',
    width: '20%',
    authorized: [ROLE.SUPER_ADMIN, ROLE.CLIENT_ENGAGEMENT_MANAGER],
  },
  {
    id: 3,
    title: 'Module',
    width: '30%',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ROLE.GLOBAL_COACH,
    ],
  },
  {
    id: 4,
    title: 'Status',
    align: 'center',
    width: '10%',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ROLE.GLOBAL_COACH,
    ],
  },
  {
    id: 5,
    title: 'Actions',
    width: '10%',
    authorized: [
      ROLE.SUPER_ADMIN,
      ROLE.GLOBAL_CLIENT_ENGAGEMENT_MANAGER,
      ROLE.CLIENT_ENGAGEMENT_MANAGER,
      ROLE.GLOBAL_COACH,
    ],
  },
];

export const completionsListColumns = [
  {
    id: 1,
    title: 'User Code',
    width: '15%',
  },
  {
    id: 2,
    title: 'Username',
    width: '25%',
  },
  {
    id: 3,
    title: 'Name',
    width: '25%',
  },
  {
    id: 4,
    title: 'Organization Name',
    width: '25%',
  },
  {
    id: 5,
    title: 'Action',
    width: '10%',
  },
];

export const completionsListViewColumns = [
  {
    id: 1,
    title: 'Plan Name',
    width: '25%',
  },
  {
    id: 2,
    title: 'Block Name',
    width: '25%',
  },
  {
    id: 3,
    title: 'Activity Name',
    width: '25%',
  },
  {
    id: 4,
    title: 'Completed Date',
    width: '15%',
  },
  {
    id: 5,
    title: 'Action',
    width: '10%',
  },
];

export const activityApprovalColumns = [
  {
    id: 1,
    title: 'User Code',
    minWidth: 200,
  },
  {
    id: 2,
    title: 'Username',
    minWidth: 200,
  },
  {
    id: 3,
    title: 'Name',
    minWidth: 200,
  },
  {
    id: 4,
    title: 'Plan Name',
    minWidth: 200,
  },
  {
    id: 5,
    title: 'Block Name',
    minWidth: 200,
  },
  {
    id: 6,
    title: 'Activity Name',
    minWidth: 200,
  },
  {
    id: 7,
    title: 'Upload Date',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 8,
    title: 'Status',
    minWidth: 150,
  },
  {
    id: 9,
    title: 'Actions',
    minWidth: 100,
  },
];

export const globalDataManagerOrganizationsColumns = [
  {
    id: 1,
    title: 'Organization ID',
    width: '15%',
  },
  {
    id: 2,
    title: 'Organization Name',
    width: '30%',
  },
  {
    id: 3,
    title: 'City',
    width: '15%',
  },
  {
    id: 4,
    title: 'State',
    width: '15%',
  },
  {
    id: 5,
    title: 'Country',
    width: '15%',
  },
  {
    id: 6,
    title: 'Actions',
    width: '10%',
  },
];

export const globalDataManagerUsersColumns = [
  {
    id: 1,
    title: 'checkbox',
    minWidth: 50,
  },
  {
    id: 2,
    title: 'ID',
    minWidth: 100,
  },
  {
    id: 3,
    title: 'Title',
    minWidth: 200,
  },
  {
    id: 4,
    title: 'Name',
    minWidth: 200,
  },
  {
    id: 5,
    title: 'Activities',
    minWidth: 200,
  },
  {
    id: 6,
    title: 'Activity Completion Date',
    minWidth: 100,
  },
  {
    id: 7,
    title: 'Submitted Date',
    minWidth: 100,
  },
  {
    id: 8,
    title: 'Attachment',
    minWidth: 250,
  },
  {
    id: 9,
    title: 'Approval',
    minWidth: 150,
  },
  {
    id: 10,
    title: 'Comment',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 11,
    title: 'Status',
    minWidth: 100,
  },
  {
    id: 12,
    title: 'Actions',
    minWidth: 110,
  },
];

export const dataManagerReviewColumns = [
  {
    id: 1,
    title: 'ID',
    minWidth: 100,
  },
  {
    id: 2,
    title: 'Client Name',
    minWidth: 200,
  },
  {
    id: 3,
    title: 'Name',
    minWidth: 200,
  },
  {
    id: 4,
    title: 'Form',
    minWidth: 200,
  },
  {
    id: 5,
    title: 'Submitted Date',
    minWidth: 165,
  },
  {
    id: 6,
    title: 'Status',
    minWidth: 135,
  },
  {
    id: 7,
    title: 'Download',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 8,
    title: 'Action',
    minWidth: 110,
  },
  {
    id: 9,
    title: 'Enter Data',
    minWidth: 110,
  },
];

export const dataManagerSubmittedFormColumns = [
  {
    id: 1,
    title: 'Name',
    width: '40%',
  },
  {
    id: 2,
    title: 'Completed Date',
    width: '30%',
  },
  {
    id: 3,
    title: 'Form Type',
    width: '30%',
  },
];

export const dataManagerUsersColumns = [
  {
    id: 1,
    title: 'ID',
    minWidth: 100,
  },
  {
    id: 2,
    title: 'Name',
    minWidth: 200,
  },
  {
    id: 3,
    title: 'Form',
    minWidth: 200,
  },
  {
    id: 4,
    title: 'Submitted Date',
    minWidth: 100,
  },
  {
    id: 5,
    title: 'Status',
    minWidth: 135,
  },
  {
    id: 6,
    title: 'Comments',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 7,
    title: 'Download',
    align: 'center',
    minWidth: 100,
  },
  {
    id: 8,
    title: 'Action',
    minWidth: 110,
  },
  {
    id: 9,
    title: 'Enter Data',
    minWidth: 135,
  },
];

export const campaignActivitiesDetailsColumns = [
  {
    id: 1,
    title: 'Activity Name',
    minWidth: 350,
  },
  {
    id: 2,
    title: 'Category Name',
    minWidth: 350,
  },
  {
    id: 3,
    title: 'Qty',
    minWidth: 150,
  },
  {
    id: 4,
    title: 'Required by User?',
    minWidth: 150,
  },
  {
    id: 5,
    title: 'Required by Spouse?',
    minWidth: 165,
  },
  {
    id: 6,
    title: 'Frequency',
    minWidth: 150,
  },
  {
    id: 7,
    title: 'Max Frequency to Earn Points',
    minWidth: 150,
  },
  {
    id: 8,
    title: 'Steps',
    minWidth: 150,
  },
  {
    id: 9,
    title: 'Points for Each',
    minWidth: 150,
  },
  {
    id: 10,
    title: 'Max Points Per Campaign',
    minWidth: 150,
  },
  {
    id: 11,
    title: 'Order',
    minWidth: 150,
  },
  {
    id: 12,
    title: 'Minimum Activity Check',
    width: '10%',
    minWidth: 130,
  },
];

export const campaignCategoriesDetailsColumns = [
  {
    id: 1,
    title: 'Category Name',
    minWidth: 350,
  },
  {
    id: 2,
    title: 'Qty',
    minWidth: 150,
  },
  {
    id: 3,
    title: 'Required by User?',
    minWidth: 150,
  },
  {
    id: 4,
    title: 'Required by Spouse?',
    minWidth: 165,
  },
  {
    id: 5,
    title: 'Frequency',
    minWidth: 150,
  },
  {
    id: 6,
    title: 'Max Frequency to Earn Points',
    minWidth: 150,
  },
  {
    id: 7,
    title: 'Points for Each',
    minWidth: 150,
  },
  {
    id: 8,
    title: 'Max Points Per Campaign',
    minWidth: 150,
  },
  {
    id: 9,
    title: 'Order',
    minWidth: 150,
  },
];

export const campaignChallengesDetailsColumns = [
  {
    id: 1,
    title: 'Challenge Name',
    width: '35%',
  },
  {
    id: 2,
    title: 'Required Points',
    width: '35%',
  },
  {
    id: 3,
    title: 'How To Get Rewards',
    width: '30%',
  },
];

export const campaignInsuranceRewardDetailsColumns = [
  {
    id: 1,
    title: 'Insurance Name',
    width: '25%',
  },
  {
    id: 2,
    title: 'User Points',
    width: '15%',
  },
  {
    id: 3,
    title: 'User Amount',
    width: '15%',
  },
  {
    id: 4,
    title: 'Spouse Points',
    width: '15%',
  },
  {
    id: 5,
    title: 'Spouse Amount',
    width: '15%',
  },
  {
    id: 6,
    title: 'No Max Point Limit',
    width: '15%',
  },
];

export const campaignCashRewardDetailsColumns = [
  {
    id: 1,
    title: 'Name',
    width: '25%',
  },
  {
    id: 2,
    title: 'User Points',
    width: '15%',
  },
  {
    id: 3,
    title: 'User Amount',
    width: '15%',
  },
  {
    id: 4,
    title: 'Spouse Points',
    width: '15%',
  },
  {
    id: 5,
    title: 'Spouse Amount',
    width: '15%',
  },
  {
    id: 6,
    title: 'No Max Point Limit',
    width: '15%',
  },
];

export const campaignOtherRewardDetailsColumns = [
  {
    id: 1,
    title: 'Name',
    width: '35%',
  },
  {
    id: 2,
    title: 'Points',
    width: '35%',
  },
  {
    id: 3,
    title: 'No Max Point Limit',
    width: '30%',
  },
];

export const campaignPlanRewardColumns = [
  {
    id: 1,
    title: 'Plan Name',
    minWidth: 200,
  },
  {
    id: 2,
    title: 'Custom Name',
  },
  {
    id: 3,
    title: 'Wellness Plan Savings',
  },
  {
    id: 4,
    title: 'Spouse Savings',
  },
  {
    id: 5,
    title: 'Points Required by User',
  },
  {
    id: 6,
    title: 'Points Required by Spouse',
  },
  {
    id: 7,
    title: 'No Max Limit',
    align: 'center',
  },
  {
    id: 8,
    title: 'Consider Requirements',
    align: 'center',
  },
  {
    id: 9,
    title: 'Order',
  },
];

export const campaignCashRewardColumns = [
  {
    id: 1,
    title: 'Custom Name',
  },
  {
    id: 2,
    title: 'Points Required by User',
  },
  {
    id: 3,
    title: 'Points Required by Spouse',
  },
  {
    id: 4,
    title: 'Cash Amount For User',
  },
  {
    id: 5,
    title: 'Cash Amount For Spouse',
  },
  {
    id: 6,
    title: 'No Max Limit',
    align: 'center',
  },
  {
    id: 7,
    title: 'Consider Requirements',
    align: 'center',
  },
  {
    id: 8,
    title: 'Order',
  },
  {
    id: 9,
    title: 'Action',
  },
];

export const campaignOtherRewardColumns = [
  {
    id: 1,
    title: 'Custom Name',
  },
  {
    id: 2,
    title: 'Points Required',
  },
  {
    id: 3,
    title: 'No Max Limit',
    align: 'center',
  },
  {
    id: 4,
    title: 'Consider Requirements',
    align: 'center',
  },
  {
    id: 5,
    title: 'Order',
  },
  {
    id: 6,
    title: 'Action',
  },
];

export const campaignActivityDatesColumns = [
  {
    id: 1,
    title: 'Activity Types',
    minWidth: 300,
  },
  {
    id: 2,
    title: 'Point Start Date',
    minWidth: 200,
  },
  {
    id: 3,
    title: 'Point Deadline Date',
    minWidth: 200,
  },
  {
    id: 4,
    title: 'Submission Point Deadline Date',
    minWidth: 200,
  },
  {
    id: 5,
    title: 'After Deadline Points',
    minWidth: 200,
  },
];

export const biometricsAllPatientsColumns = [
  {
    id: 1,
    title: 'Full Name',
    minWidth: 250,
  },
  {
    id: 2,
    title: 'Height',
    minWidth: 100,
  },
  {
    id: 3,
    title: 'Weight',
    minWidth: 100,
  },
  {
    id: 4,
    title: 'Blood Pressure',
    minWidth: 200,
  },
  {
    id: 5,
    title: 'A1C',
    minWidth: 100,
  },
  {
    id: 6,
    title: 'HDL',
    minWidth: 100,
  },
  {
    id: 7,
    title: 'LDL',
    minWidth: 100,
  },
  {
    id: 8,
    title: 'Total CHO',
    minWidth: 150,
  },
  {
    id: 9,
    title: 'TG',
    minWidth: 100,
  },
  {
    id: 10,
    title: 'Waist',
    minWidth: 100,
  },
  {
    id: 11,
    title: 'Created',
    minWidth: 150,
  },
  {
    id: 12,
    title: 'Action',
    minWidth: 100,
  },
];

export const viewUserBiometricColumns = [
  {
    id: 1,
    title: 'Height',
    minWidth: 100,
  },
  {
    id: 2,
    title: 'Weight',
    minWidth: 100,
  },
  {
    id: 3,
    title: 'Blood Pressure',
    minWidth: 200,
  },
  {
    id: 4,
    title: 'HDL',
    minWidth: 100,
  },
  {
    id: 5,
    title: 'LDL',
    minWidth: 100,
  },
  {
    id: 6,
    title: 'Total CHO',
    minWidth: 150,
  },
  {
    id: 7,
    title: 'TG',
    minWidth: 100,
  },
  {
    id: 8,
    title: 'Created',
    minWidth: 150,
  },
];

export const dentalVisitsAllPatientsColumns = [
  {
    id: 1,
    title: 'Full Name',
    width: '50%',
  },
  {
    id: 2,
    title: 'Visit',
    width: '25%',
  },
  {
    id: 3,
    title: 'Date',
    width: '25%',
  },
];

export const optometryVisitsAllPatientsColumns = [
  {
    id: 1,
    title: 'Full Name',
    width: '50%',
  },
  {
    id: 2,
    title: 'Visit',
    width: '25%',
  },
  {
    id: 3,
    title: 'Date',
    width: '25%',
  },
];

export const diseasesAllPatientsColumns = [
  {
    id: 1,
    title: 'Full Name',
    width: '25%',
  },
  {
    id: 2,
    title: 'Diseases',
    width: '25%',
  },
  {
    id: 3,
    title: 'Form ID',
    width: '25%',
  },
  {
    id: 3,
    title: 'Date',
    width: '25%',
  },
];
