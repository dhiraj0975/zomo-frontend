// Libraries
import moment from 'moment';
import _size from 'lodash/size';

// Utils
import {
  EMPTY_ARRAY,
  UNDEFINED,
  NULL,
  EMPTY_STRING,
  DATE_FORMATE,
} from '@common/constants/defaults';
import { challengeStatus } from '@common/mocks/challenges';
import { eventCheckList } from '@common/mocks/events';
import { healthCheckupProgramCheckList } from '@common/mocks/healthCheckupProgram';
import { hraCheckList } from '@common/mocks/hraAndEha';

export const cohortReport = (data: any, setValues?: any, checkList?: any) => {
  if (setValues) {
    return {
      organization: data?.organization || NULL,
      department: data?.department || EMPTY_ARRAY,
      location: data?.location || EMPTY_ARRAY,
      campaign: data?.campaign || NULL,
      activities: data?.activities || EMPTY_ARRAY,
      firstFromDate: data?.firstFromDate ? moment(data?.firstFromDate) : NULL,
      firstToDate: data?.firstToDate ? moment(data?.firstToDate) : NULL,
      secondFromDate: data?.secondFromDate
        ? moment(data?.secondFromDate)
        : NULL,
      secondToDate: data?.secondToDate ? moment(data?.secondToDate) : NULL,
      medicalPlan: data?.medicalPlan || hraCheckList?.medicalPlan[0],
      age: data?.age || hraCheckList?.age[0],
      checkList: data?.checkList || checkList,
      terminatedUsers:
        data?.terminatedUsers || hraCheckList?.terminatedUsers[0],
    };
  }
  return {
    organization: data?.organization || UNDEFINED,
    department: data?.department || UNDEFINED,
    location: data?.location || UNDEFINED,
    campaign: data?.campaign || UNDEFINED,
    activities: data?.activities || UNDEFINED,
    firstFromDate: data?.firstFromDate
      ? moment(data?.firstFromDate)
      : UNDEFINED,
    firstToDate: data?.firstToDate ? moment(data?.firstToDate) : UNDEFINED,
    secondFromDate: data?.secondFromDate
      ? moment(data?.secondFromDate)
      : UNDEFINED,
    secondToDate: data?.secondToDate ? moment(data?.secondToDate) : UNDEFINED,
    medicalPlan: data?.medicalPlan || hraCheckList?.medicalPlan[0],
    age: data?.age || hraCheckList?.age[0],
    checkList: data?.checkList || checkList,
    terminatedUsers: data?.terminatedUsers || hraCheckList?.terminatedUsers[0],
  };
};

export const hraDetailsReport = (data: any, setValues?: any) => {
  if (setValues) {
    return {
      organizations: data?.organizations || EMPTY_ARRAY,
      departments: data?.departments || EMPTY_ARRAY,
      locations: data?.locations || EMPTY_ARRAY,
      fromDate: data?.fromDate ? moment(data?.fromDate) : NULL,
      toDate: data?.toDate ? moment(data?.toDate) : NULL,
      terminatedUsers:
        data?.terminatedUsers || hraCheckList?.terminatedUsers[0],
      displayData: data?.displayData || hraCheckList?.displayData[0],
    };
  }
  return {
    organizations: data?.organizations || UNDEFINED,
    departments: data?.departments || UNDEFINED,
    locations: data?.locations || UNDEFINED,
    fromDate: data?.fromDate
      ? moment(data?.fromDate).format(DATE_FORMATE.YYYY_MM_DD)
      : UNDEFINED,
    toDate: data?.toDate
      ? moment(data?.toDate).format(DATE_FORMATE.YYYY_MM_DD)
      : UNDEFINED,
    terminatedUsers: data?.terminatedUsers || hraCheckList?.terminatedUsers[0],
    displayData: data?.displayData || hraCheckList?.displayData[0],
  };
};

export const questionnaireUsersReport = (
  data: any,
  setFieldsForAPI?: boolean
) => {
  if (setFieldsForAPI) {
    return {
      org_id: data?.organization ? `${data?.organization?.id}` : UNDEFINED,
      start_date: data?.fromDate
        ? moment(data?.fromDate).format(DATE_FORMATE.YYYY_MM_DD)
        : UNDEFINED,
      end_date: data?.toDate
        ? moment(data?.toDate).format(DATE_FORMATE.YYYY_MM_DD)
        : UNDEFINED,
    };
  }
  return {
    organization: data?.organization || NULL,
    fromDate: data?.fromDate ? moment(data?.fromDate) : NULL,
    toDate: data?.toDate ? moment(data?.toDate) : NULL,
  };
};

export const emotionalWellBeingReport = (data: any, setValues?: any) => {
  if (setValues) {
    return {
      organization: data?.organization || NULL,
      departments: data?.departments || EMPTY_ARRAY,
      locations: data?.locations || EMPTY_ARRAY,
      fromDate: data?.fromDate ? moment(data?.fromDate) : NULL,
      toDate: data?.toDate ? moment(data?.toDate) : NULL,
      terminatedUsers:
        data?.terminatedUsers || hraCheckList?.terminatedUsers[0],
    };
  }
  return {
    organization: data?.organization || UNDEFINED,
    departments: data?.departments || UNDEFINED,
    locations: data?.locations || UNDEFINED,
    fromDate: data?.fromDate
      ? moment(data?.fromDate).format(DATE_FORMATE.YYYY_MM_DD)
      : UNDEFINED,
    toDate: data?.toDate
      ? moment(data?.toDate).format(DATE_FORMATE.YYYY_MM_DD)
      : UNDEFINED,
    terminatedUsers: data?.terminatedUsers || hraCheckList?.terminatedUsers[0],
  };
};

export const emotionalAggregateReport = (
  data: any,
  setValues?: any,
  checkList?: any
) => {
  if (setValues) {
    return {
      organizations: data?.organizations || NULL,
      onHealthPlan: data?.onHealthPlan || { id: 1, title: 'All' },
      departments: data?.departments || EMPTY_ARRAY,
      locations: data?.locations || EMPTY_ARRAY,
      workCountries: data?.workCountries || EMPTY_ARRAY,
      workStates: data?.workStates || EMPTY_ARRAY,
      workCities: data?.workCities || EMPTY_ARRAY,
      fromDate: data?.fromDate ? moment(data?.fromDate) : NULL,
      toDate: data?.toDate ? moment(data?.toDate) : NULL,
      terminatedUsers:
        data?.terminatedUsers || hraCheckList?.terminatedUsers[0],
      checkList: data?.checkList || checkList,
      reportType: data?.reportType || NULL,
    };
  }
  return {
    organizations: data?.organizations || UNDEFINED,
    onHealthPlan: data?.onHealthPlan || UNDEFINED,
    departments: data?.departments || UNDEFINED,
    locations: data?.locations || UNDEFINED,
    workCountries: data?.workCountries || UNDEFINED,
    workStates: data?.workStates || UNDEFINED,
    workCities: data?.workCities || UNDEFINED,
    fromDate: data?.fromDate
      ? moment(data?.fromDate).format(DATE_FORMATE.YYYY_MM_DD)
      : UNDEFINED,
    toDate: data?.toDate
      ? moment(data?.toDate).format(DATE_FORMATE.YYYY_MM_DD)
      : UNDEFINED,
    terminatedUsers: data?.terminatedUsers || hraCheckList?.terminatedUsers[0],
    checkList: data?.checkList || checkList,
    reportType: data?.reportType || UNDEFINED,
  };
};

export const individualReport = (data: any, setValues?: any) => {
  if (setValues) {
    return {
      searchNumber: data?.searchNumber || EMPTY_STRING,
    };
  }
  return {
    searchNumber: data?.searchNumber || UNDEFINED,
  };
};

export const participationReport = (data: any, setValues?: any) => {
  if (setValues) {
    return {
      organization: data?.organization || NULL,
      department: data?.department || NULL,
      startDate: data?.startDate ? moment(data?.startDate) : NULL,
      endDate: data?.endDate ? moment(data?.endDate) : NULL,
    };
  }
  return {
    organization: data?.organization || UNDEFINED,
    department: data?.department || UNDEFINED,
    startDate: data?.startDate
      ? moment(data?.startDate).format(DATE_FORMATE.YYYY_MM_DD)
      : UNDEFINED,
    endDate: data?.endDate
      ? moment(data?.endDate).format(DATE_FORMATE.YYYY_MM_DD)
      : UNDEFINED,
  };
};

export const aggregateReport = (data: any, setValues?: any) => {
  if (setValues) {
    return {
      organization: data?.organization || NULL,
      department: data?.department || NULL,
      startDate: data?.startDate ? moment(data?.startDate) : NULL,
      endDate: data?.endDate ? moment(data?.endDate) : NULL,
    };
  }
  return {
    organization: data?.organization || UNDEFINED,
    department: data?.department || UNDEFINED,
    startDate: data?.startDate
      ? moment(data?.startDate).format(DATE_FORMATE.YYYY_MM_DD)
      : UNDEFINED,
    endDate: data?.endDate
      ? moment(data?.endDate).format(DATE_FORMATE.YYYY_MM_DD)
      : UNDEFINED,
  };
};

export const engagementReport = (data: any, setValues?: any) => {
  if (setValues) {
    return {
      organizations: data?.organizations || EMPTY_ARRAY,
      onHealthPlan: data?.onHealthPlan || { id: 1, title: 'All' },
      departments: data?.departments || EMPTY_ARRAY,
      locations: data?.locations || EMPTY_ARRAY,
      workCounties: data?.workCounties || EMPTY_ARRAY,
      workStates: data?.workStates || EMPTY_ARRAY,
      workCities: data?.workCities || EMPTY_ARRAY,
      terminatedUsers:
        data?.terminatedUsers ||
        healthCheckupProgramCheckList?.report?.terminatedUsers[0],
      reportType: data?.reportType || NULL,
    };
  }
  return {
    organizations: data?.organizations || UNDEFINED,
    onHealthPlan: data?.onHealthPlan || UNDEFINED,
    departments: data?.departments || UNDEFINED,
    locations: data?.locations || UNDEFINED,
    workCounties: data?.workCounties || UNDEFINED,
    workStates: data?.workStates || UNDEFINED,
    workCities: data?.workCities || UNDEFINED,
    terminatedUsers:
      data?.terminatedUsers ||
      healthCheckupProgramCheckList?.report?.terminatedUsers[0],
    reportType: data?.reportType || UNDEFINED,
  };
};

export const hippaReleaseReport = (data: any, setValues?: any) => {
  if (setValues) {
    return {
      organization: data?.organization || NULL,
      onHealthPlan: data?.onHealthPlan || { id: 1, title: 'All' },
      departments: data?.departments || EMPTY_ARRAY,
      locations: data?.locations || EMPTY_ARRAY,
      workCountries: data?.workCountries || EMPTY_ARRAY,
      workStates: data?.workStates || EMPTY_ARRAY,
      workCities: data?.workCities || EMPTY_ARRAY,
      fromDate: data?.fromDate ? moment(data?.fromDate) : NULL,
      toDate: data?.toDate ? moment(data?.toDate) : NULL,
      terminatedUsers:
        data?.terminatedUsers ||
        healthCheckupProgramCheckList?.report?.terminatedUsers[0],
      reportType: data?.reportType || NULL,
    };
  }
  return {
    organization: data?.organization || UNDEFINED,
    onHealthPlan: data?.onHealthPlan || UNDEFINED,
    departments: data?.departments || UNDEFINED,
    locations: data?.locations || UNDEFINED,
    workCountries: data?.workCountries || UNDEFINED,
    workStates: data?.workStates || UNDEFINED,
    workCities: data?.workCities || UNDEFINED,
    fromDate: data?.fromDate
      ? moment(data?.fromDate).format(DATE_FORMATE.YYYY_MM_DD)
      : UNDEFINED,
    toDate: data?.toDate
      ? moment(data?.toDate).format(DATE_FORMATE.YYYY_MM_DD)
      : UNDEFINED,
    terminatedUsers:
      data?.terminatedUsers ||
      healthCheckupProgramCheckList?.report?.terminatedUsers[0],
    reportType: data?.reportType || UNDEFINED,
  };
};

export const healthAggregateReport = (
  data: any,
  setValues?: any,
  checkList?: any
) => {
  if (setValues) {
    return {
      organizations: data?.organizations || EMPTY_ARRAY,
      onHealthPlan: data?.onHealthPlan || { id: 1, title: 'All' },
      departments: data?.departments || EMPTY_ARRAY,
      locations: data?.locations || EMPTY_ARRAY,
      workCounties: data?.workCounties || EMPTY_ARRAY,
      workStates: data?.workStates || EMPTY_ARRAY,
      workCities: data?.workCities || EMPTY_ARRAY,
      fromDate: data?.fromDate ? moment(data?.fromDate) : NULL,
      toDate: data?.toDate ? moment(data?.toDate) : NULL,
      terminatedUsers:
        data?.terminatedUsers ||
        healthCheckupProgramCheckList?.report?.terminatedUsers[0],
      checkList: data?.checkList || checkList,
      reportType: data?.reportType || NULL,
    };
  }
  return {
    organizations: data?.organizations || UNDEFINED,
    onHealthPlan: data?.onHealthPlan || UNDEFINED,
    departments: data?.departments || UNDEFINED,
    locations: data?.locations || UNDEFINED,
    workCounties: data?.workCounties || UNDEFINED,
    workStates: data?.workStates || UNDEFINED,
    workCities: data?.workCities || UNDEFINED,
    fromDate: data?.fromDate
      ? moment(data?.fromDate).format(DATE_FORMATE.YYYY_MM_DD)
      : UNDEFINED,
    toDate: data?.toDate
      ? moment(data?.toDate).format(DATE_FORMATE.YYYY_MM_DD)
      : UNDEFINED,
    terminatedUsers:
      data?.terminatedUsers ||
      healthCheckupProgramCheckList?.report?.terminatedUsers[0],
    checkList: data?.checkList || checkList,
    reportType: data?.reportType || UNDEFINED,
  };
};

export const affidavitReport = (data: any, setValues?: any) => {
  if (setValues) {
    return {
      organizations: data?.organizations || EMPTY_ARRAY,
      fromDate: data?.fromDate ? moment(data?.fromDate) : NULL,
      toDate: data?.toDate ? moment(data?.toDate) : NULL,
    };
  }
  return {
    organizations: data?.organizations || UNDEFINED,
    fromDate: data?.fromDate
      ? moment(data?.fromDate).format(DATE_FORMATE.YYYY_MM_DD)
      : UNDEFINED,
    toDate: data?.toDate
      ? moment(data?.toDate).format(DATE_FORMATE.YYYY_MM_DD)
      : UNDEFINED,
  };
};

export const physicianTobaccoAffidavitDetailReport = (
  data: any,
  setValues?: any
) => {
  if (setValues) {
    return {
      organizations: data?.organizations || EMPTY_ARRAY,
      fromDate: data?.fromDate ? moment(data?.fromDate) : NULL,
      toDate: data?.toDate ? moment(data?.toDate) : NULL,
    };
  }
  return {
    organizations: data?.organizations || UNDEFINED,
    fromDate: data?.fromDate
      ? moment(data?.fromDate).format(DATE_FORMATE.YYYY_MM_DD)
      : UNDEFINED,
    toDate: data?.toDate
      ? moment(data?.toDate).format(DATE_FORMATE.YYYY_MM_DD)
      : UNDEFINED,
  };
};

export const quizDetailsReport = (data: any, setValues?: any) => {
  if (setValues) {
    return {
      organization: data?.organization || NULL,
      departments: data?.departments || EMPTY_ARRAY,
      locations: data?.locations || EMPTY_ARRAY,
      quiz: data?.quiz || NULL,
      fromDate: data?.fromDate ? moment(data?.fromDate) : NULL,
      toDate: data?.toDate ? moment(data?.toDate) : NULL,
    };
  }
  return {
    organization: data?.organization || UNDEFINED,
    departments: _size(data?.departments) === 0 ? data?.departments : UNDEFINED,
    locations: _size(data?.locations) === 0 ? data?.locations : UNDEFINED,
    quiz: data?.quiz || UNDEFINED,
    fromDate: data?.fromDate
      ? moment(data?.fromDate).format(DATE_FORMATE.YYYY_MM_DD)
      : UNDEFINED,
    toDate: data?.toDate
      ? moment(data?.toDate).format(DATE_FORMATE.YYYY_MM_DD)
      : UNDEFINED,
  };
};

export const challengeDetailsReport = (data: any, setValues?: any) => {
  if (setValues) {
    return {
      organization: data?.organization || NULL,
      departments: data?.departments || EMPTY_ARRAY,
      locations: data?.locations || EMPTY_ARRAY,
      challengeStatus: data?.challengeStatus || challengeStatus[0],
      challengeType: data?.challengeType || NULL,
      challenge: data?.challenge || NULL,
    };
  }
  return {
    organization: data?.organization || UNDEFINED,
    departments: _size(data?.departments) === 0 ? data?.departments : UNDEFINED,
    locations: _size(data?.locations) === 0 ? data?.locations : UNDEFINED,
    challengeStatus:
      data?.challengeStatus?.id !== 'All' ? data?.challengeStatus : UNDEFINED,
    challengeType: data?.challengeType || UNDEFINED,
    challenge: data?.challenge || UNDEFINED,
  };
};

export const eventsReport = (data: any, setValues?: any) => {
  if (setValues) {
    return {
      organizations: data?.organizations || EMPTY_ARRAY,
      eventType: data?.eventType || eventCheckList.eventType[0],
      departments: data?.departments || EMPTY_ARRAY,
      locations: data?.locations || EMPTY_ARRAY,
      events: data?.events || EMPTY_ARRAY,
    };
  }
  return {
    organizations: data?.organizations || UNDEFINED,
    eventType: data?.eventType || eventCheckList.eventType[0],
    departments: data?.departments || UNDEFINED,
    locations: data?.locations || UNDEFINED,
    events: data?.events || UNDEFINED,
  };
};
