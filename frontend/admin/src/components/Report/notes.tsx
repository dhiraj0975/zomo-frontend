// Utils
import { REPORT_TYPE } from '@/components/Report/mockData';

export const infoNotesList: any = {
  [REPORT_TYPE.HCP_AGGREGATE_RESULT]: [
    {
      id: 1,
      note: '<span class="label">Company / All Department Report:</span> To generate report of all departments of selected company [only select company].',
    },
    {
      id: 2,
      note: '<span class="label">Department Report:</span> To generate independent/particular department report [select company and department].',
    },
  ],
  [REPORT_TYPE.HCP_ENGAGEMENT]: [
    {
      id: 1,
      note: '<span class="label">Single/ Engagement Report:</span> To generate report for single Organization, Department, Location, Country, State and City ; Select only single value from above fields.',
    },
    {
      id: 2,
      note: '<span class="label">Multiple/ Engagement Report:</span> To generate report for Multiple Organization, Department, Location, Country, State and Date; Select Multiple choice values from above fields.',
    },
  ],
  [REPORT_TYPE.HCP_HEALTH]: [
    {
      id: 1,
      note: '<span class="label">Single/ Health Aggregate Report:</span> To generate report for single Organization, Department, Location, Country, State and City ; Select only single value from above fields.',
    },
    {
      id: 2,
      note: '<span class="label">Multiple/ Health Aggregate Report:</span> To generate report for Multiple Organization, Department, Location, Country, State and Date; Select Multiple choice values from above fields.',
    },
  ],
  [REPORT_TYPE.HCP_HIPPA_RELEASE]: [
    {
      id: 1,
      note: '<span class="label">Single/ HIPAA Release Report:</span> To generate report for single Organization, Department, Location, Country, State and City ; Select only single value from above fields.',
    },
    {
      id: 2,
      note: '<span class="label">Multiple/ HIPAA Release Report:</span> To generate report for Multiple Organization, Department, Location, Country, State and Date; Select Multiple choice values from above fields.',
    },
  ],
  [REPORT_TYPE.HCP_INDIVIDUAL]: [
    {
      id: 1,
      note: '<span class="label">Search By:</span> Enter keyword like First Name, Last Name, Username, Email, Company Name, Departement Name, Location, City, State, Zip.',
    },
  ],
  [REPORT_TYPE.HCP_PARTICIPATION]: [
    {
      id: 1,
      note: '<span class="label">Company / All Department Report:</span> To generate report of all departments of selected company [only select company].',
    },
    {
      id: 2,
      note: '<span class="label">Department Report:</span> To generate independent/particular department report [select company and department].',
    },
  ],
  [REPORT_TYPE.HRA_RESET]: [
    {
      id: 1,
      note: 'To Reset HRA for Users of Single Organization, Department, Location; Select only single value from above fields.',
    },
    {
      id: 2,
      note: 'To Reset HRA for Users of Multiple Organization, Department, Location; Select Multiple choice values from above fields.',
    },
    {
      id: 3,
      note: 'Above filter would only Show and Reset HRA for Users those have completed HRA Assessments section.',
    },
  ],
};

export const notesList: any = {
  [REPORT_TYPE.INCENTIVE]: [
    {
      id: 1,
      note: 'MR : Met Requirements?',
    },
    {
      id: 2,
      note: 'TP : Total Points.',
    },
  ],
  [REPORT_TYPE.HCP_QUESTIONNAIRE_USERS]: [
    {
      id: 1,
      note: 'WPN : Work Phone Number.',
    },
    {
      id: 2,
      note: 'HPN : Home Phone Number.',
    },
    {
      id: 3,
      note: 'Date : Submission Date.',
    },
    {
      id: 4,
      note: 'Action View : View Detail Of User Login Form.',
    },
    {
      id: 5,
      note: 'Action Remove : Remove Detail Of User Login Form.',
    },
  ],
  [REPORT_TYPE.HCP_PARTICIPATION]: [
    {
      id: 1,
      note: 'ARM : All Requirements Met?',
    },
    {
      id: 2,
      note: 'PFCS : Physician Form Completion Status. :::: PFCD : Physician Form Completion Date.',
    },
    {
      id: 3,
      note: 'DVCS : Dental Visit Completion Status. :::: DVCD : Dental Visit Completion Date.',
    },
    {
      id: 4,
      note: 'OVCS : Optometrist Visit Completion Status. :::: OVCD : Optometrist Visit Completion Date.',
    },
    {
      id: 5,
      note: 'TACS : Tobacco Affidavit Completion Status. :::: TACD : Tobacco Affidavit Completion Date',
    },
  ],
  [REPORT_TYPE.HCP_PHYSICIAN_TOBACCO_AFFIDAVIT_DETAIL]: [
    {
      id: 1,
      note: 'WPN : Work Phone Number.',
    },
    {
      id: 2,
      note: 'HPN : Home Phone Number.',
    },
    {
      id: 3,
      note: 'TAA : Tobacco Affidavit Answer.',
    },
    {
      id: 4,
      note: 'TAAD : Tobacco Affidavit Answer Date.',
    },
    {
      id: 5,
      note: 'TUPTCP : Tobacco user participating in a tobacco cessation program.',
    },
  ],
  [REPORT_TYPE.HCP_TOBACCO_AFFIDAVIT]: [
    {
      id: 1,
      note: 'WPN : Work Phone Number.',
    },
    {
      id: 2,
      note: 'HPN : Home Phone Number.',
    },
    {
      id: 3,
      note: 'TAA : Tobacco Affidavit Answer.',
    },
    {
      id: 4,
      note: 'TAAD : Tobacco Affidavit Answer Date.',
    },
    {
      id: 5,
      note: 'TUPTCP : Tobacco user participating in a tobacco cessation program.',
    },
  ],
};
