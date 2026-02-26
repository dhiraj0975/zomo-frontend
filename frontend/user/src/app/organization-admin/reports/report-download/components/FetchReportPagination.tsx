import {
  incentiveReportPaginate,
  myPlanReportPaginate,
  campaignAnnualReportPaginate,
} from '@/redux/actions/oragnizationActions/report';

export const FetchReportPagination = async (
  filter: any,
  getPaginationQuery: any,
  payload: any
) => {
  delete payload.report;
  switch (Number(filter?.report)) {
    case 1: // Incentive
      return incentiveReportPaginate(getPaginationQuery, payload);

    case 2: // My Plan
      return myPlanReportPaginate(getPaginationQuery, payload);

    case 20: // Campaign Annual
      return campaignAnnualReportPaginate(getPaginationQuery, payload);

    case 4: // Covid19
    // return covid19ReportPaginate(getPaginationQuery, payload);

    case 5: // Quicklink
    // return quicklinkReportPaginate(getPaginationQuery, payload);

    case 6: // Fitness Video
    // return fitnessVideoReportPaginate(getPaginationQuery, payload);

    case 7: // Billboard
    // return billboardReportPaginate(getPaginationQuery, payload);

    case 8: // Event
    // return eventReportPaginate(getPaginationQuery, payload);

    case 9: // Health
    // return healthReportPaginate(getPaginationQuery, payload);

    case 10: // Activity
    // return activityReportPaginate(getPaginationQuery, payload);

    case 11: // Quiz
    // return quizReportPaginate(getPaginationQuery, payload);

    case 12: // Emotional Wellbeing
    // return emotionalWellbeingReportPaginate(getPaginationQuery, payload);

    case 13: // Survey
    // return surveyReportPaginate(getPaginationQuery, payload);

    case 14: // Engagement Comparison
    // return engagementComparisonReportPaginate(getPaginationQuery, payload);

    case 15: // Reimbursement
    // return reimbursementReportPaginate(getPaginationQuery, payload);

    case 16: // Biometrics
    // return biometricsReportPaginate(getPaginationQuery, payload);

    case 17: // Health Assessment
    default:
      return null; // or fetchAllReports(getPaginationQuery, payload);
  }
};
