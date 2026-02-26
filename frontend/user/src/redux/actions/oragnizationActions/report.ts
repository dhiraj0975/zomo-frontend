import { QueryFnType } from '@/api';
import { UNDEFINED } from '@common/constants/defaults';

export const reportDownloadQuery = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  type: any,
  requestId: boolean
) => {
  let url = '';

  switch (type) {
    case 'billboard':
      url = 'report/billboard-report';
      break;
    case 'login':
      url = 'user/org-login-report';
      break;
    case 'loginagreement':
      url = 'user/org-agreement-report';
      break;
    case 'appdownload':
      url = 'user/org-app-login-report';
      break;
    case 'engagementcomparison':
      url = 'report/engagement-comparison-report';
      break;
    case 'covid19':
      url = 'report/covid-report';
      break;
    case 'quicklink':
      url = 'report/quicklink-report';
      break;
    case 'fitnessvideo':
      url = 'report/fod-report';
      break;
    case 'emotionalwellbeing':
      url = 'report/ewb-report';
      break;
    case 'survey':
      url = 'report/survey-report';
      break;
    case 'activity':
      url = 'report/activity-report';
      break;
    case 'reimbursement':
      url = 'report/reimbursement-report';
      break;
    case 'event':
      url = 'report/event-report';
      break;
    case 'challenge':
      url = '/report/challenge-report';
      break;
    case 'myplan':
      url = '/my-plan/plans/my-plan-report';
      break;
    case 'quiz':
      url = '/report/quiz-report';
      break;
    case 'incentive':
      url = requestId
        ? '/incentive/incentivereports/incentive-report-paginate'
        : '/incentive/incentivereports/create';
      break;
    case 'campaignannual':
      url = '/report/campaign-annual-report';
      break;
    case 'health':
      url = '/report/health-checkup-report';
      break;
    default:
      break;
  }
  return await addUpdateQuery(url, payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const sendRequestCampaignAnnualReport = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('/report/campaign-annual-report', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const automaticReportPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('AutoReportSettings/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const automaticReportPreLoadedContent = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('AutoReportSettings/predata-field', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteAutomaticReport = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('AutoReportSettings/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getOneAutomaticReport = async (
  getOneQuery: QueryFnType,
  payload: any
) => {
  return await getOneQuery('AutoReportSettings/get-one', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const addUpdateAutomaticReport = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  id?: any
) => {
  return await addUpdateQuery(
    id ? 'AutoReportSettings/update' : 'AutoReportSettings/create',
    payload,
    id ? 'put' : UNDEFINED
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const reportDownloadPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery('AutoReportSettings/paginate', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const incentiveReportPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    '/incentive/incentivereports/incentive-report-request-paginate',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const myPlanReportPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    '/my-plan/plans/plan-report-paginate',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const campaignAnnualReportPaginate = async (
  getPaginationQuery: QueryFnType,
  payload: any
) => {
  return await getPaginationQuery(
    '/incentive/incentivereports/annual-report-paginate',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const campaignAnnualReportUpdateDownloadCount = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(
    '/incentive/incentivereports/update-download-count',
    payload
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
