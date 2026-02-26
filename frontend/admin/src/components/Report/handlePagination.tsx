// Libraries
import moment from 'moment';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import _find from 'lodash/find';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';
import _reduce from 'lodash/reduce';
import _size from 'lodash/size';
import _get from 'lodash/get';
import _transform from 'lodash/transform';
import _split from 'lodash/split';
import _trim from 'lodash/trim';

// Utils
import { REPORT_TYPE } from '@/components/Report/mockData';
import {
  FREQUENCY_TYPE,
  DATE_FORMATE,
  EMPTY_STRING,
  EMPTY_ARRAY,
  TIME_FORMATE,
  MONTH_SLOT_TYPE,
  DAYS_TYPE,
  MONTH_TYPE,
  UNDEFINED,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import {
  getMultipleSelectBoxIds,
  convertStringToArray,
  numberOfDays,
  setDefaultCheckList,
} from '@common/helpers/defaults';
import {
  setDatePickerFormat,
  passDateFormatInRequest,
} from '@common/helpers/date';
import { reportModuleCheckList } from '@common/mocks/reports';
import { eventCheckList } from '@common/mocks/events';

// API
import { endpoints } from '@/api/endpoints';

export const getPaginatedData = async (
  newPage: number,
  filters: any,
  limit: number = LIMIT,
  getPaginationQuery: any
) => {
  const biometricDataSourcesResult = _reduce(
    filters?.biometricDataSource,
    (acc: any, section: any) => {
      const key = section.key;
      acc[key] = section.isChecked ? 1 : 0;
      const checkedIds = _map(
        _filter(section.items || [], { isChecked: true }),
        'id'
      );
      if (checkedIds.length) {
        acc[`source_option_${key.split('_')[0]}`] = checkedIds;
      }
      return acc;
    },
    {}
  );

  const getCustomFields = _transform(
    filters?.customFieldsList,
    (acc: { [key: string]: any }, item: any) => {
      const key = `customField_${item.id}`;
      const value = _get(filters, key);
      if (!_isEmpty(value)) {
        acc[item.id] = value;
      }
    },
    {}
  );

  let setUrl;
  let requestBody;
  switch (filters?.report?.id) {
    case REPORT_TYPE.INCENTIVE:
      setUrl = endpoints?.report?.incentive;
      requestBody = {
        type: filters?.result_type === 2 ? 'create' : 'filter',
        company_id: filters?.organization?.id,
        campaign_id: !filters?.allCampaigns
          ? getMultipleSelectBoxIds(filters?.campaign) || UNDEFINED
          : UNDEFINED,
        on_insurance_plan: filters?.onHealthPlan?.id,
        departments: !filters?.allDepartments
          ? getMultipleSelectBoxIds(filters?.departments) || UNDEFINED
          : UNDEFINED,
        locations: !filters?.allLocations
          ? getMultipleSelectBoxIds(filters?.locations) || UNDEFINED
          : UNDEFINED,
        countrys: !filters?.allCountries
          ? getMultipleSelectBoxIds(filters?.counties) || UNDEFINED
          : UNDEFINED,
        states: !filters?.allStates
          ? getMultipleSelectBoxIds(filters?.states) || UNDEFINED
          : UNDEFINED,
        citys: !filters?.allCities
          ? getMultipleSelectBoxIds(filters?.cities) || UNDEFINED
          : UNDEFINED,
        report_type: filters?.commonReportType?.id || UNDEFINED,
        census_custom_field: !_isEmpty(getCustomFields)
          ? JSON.stringify(getCustomFields)
          : UNDEFINED,
        notification_email: filters?.notificationEmail || UNDEFINED,
        start_date: filters?.fromDate
          ? passDateFormatInRequest(filters?.fromDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        end_date: filters?.toDate
          ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        terminated_users: filters?.terminatedUser?.value,
      };
      break;
    case REPORT_TYPE.MY_PLAN:
      setUrl = endpoints?.report?.myPlan;
      requestBody = {
        user_role: 11,
        type: 'superadmin',
        result_type: filters?.result_type || 1,
        org_id: filters?.organization?.id,
        membership_code: filters?.organization?.code,
        engagement_report: filters?.allPlans
          ? filters?.engagementReport
            ? 1
            : 0
          : UNDEFINED,
        camp_id: !filters?.allPlans
          ? getMultipleSelectBoxIds(filters?.plans) || UNDEFINED
          : '0',
        department: !filters?.allDepartments
          ? getMultipleSelectBoxIds(filters?.departments) || UNDEFINED
          : UNDEFINED,
        location: !filters?.allLocations
          ? getMultipleSelectBoxIds(filters?.locations) || UNDEFINED
          : UNDEFINED,
        country: !filters?.allCountries
          ? getMultipleSelectBoxIds(filters?.counties) || UNDEFINED
          : UNDEFINED,
        state: !filters?.allStates
          ? getMultipleSelectBoxIds(filters?.states) || UNDEFINED
          : UNDEFINED,
        city: !filters?.allCities
          ? getMultipleSelectBoxIds(filters?.cities) || UNDEFINED
          : UNDEFINED,
        start_date_range: filters?.fromDate
          ? passDateFormatInRequest(filters?.fromDate, DATE_FORMATE.YYYY_MM_DD)
          : UNDEFINED,
        end_date_range: filters?.toDate
          ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.YYYY_MM_DD)
          : UNDEFINED,
        notify_email: filters?.notificationEmail || UNDEFINED,
      };
      break;
    case REPORT_TYPE.CHALLENGE:
      setUrl = endpoints?.report?.challenge;
      requestBody = {
        type: 'superadmin',
        result_type: filters?.result_type || 1,
        org_id: filters?.organization?.id,
        membership_code: filters?.organization?.code,
        department_id: !filters?.allDepartments
          ? getMultipleSelectBoxIds(filters?.departments) || UNDEFINED
          : UNDEFINED,
        location_id: !filters?.allLocations
          ? getMultipleSelectBoxIds(filters?.locations) || UNDEFINED
          : UNDEFINED,
        schedule_id: filters?.challenge?.id || UNDEFINED,
        group_id: !filters?.allGroupChallenges
          ? getMultipleSelectBoxIds(filters?.groupChallenge) || UNDEFINED
          : UNDEFINED,
        team_id: !filters?.allTeamChallenges
          ? getMultipleSelectBoxIds(filters?.teamChallenge) || UNDEFINED
          : UNDEFINED,
        filter_by: filters?.filter_by || UNDEFINED,
        show_terminated_users: filters?.terminatedUser?.value,
        search_str: filters?.search_str || UNDEFINED,
      };
      break;
    case REPORT_TYPE.COVID19:
      setUrl = endpoints?.report?.covid;
      requestBody = {
        type: 'superadmin',
        result_type: filters?.result_type || 1,
        org_id: filters?.organization?.id,
        membership_code: filters?.organization?.code,
        department_id: !filters?.allDepartments
          ? !_isEmpty(filters?.departments)
            ? _map(filters?.departments, 'id')
            : UNDEFINED
          : UNDEFINED,
        location_id: !filters?.allLocations
          ? !_isEmpty(filters?.locations)
            ? _map(filters?.locations, 'id')
            : UNDEFINED
          : UNDEFINED,
        country: !filters?.allCountries
          ? !_isEmpty(filters?.counties)
            ? _map(filters?.counties, 'id')
            : UNDEFINED
          : UNDEFINED,
        state: !filters?.allStates
          ? !_isEmpty(filters?.states)
            ? _map(filters?.states, 'id')
            : UNDEFINED
          : UNDEFINED,
        city: !filters?.allCities
          ? !_isEmpty(filters?.cities)
            ? _map(filters?.cities, 'id')
            : UNDEFINED
          : UNDEFINED,
        custom_field: !_isEmpty(getCustomFields)
          ? JSON.stringify(getCustomFields)
          : UNDEFINED,
        rtype: filters?.reportType?.id,
        vaccinated: filters?.areYouVaccinated?.id,
        eligibletowork: filters?.eligibleToComeToWork?.id,
        start_date: filters?.fromDate
          ? passDateFormatInRequest(filters?.fromDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        end_date: filters?.toDate
          ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        show_terminated_users: filters?.terminatedUser?.value,
        search_str: filters?.search_str || UNDEFINED,
      };
      break;
    case REPORT_TYPE.QUICKLINK:
      setUrl = endpoints?.report?.quickLink;
      requestBody = {
        type: 'superadmin',
        result_type: filters?.result_type || 1,
        org_id: filters?.organization?.id,
        membership_code: filters?.organization?.code,
        qld_id: !filters?.allQuickLinks
          ? !_isEmpty(filters?.quickLinks)
            ? _map(filters?.quickLinks, 'id')
            : UNDEFINED
          : UNDEFINED,
        department_id: !filters?.allDepartments
          ? !_isEmpty(filters?.departments)
            ? _map(filters?.departments, 'id')
            : UNDEFINED
          : UNDEFINED,
        location_id: !filters?.allLocations
          ? !_isEmpty(filters?.locations)
            ? _map(filters?.locations, 'id')
            : UNDEFINED
          : UNDEFINED,
        start_date: filters?.fromDate
          ? passDateFormatInRequest(filters?.fromDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        end_date: filters?.toDate
          ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        show_terminated_users: filters?.terminatedUser?.value,
        search_str: filters?.search_str || UNDEFINED,
      };
      break;
    case REPORT_TYPE.FITNESS_VIDEO:
      setUrl = endpoints?.report?.fitnessVideo;
      requestBody = {
        type: 'superadmin',
        result_type: filters?.result_type || 1,
        org_id: filters?.organization?.id,
        membership_code: filters?.organization?.code,
        v_id: !filters?.allVideos
          ? !_isEmpty(filters?.videos)
            ? _map(filters?.videos, 'id')
            : UNDEFINED
          : UNDEFINED,
        department_id: !filters?.allDepartments
          ? !_isEmpty(filters?.departments)
            ? _map(filters?.departments, 'id')
            : UNDEFINED
          : UNDEFINED,
        location_id: !filters?.allLocations
          ? !_isEmpty(filters?.locations)
            ? _map(filters?.locations, 'id')
            : UNDEFINED
          : UNDEFINED,
        start_date: filters?.fromDate
          ? passDateFormatInRequest(filters?.fromDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        end_date: filters?.toDate
          ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        show_terminated_users: filters?.terminatedUser?.value,
        search_str: filters?.search_str || UNDEFINED,
      };
      break;
    case REPORT_TYPE.EVENT:
      setUrl = endpoints?.report?.event;
      requestBody = {
        type: 'superadmin',
        result_type: filters?.result_type || 1,
        org_id: filters?.organization?.id,
        membership_code: filters?.organization?.code,
        event_type: filters?.eventType?.value,
        department_id: !filters?.allDepartments
          ? getMultipleSelectBoxIds(filters?.departments) || UNDEFINED
          : UNDEFINED,
        location_id: !filters?.allLocations
          ? getMultipleSelectBoxIds(filters?.locations) || UNDEFINED
          : UNDEFINED,
        event_id: !filters?.allEvents
          ? getMultipleSelectBoxIds(filters?.events) || UNDEFINED
          : UNDEFINED,
        search_str: filters?.search_str || UNDEFINED,
      };
      break;
    case REPORT_TYPE.QUIZ:
      setUrl = endpoints?.report?.quiz;
      requestBody = {
        type: 'superadmin',
        result_type: filters?.result_type || 1,
        org_id: filters?.organization?.id,
        membership_code: filters?.organization?.code,
        department_id: !filters?.allDepartments
          ? getMultipleSelectBoxIds(filters?.departments) || UNDEFINED
          : UNDEFINED,
        location_id: !filters?.allLocations
          ? getMultipleSelectBoxIds(filters?.locations) || UNDEFINED
          : UNDEFINED,
        quiz_id: filters?.quiz?.id,
        start_date: filters?.fromDate
          ? passDateFormatInRequest(filters?.fromDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        end_date: filters?.toDate
          ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        search_str: filters?.search_str || UNDEFINED,
      };
      break;
    case REPORT_TYPE.EMOTIONAL_WELL_BEING:
      setUrl = endpoints?.report?.emotionalWellBeing;
      requestBody = {
        type: 'superadmin',
        result_type: filters?.result_type || 1,
        org_id: filters?.organization?.id,
        membership_code: filters?.organization?.code,
        departments: !filters?.allDepartments
          ? !_isEmpty(filters?.departments)
            ? _map(filters?.departments, 'id')
            : UNDEFINED
          : UNDEFINED,
        locations: !filters?.allLocations
          ? !_isEmpty(filters?.locations)
            ? _map(filters?.locations, 'id')
            : UNDEFINED
          : UNDEFINED,
        country: !filters?.allCountries
          ? !_isEmpty(filters?.counties)
            ? _map(filters?.counties, 'id')
            : UNDEFINED
          : UNDEFINED,
        state: !filters?.allStates
          ? !_isEmpty(filters?.states)
            ? _map(filters?.states, 'id')
            : UNDEFINED
          : UNDEFINED,
        city: !filters?.allCities
          ? !_isEmpty(filters?.cities)
            ? _map(filters?.cities, 'id')
            : UNDEFINED
          : UNDEFINED,
        start_date: filters?.fromDate
          ? passDateFormatInRequest(filters?.fromDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        end_date: filters?.toDate
          ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        show_terminated_users: filters?.terminatedUser?.value,
        search_str: filters?.search_str || UNDEFINED,
      };
      break;
    case REPORT_TYPE.SURVEY:
      setUrl = endpoints?.report?.survey;
      requestBody = {
        type: 'superadmin',
        result_type: filters?.result_type || 1,
        org_id: filters?.organization?.id,
        membership_code: filters?.organization?.code,
        department_id: !filters?.allDepartments
          ? !_isEmpty(filters?.departments)
            ? _map(filters?.departments, 'id')
            : UNDEFINED
          : UNDEFINED,
        location_id: !filters?.allLocations
          ? !_isEmpty(filters?.locations)
            ? _map(filters?.locations, 'id')
            : UNDEFINED
          : UNDEFINED,
        country: !filters?.allCountries
          ? !_isEmpty(filters?.counties)
            ? _map(filters?.counties, 'id')
            : UNDEFINED
          : UNDEFINED,
        state: !filters?.allStates
          ? !_isEmpty(filters?.states)
            ? _map(filters?.states, 'id')
            : UNDEFINED
          : UNDEFINED,
        city: !filters?.allCities
          ? !_isEmpty(filters?.cities)
            ? _map(filters?.cities, 'id')
            : UNDEFINED
          : UNDEFINED,
        rtype: filters?.reportType?.id,
        start_date: filters?.fromDate
          ? passDateFormatInRequest(filters?.fromDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        end_date: filters?.toDate
          ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        show_terminated_users: filters?.terminatedUser?.value,
        search_str: filters?.search_str || UNDEFINED,
      };
      break;
    case REPORT_TYPE.REIMBURSEMENTS:
      setUrl = endpoints?.report?.reimbursement;
      requestBody = {
        type: 'superadmin',
        result_type: filters?.result_type || 1,
        org_id: filters?.organization?.id,
        membership_code: filters?.organization?.code,
        department_id: !filters?.allDepartments
          ? !_isEmpty(filters?.departments)
            ? _map(filters?.departments, 'id')
            : UNDEFINED
          : UNDEFINED,
        location_id: !filters?.allLocations
          ? !_isEmpty(filters?.locations)
            ? _map(filters?.locations, 'id')
            : UNDEFINED
          : UNDEFINED,
        form_id: filters?.reimbursementForm?.id || UNDEFINED,
        activity_id: filters?.reimbursementType?.id || UNDEFINED,
        start_date: filters?.fromDate
          ? passDateFormatInRequest(filters?.fromDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        end_date: filters?.toDate
          ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        search_str: filters?.search_str || UNDEFINED,
      };
      break;
    case REPORT_TYPE.ANNUAL_COHORT:
      setUrl = endpoints?.report?.campaignAnnual;
      requestBody = {
        org_id: filters?.organization?.id,
      };
      break;
    case REPORT_TYPE.HCP_QUESTIONNAIRE_USERS:
      setUrl = endpoints?.report?.healthCheckupReport?.common;
      requestBody = {
        type: 'questionnaire',
        result_type: filters?.result_type || 1,
        org_id: filters?.organization?.id,
        start_date: filters?.fromDate
          ? passDateFormatInRequest(filters?.fromDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        end_date: filters?.toDate
          ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        search_str: filters?.search_str || UNDEFINED,
      };
      break;
    case REPORT_TYPE.HCP_AGE_GENDER_PREVENTIVE_CARE:
      setUrl = endpoints?.report?.healthCheckupReport?.common;
      requestBody = {
        type: 'agegender',
        result_type: filters?.result_type || 1,
        org_id: _map(filters?.organization, 'id'),
        submission_date: filters?.submissionDate
          ? passDateFormatInRequest(
              filters?.submissionDate,
              DATE_FORMATE.DD_MM_YYYY
            )
          : UNDEFINED,
        show_terminated_users: filters?.terminatedUser?.value,
        search_str: filters?.search_str || UNDEFINED,
      };
      break;
    case REPORT_TYPE.HCP_AGGREGATE_RESULT:
      setUrl = endpoints?.report?.healthCheckupReport?.common;
      requestBody = {
        type: 'aggregate',
        result_type: 2,
        org_id: filters?.organization?.id,
        department_id: !filters?.allDepartments
          ? !_isEmpty(filters?.departments)
            ? _map(filters?.departments, 'id')
            : UNDEFINED
          : UNDEFINED,
        start_date: filters?.fromDate
          ? passDateFormatInRequest(filters?.fromDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        end_date: filters?.toDate
          ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        search_str: filters?.search_str || UNDEFINED,
      };
      break;
    case REPORT_TYPE.HCP_HEALTH:
      setUrl = endpoints?.report?.health;
      requestBody = {
        flag: 2,
        type: 'health_report',
        auto_request: 0,
        result_type: filters?.result_type || 1,
        org_id: _map(filters?.organization, 'id'),
        on_insurance_plan: filters?.onHealthPlan?.id,
        department_id: !filters?.allDepartments
          ? !_isEmpty(filters?.departments)
            ? _map(filters?.departments, 'id')
            : UNDEFINED
          : UNDEFINED,
        location_id: !filters?.allLocations
          ? !_isEmpty(filters?.locations)
            ? _map(filters?.locations, 'id')
            : UNDEFINED
          : UNDEFINED,
        country: !filters?.allCountries
          ? !_isEmpty(filters?.counties)
            ? _map(filters?.counties, 'id')
            : UNDEFINED
          : UNDEFINED,
        state: !filters?.allStates
          ? !_isEmpty(filters?.states)
            ? _map(filters?.states, 'id')
            : UNDEFINED
          : UNDEFINED,
        city: !filters?.allCities
          ? !_isEmpty(filters?.cities)
            ? _map(filters?.cities, 'id')
            : UNDEFINED
          : UNDEFINED,
        start_date: filters?.fromDate
          ? passDateFormatInRequest(filters?.fromDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        end_date: filters?.toDate
          ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        source_option: _map(
          _filter(filters?.dataSource, { isCheck: 1 }),
          'key'
        ),
        show_terminated_users: filters?.terminatedUser?.value,
        search_str: filters?.search_str || UNDEFINED,
      };
      break;
    case REPORT_TYPE.HCP_HIPPA_RELEASE:
      setUrl = endpoints?.report?.healthCheckupReport?.common;
      requestBody = {
        type: 'hippa',
        result_type: filters?.result_type || 1,
        org_id: filters?.organization?.id,
        on_insurance_plan: filters?.onHealthPlan?.id,
        department_id: !filters?.allDepartments
          ? !_isEmpty(filters?.departments)
            ? _map(filters?.departments, 'id')
            : UNDEFINED
          : UNDEFINED,
        location_id: !filters?.allLocations
          ? !_isEmpty(filters?.locations)
            ? _map(filters?.locations, 'id')
            : UNDEFINED
          : UNDEFINED,
        country: !filters?.allCountries
          ? !_isEmpty(filters?.counties)
            ? _map(filters?.counties, 'id')
            : UNDEFINED
          : UNDEFINED,
        state: !filters?.allStates
          ? !_isEmpty(filters?.states)
            ? _map(filters?.states, 'id')
            : UNDEFINED
          : UNDEFINED,
        city: !filters?.allCities
          ? !_isEmpty(filters?.cities)
            ? _map(filters?.cities, 'id')
            : UNDEFINED
          : UNDEFINED,
        start_date: filters?.fromDate
          ? passDateFormatInRequest(filters?.fromDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        end_date: filters?.toDate
          ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        show_terminated_users: filters?.terminatedUser?.value,
        search_str: filters?.search_str || UNDEFINED,
      };
      break;
    case REPORT_TYPE.HCP_INDIVIDUAL:
      setUrl = endpoints?.report?.healthCheckupReport?.common;
      requestBody = {
        type: 'individual',
        result_type: filters?.result_type || 1,
        search_str: filters?.searchMember,
      };
      break;
    case REPORT_TYPE.HCP_PARTICIPATION:
      setUrl = endpoints?.report?.healthCheckupReport?.common;
      requestBody = {
        type: 'participation',
        result_type: filters?.result_type || 1,
        org_id: filters?.organization?.id,
        on_insurance_plan: filters?.onHealthPlan?.id,
        department_id: !filters?.allDepartments
          ? !_isEmpty(filters?.departments)
            ? _map(filters?.departments, 'id')
            : UNDEFINED
          : UNDEFINED,
        search_str: filters?.search_str || UNDEFINED,
      };
      break;
    case REPORT_TYPE.HCP_PHYSICIAN_TOBACCO_AFFIDAVIT_DETAIL:
      setUrl = endpoints?.report?.healthCheckupReport?.common;
      requestBody = {
        type: 'phy_tobacco',
        result_type: filters?.result_type || 1,
        org_id: _map(filters?.organization, 'id'),
        start_date: filters?.fromDate
          ? passDateFormatInRequest(filters?.fromDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        end_date: filters?.toDate
          ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        search_str: filters?.search_str || UNDEFINED,
      };
      break;
    case REPORT_TYPE.HCP_TOBACCO_AFFIDAVIT:
      setUrl = endpoints?.report?.healthCheckupReport?.common;
      requestBody = {
        type: 'tobacco',
        result_type: filters?.result_type || 1,
        org_id: _map(filters?.organization, 'id'),
        start_date: filters?.fromDate
          ? passDateFormatInRequest(filters?.fromDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        end_date: filters?.toDate
          ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        search_str: filters?.search_str || UNDEFINED,
      };
      break;
    case REPORT_TYPE.HRA_COHORT:
      const TYPE_PREFIX: Record<string, string> = {
        ['Activity List']: 'act',
        ['Reward List']: 'rew',
      };
      const rewardAndActivities = filters?.rewardWithActivities
        ?.map(({ type, id }: any) => `${TYPE_PREFIX[type]}-${id}`)
        .join(',');
      setUrl = endpoints?.report?.cohortHRA;
      requestBody = {
        organization: filters?.organization?.id,
        campaign_id: !filters?.allCampaigns
          ? filters?.campaign?.id || UNDEFINED
          : UNDEFINED,
        activity_id: !filters?.allActivities
          ? rewardAndActivities || UNDEFINED
          : UNDEFINED,
        department_id: !filters?.allDepartments
          ? getMultipleSelectBoxIds(filters?.departments) || UNDEFINED
          : UNDEFINED,
        location_id: !filters?.allLocations
          ? getMultipleSelectBoxIds(filters?.locations) || UNDEFINED
          : UNDEFINED,
        from_date0: filters?.fromDate
          ? passDateFormatInRequest(filters?.fromDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        to_date0: filters?.toDate
          ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        from_date1: filters?.secondFromDate
          ? passDateFormatInRequest(
              filters?.secondFromDate,
              DATE_FORMATE.DD_MM_YYYY
            )
          : UNDEFINED,
        to_date1: filters?.secondToDate
          ? passDateFormatInRequest(
              filters?.secondToDate,
              DATE_FORMATE.DD_MM_YYYY
            )
          : UNDEFINED,
        on_insurance_plan: filters?.medicalPlan?.value,
        gender: filters?.gender?.value,
        age: filters?.age?.value,
        range: filters?.range,
        source: _map(_filter(filters?.dataSource, { isCheck: 1 }), 'key'),
        show_terminated_users: filters?.terminatedUser?.value,
      };
      break;
    case REPORT_TYPE.HRA_EHA_DETAIL:
      setUrl = endpoints?.report?.healthCheckupReport?.ehaDetail;
      requestBody = {
        result_type: filters?.result_type || 1,
        org_id: filters?.organization?.id,
        department_ids: !filters?.allDepartments
          ? !_isEmpty(filters?.departments)
            ? _map(filters?.departments, 'id')
            : UNDEFINED
          : UNDEFINED,
        location_ids: !filters?.allLocations
          ? !_isEmpty(filters?.locations)
            ? _map(filters?.locations, 'id')
            : UNDEFINED
          : UNDEFINED,
        from_date: filters?.fromDate
          ? passDateFormatInRequest(filters?.fromDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        to_date: filters?.toDate
          ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        terminated_users: filters?.terminatedUser?.value,
        search_str: filters?.search_str || UNDEFINED,
      };
      break;
    case REPORT_TYPE.HRA_EHA:
      setUrl = endpoints?.report?.health;
      requestBody = {
        flag: 1,
        type: 'health_report',
        auto_request: 0,
        result_type: filters?.result_type || 1,
        org_id: [filters?.organization?.id],
        on_insurance_plan: filters?.onHealthPlan?.id,
        department_id: !filters?.allDepartments
          ? !_isEmpty(filters?.departments)
            ? _map(filters?.departments, 'id')
            : UNDEFINED
          : UNDEFINED,
        location_id: !filters?.allLocations
          ? !_isEmpty(filters?.locations)
            ? _map(filters?.locations, 'id')
            : UNDEFINED
          : UNDEFINED,
        country: !filters?.allCountries
          ? !_isEmpty(filters?.counties)
            ? _map(filters?.counties, 'id')
            : UNDEFINED
          : UNDEFINED,
        state: !filters?.allStates
          ? !_isEmpty(filters?.states)
            ? _map(filters?.states, 'id')
            : UNDEFINED
          : UNDEFINED,
        city: !filters?.allCities
          ? !_isEmpty(filters?.cities)
            ? _map(filters?.cities, 'id')
            : UNDEFINED
          : UNDEFINED,
        start_date: filters?.fromDate
          ? passDateFormatInRequest(filters?.fromDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        end_date: filters?.toDate
          ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        source_option: _map(
          _filter(filters?.dataSource, { isCheck: 1 }),
          'key'
        ),
        show_terminated_users: filters?.terminatedUser?.value,
        search_str: filters?.search_str || UNDEFINED,
      };
      break;
    case REPORT_TYPE.HRA_DETAIL:
      setUrl = endpoints?.report?.healthCheckupReport?.hraDetail;
      requestBody = {
        result_type: filters?.result_type || 1,
        org_id: _map(filters?.organization, 'id'),
        department_ids: !filters?.allDepartments
          ? !_isEmpty(filters?.departments)
            ? _map(filters?.departments, 'id')
            : UNDEFINED
          : UNDEFINED,
        location_ids: !filters?.allLocations
          ? !_isEmpty(filters?.locations)
            ? _map(filters?.locations, 'id')
            : UNDEFINED
          : UNDEFINED,
        from_date: filters?.fromDate
          ? passDateFormatInRequest(filters?.fromDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        to_date: filters?.toDate
          ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        terminated_users: filters?.terminatedUser?.value,
        display_type: filters?.displayData?.value,
        search_str: filters?.search_str || UNDEFINED,
        ...biometricDataSourcesResult,
      };
      break;
    case REPORT_TYPE.HRA_PREVENTATIVE_CARE:
      setUrl = endpoints?.report?.healthCheckupReport?.preventiveCare;
      requestBody = {
        result_type: filters?.result_type || 1,
        org_id: `${filters?.organization?.id}`,
        dept_id: !filters?.allDepartments
          ? getMultipleSelectBoxIds(filters?.departments) || UNDEFINED
          : UNDEFINED,
        loc_id: !filters?.allLocations
          ? getMultipleSelectBoxIds(filters?.locations) || UNDEFINED
          : UNDEFINED,
        start_date: filters?.fromDate
          ? passDateFormatInRequest(filters?.fromDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        end_date: filters?.toDate
          ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        physician_entered: filters?.biometricDataSource2 ? 1 : 0,
        terminated_users: filters?.terminatedUser?.value,
        search_str: filters?.search_str || UNDEFINED,
      };
      break;
    case REPORT_TYPE.HRA_RESET:
      setUrl = endpoints?.report?.healthCheckupReport?.hraReset;
      requestBody = {
        result_type: filters?.result_type || 1,
        org_id: `${filters?.organization?.id}`,
        dept_id: !filters?.allDepartments
          ? getMultipleSelectBoxIds(filters?.departments) || UNDEFINED
          : UNDEFINED,
        loc_id: !filters?.allLocations
          ? getMultipleSelectBoxIds(filters?.locations) || UNDEFINED
          : UNDEFINED,
        search_str: filters?.search_str || UNDEFINED,
        flag_status: 1,
        reset: filters?.reset === 1 ? 1 : UNDEFINED,
      };
      break;
    case REPORT_TYPE.QUIZ_DETAILS:
      setUrl = endpoints?.report?.quiz;
      requestBody = {
        type: 'superadminDetailed',
        result_type: filters?.result_type || 1,
        org_id: filters?.organization?.id,
        membership_code: filters?.organization?.code,
        department_id: !filters?.allDepartments
          ? getMultipleSelectBoxIds(filters?.departments) || UNDEFINED
          : UNDEFINED,
        location_id: !filters?.allLocations
          ? getMultipleSelectBoxIds(filters?.locations) || UNDEFINED
          : UNDEFINED,
        quiz_id: filters?.quiz?.id,
        start_date: filters?.fromDate
          ? passDateFormatInRequest(filters?.fromDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        end_date: filters?.toDate
          ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        search_str: filters?.search_str || UNDEFINED,
      };
      break;
    default:
      break;
  }
  try {
    return await getPaginationQuery(setUrl, {
      ...requestBody,
      page: newPage || 1,
      limit: limit || LIMIT,
    });
  } catch (error) {
    return error;
  }
};

export const downloadReport = async (filters: any, getListQuery: any) => {
  let setUrl;
  let requestBody;
  switch (filters?.report?.id) {
    case REPORT_TYPE.BILLBOARDS:
      setUrl = endpoints?.report?.billboard;
      requestBody = {
        org_id: filters?.organization?.id,
        auto_request: 0,
        department_id: !filters?.allDepartments
          ? !_isEmpty(filters?.departments)
            ? _map(filters?.departments, 'id')
            : UNDEFINED
          : UNDEFINED,
        location_id: !filters?.allLocations
          ? !_isEmpty(filters?.locations)
            ? _map(filters?.locations, 'id')
            : UNDEFINED
          : UNDEFINED,
        start_date: filters?.fromDate
          ? passDateFormatInRequest(filters?.fromDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        end_date: filters?.toDate
          ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        device_type: filters?.deviceType?.value,
        terminated_users: filters?.terminatedUser?.value,
      };
      break;
    case REPORT_TYPE.ACTIVITY:
      setUrl = endpoints?.report?.activity;
      requestBody = {
        type: 'superadmin',
        org_id: filters?.organization?.id,
        membership_code: filters?.organization?.code,
        users: !filters?.allUsers
          ? !_isEmpty(filters?.users)
            ? _map(filters?.users, 'id')
            : UNDEFINED
          : UNDEFINED,
        start_date: filters?.fromDate
          ? passDateFormatInRequest(filters?.fromDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        end_date: filters?.toDate
          ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        show_terminated_users: filters?.terminatedUser?.value,
      };
      break;
    case REPORT_TYPE.ENGAGEMENT_COMPARISON:
      setUrl = endpoints?.report?.engagementComparison;
      requestBody = {
        org_id: filters?.organization?.id,
        camp_id: filters?.campaign?.id,
        user_type: filters?.userType?.id || UNDEFINED,
        on_insurance_plan: filters?.onHealthPlan?.id,
        department_ids: !filters?.allDepartments
          ? getMultipleSelectBoxIds(filters?.departments) || UNDEFINED
          : UNDEFINED,
        location_ids: !filters?.allLocations
          ? getMultipleSelectBoxIds(filters?.locations) || UNDEFINED
          : UNDEFINED,
        date: filters?.date
          ? passDateFormatInRequest(filters?.date, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
        terminated_users: filters?.terminatedUser?.value,
      };
      break;
    case REPORT_TYPE.BIOMETRICS:
      setUrl = endpoints?.report?.biometrics;
      requestBody = {
        org_id: filters?.organization?.id,
        year: filters?.year?.id,
      };
      break;
    case REPORT_TYPE.LOGIN:
      setUrl = endpoints?.report?.adminLogin;
      requestBody = {
        membership_code: filters?.organization?.code,
        department_id: !filters?.allDepartments
          ? getMultipleSelectBoxIds(filters?.departments) || UNDEFINED
          : UNDEFINED,
        location: !filters?.allLocations
          ? getMultipleSelectBoxIds(filters?.locations) || UNDEFINED
          : UNDEFINED,
        access: filters?.selectAccess?.value,
        logintype: filters?.loginType?.value,
        terminated_users: filters?.terminatedUser?.value,
        access_type: filters?.accessType?.value,
        start_date:
          (filters?.accessType?.value === 2 ||
            filters?.accessType?.value === 3) &&
          filters?.fromDate
            ? passDateFormatInRequest(
                filters?.fromDate,
                DATE_FORMATE.DD_MM_YYYY
              )
            : UNDEFINED,
        end_date:
          filters?.accessType?.value === 3 && filters?.toDate
            ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.DD_MM_YYYY)
            : UNDEFINED,
        is_detail: filters?.detailReport ? 1 : 0,
      };
      break;
    case REPORT_TYPE.APP_DOWNLOAD:
      setUrl = endpoints?.report?.appLogin;
      requestBody = {
        type: 'superadmin',
        membership_code: filters?.organization?.code,
        access: 1,
        terminated_users: filters?.terminatedUser?.value,
        access_type: filters?.accessType?.value,
        start_date:
          (filters?.accessType?.value === 2 ||
            filters?.accessType?.value === 3) &&
          filters?.fromDate
            ? passDateFormatInRequest(
                filters?.fromDate,
                DATE_FORMATE.DD_MM_YYYY
              )
            : UNDEFINED,
        end_date:
          filters?.accessType?.value === 3 && filters?.toDate
            ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.DD_MM_YYYY)
            : UNDEFINED,
        platform: filters?.platformType?.value,
      };
      break;
    case REPORT_TYPE.LOGIN_AGREEMENT:
      setUrl = endpoints?.report?.orgAgreement;
      requestBody = {
        type: 'superadmin',
        org_id: filters?.organization?.id,
        membership_code: filters?.organization?.code,
        department_id: !filters?.allDepartments
          ? getMultipleSelectBoxIds(filters?.departments) || UNDEFINED
          : UNDEFINED,
        location: !filters?.allLocations
          ? getMultipleSelectBoxIds(filters?.locations) || UNDEFINED
          : UNDEFINED,
        terminated_users: filters?.terminatedUser?.value,
        access_type: filters?.accessType?.value,
        start_date:
          (filters?.accessType?.value === 2 ||
            filters?.accessType?.value === 3) &&
          filters?.fromDate
            ? passDateFormatInRequest(
                filters?.fromDate,
                DATE_FORMATE.DD_MM_YYYY
              )
            : UNDEFINED,
        end_date:
          filters?.accessType?.value === 3 && filters?.toDate
            ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.DD_MM_YYYY)
            : UNDEFINED,
      };
      break;
    case REPORT_TYPE.HCP_ENGAGEMENT:
      setUrl = endpoints?.report?.healthCheckupReport?.common;
      requestBody = {
        type: 'engagement',
        result_type: 2,
        org_id: _map(filters?.organization, 'id'),
        on_insurance_plan: filters?.onHealthPlan?.id,
        department_id: !filters?.allDepartments
          ? !_isEmpty(filters?.departments)
            ? _map(filters?.departments, 'id')
            : UNDEFINED
          : UNDEFINED,
        location_id: !filters?.allLocations
          ? !_isEmpty(filters?.locations)
            ? _map(filters?.locations, 'id')
            : UNDEFINED
          : UNDEFINED,
        country: !filters?.allCountries
          ? !_isEmpty(filters?.counties)
            ? _map(filters?.counties, 'id')
            : UNDEFINED
          : UNDEFINED,
        state: !filters?.allStates
          ? !_isEmpty(filters?.states)
            ? _map(filters?.states, 'id')
            : UNDEFINED
          : UNDEFINED,
        city: !filters?.allCities
          ? !_isEmpty(filters?.cities)
            ? _map(filters?.cities, 'id')
            : UNDEFINED
          : UNDEFINED,
        report_type: filters?.commonReportType?.id || UNDEFINED,
        show_terminated_users: filters?.terminatedUser?.value,
      };
      break;
    case REPORT_TYPE.CAMPAIGN:
      setUrl = endpoints?.report?.campaign;
      requestBody = {
        org_id: filters?.organization?.id,
        campaign_id: filters?.campaign?.id,
        activitiesIds: !_isEmpty(filters?.activities)
          ? _map(filters?.activities, 'id')
          : UNDEFINED,
        fromDate: filters?.fromDate
          ? passDateFormatInRequest(filters?.fromDate, DATE_FORMATE.YYYY_MM_DD)
          : UNDEFINED,
        toDate: filters?.toDate
          ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.YYYY_MM_DD)
          : UNDEFINED,
      };
      break;
    default:
      break;
  }
  try {
    return await getListQuery(setUrl, requestBody);
  } catch (error) {
    return error;
  }
};

export const setAutomaticReportData = (
  formik: any,
  data: any,
  reportList: any
) => {
  const convertString = (value: string, key: string) =>
    _map(_split(value, ','), (item) => {
      const value = _trim(item);
      return {
        id: value,
        [key]: value,
      };
    });

  const selectedDayIds = convertStringToArray(data?.weekly_days);
  formik.setFieldValue('report', _find(reportList, { id: data?.module_id }));
  formik.setFieldValue('organization', data?.company || NULL);
  formik.setFieldValue('notifyEmails', data?.send_emails || EMPTY_STRING);
  formik.setFieldValue('ccEmails', data?.send_cc_emails || EMPTY_STRING);
  formik.setFieldValue(
    'frequency',
    _find(reportModuleCheckList?.frequency, { value: data?.frequency_type }) ||
      reportModuleCheckList?.frequency[0]
  );
  if (
    _includes(
      [FREQUENCY_TYPE.WEEKLY, FREQUENCY_TYPE.BI_WEEKLY],
      data?.frequency_type
    )
  ) {
    formik.setFieldValue(
      'weeklyDays',
      _filter(DAYS_TYPE, (list: any) => _includes(selectedDayIds, list?.id))
    );
  }
  if (data?.frequency_type === FREQUENCY_TYPE.MONTHLY) {
    formik.setFieldValue(
      'monthly',
      _find(eventCheckList?.monthly, { value: data?.monthly_basis }) ||
        eventCheckList.monthly[0]
    );
    if (data?.monthly_basis === 1) {
      formik.setFieldValue(
        'dateBasic',
        _find(numberOfDays(1), { id: data?.monthly_date_basis }) || NULL
      );
    }
    if (data?.monthly_basis === 2) {
      formik.setFieldValue(
        'monthSlot',
        _find(MONTH_SLOT_TYPE, { id: data?.monthly_basis_type }) || NULL
      );
      formik.setFieldValue(
        'day',
        _find(DAYS_TYPE, { id: parseInt(data?.monthly_basis_day) }) || NULL
      );
    }
  }
  if (data?.frequency_type === FREQUENCY_TYPE.YEARLY) {
    formik.setFieldValue(
      'month',
      _find(MONTH_TYPE, { id: data?.year_basis_month }) || NULL
    );
    formik.setFieldValue(
      'numberOfDay',
      _find(numberOfDays(formik?.values?.month?.id), {
        id: data?.year_basis_day,
      }) || NULL
    );
  }
  formik.setFieldValue(
    'timezone',
    _size(data?.time_zone_details) !== 0 ? data?.time_zone_details[0] : NULL
  );
  formik.setFieldValue(
    'time',
    moment(data?.timezone_time, TIME_FORMATE.HH_MM_A)
  );
  formik.setFieldValue('subject', data?.email_subject || EMPTY_STRING);
  formik.setFieldValue('template', data?.email_content || EMPTY_STRING);
  if (
    _includes(
      [
        REPORT_TYPE.INCENTIVE,
        REPORT_TYPE.MY_PLAN,
        REPORT_TYPE.CHALLENGE,
        REPORT_TYPE.COVID19,
        REPORT_TYPE.QUICKLINK,
        REPORT_TYPE.FITNESS_VIDEO,
        REPORT_TYPE.BILLBOARDS,
        REPORT_TYPE.EVENT,
        REPORT_TYPE.HEALTH,
        REPORT_TYPE.QUIZ,
        REPORT_TYPE.EMOTIONAL_WELL_BEING,
        REPORT_TYPE.SURVEY,
        REPORT_TYPE.ENGAGEMENT_COMPARISON,
        REPORT_TYPE.REIMBURSEMENTS,
      ],
      data?.module_id
    )
  ) {
    formik.setFieldValue(
      'allDepartments',
      _isEmpty(data?.department_details) ? true : false
    );
    formik.setFieldValue(
      'departments',
      data?.department_details || EMPTY_ARRAY
    );
    formik.setFieldValue(
      'allLocations',
      _isEmpty(data?.location_details) ? true : false
    );
    formik.setFieldValue('locations', data?.location_details || EMPTY_ARRAY);
  }
  if (
    _includes(
      [
        REPORT_TYPE.INCENTIVE,
        REPORT_TYPE.MY_PLAN,
        REPORT_TYPE.COVID19,
        REPORT_TYPE.HEALTH,
        REPORT_TYPE.EMOTIONAL_WELL_BEING,
        REPORT_TYPE.SURVEY,
      ],
      data?.module_id
    )
  ) {
    formik.setFieldValue(
      'allCountries',
      _isEmpty(data?.f_country) ? true : false
    );
    formik.setFieldValue(
      'counties',
      data?.f_country ? convertString(data?.f_country, 'name') : EMPTY_ARRAY
    );
    formik.setFieldValue('allStates', _isEmpty(data?.f_state) ? true : false);
    formik.setFieldValue(
      'states',
      data?.f_state ? convertString(data?.f_state, 'title') : EMPTY_ARRAY
    );
    formik.setFieldValue('allCities', _isEmpty(data?.f_city) ? true : false);
    formik.setFieldValue(
      'cities',
      data?.f_city ? convertString(data?.f_city, 'title') : EMPTY_ARRAY
    );
  }
  if (
    _includes(
      [
        REPORT_TYPE.INCENTIVE,
        REPORT_TYPE.MY_PLAN,
        REPORT_TYPE.CHALLENGE,
        REPORT_TYPE.COVID19,
        REPORT_TYPE.QUICKLINK,
        REPORT_TYPE.FITNESS_VIDEO,
        REPORT_TYPE.BILLBOARDS,
        REPORT_TYPE.HEALTH,
        REPORT_TYPE.ACTIVITY,
        REPORT_TYPE.QUIZ,
        REPORT_TYPE.EMOTIONAL_WELL_BEING,
        REPORT_TYPE.SURVEY,
        REPORT_TYPE.REIMBURSEMENTS,
      ],
      data?.module_id
    )
  ) {
    formik.setFieldValue(
      'fromDate',
      data?.f_from_date ? setDatePickerFormat(data?.f_from_date) : NULL
    );
    formik.setFieldValue(
      'toDate',
      data?.f_to_date ? setDatePickerFormat(data?.f_to_date) : NULL
    );
  }
  if (
    _includes(
      [
        REPORT_TYPE.INCENTIVE,
        REPORT_TYPE.CHALLENGE,
        REPORT_TYPE.COVID19,
        REPORT_TYPE.QUICKLINK,
        REPORT_TYPE.FITNESS_VIDEO,
        REPORT_TYPE.BILLBOARDS,
        REPORT_TYPE.HEALTH,
        REPORT_TYPE.ACTIVITY,
        REPORT_TYPE.EMOTIONAL_WELL_BEING,
        REPORT_TYPE.SURVEY,
        REPORT_TYPE.ENGAGEMENT_COMPARISON,
      ],
      data?.module_id
    )
  ) {
    formik.setFieldValue(
      'terminatedUser',
      _find(reportModuleCheckList?.terminatedUser, {
        value: data?.f_terminated_users,
      }) || reportModuleCheckList?.terminatedUser[1]
    );
  }
  const otherOptions = data?.otheroptions ? JSON.parse(data?.otheroptions) : {};
  switch (data?.module_id) {
    case REPORT_TYPE.INCENTIVE:
      formik.setFieldValue(
        'allCampaigns',
        _isEmpty(data?.f_module_items_value) ? true : false
      );
      formik.setFieldValue(
        'campaign',
        data?.f_module_items_value || EMPTY_ARRAY
      );
      formik.setFieldValue(
        'onHealthPlan',
        _find(reportModuleCheckList?.onHealthPlan, {
          id: data?.f_health_plans,
        }) || reportModuleCheckList?.onHealthPlan[0]
      );
      formik.setFieldValue(
        'commonReportType',
        _find(reportModuleCheckList?.commonReportType, {
          id: data?.f_module_report_type,
        }) || reportModuleCheckList?.commonReportType[0]
      );
      break;
    case REPORT_TYPE.MY_PLAN:
      formik.setFieldValue(
        'allPlans',
        data?.f_engagement_report === 1 ? true : false
      );
      formik.setFieldValue(
        'engagementReport',
        data?.f_engagement_report === 1 ? true : false
      );
      formik.setFieldValue('plans', data?.f_module_items_value || EMPTY_ARRAY);
      break;
    case REPORT_TYPE.CHALLENGE:
      formik.setFieldValue(
        'challengeStatus',
        _find(reportModuleCheckList?.challengeStatus, {
          id: data?.challenge_status,
        }) || reportModuleCheckList?.challengeStatus[0]
      );
      formik.setFieldValue(
        'challenges',
        data?.f_module_items_value?.[0] || EMPTY_ARRAY
      );
      break;
    case REPORT_TYPE.COVID19:
      formik.setFieldValue(
        'reportType',
        _find(reportModuleCheckList?.covidReportOptions, {
          id: parseInt(data?.f_module_report_type),
        }) || reportModuleCheckList?.covidReportOptions[0]
      );
      formik.setFieldValue(
        'areYouVaccinated',
        _find(reportModuleCheckList?.vaccinatedOptions, {
          id: parseInt(otherOptions?.are_you_caccinated),
        }) || reportModuleCheckList?.vaccinatedOptions[0]
      );
      formik.setFieldValue(
        'eligibleToComeToWork',
        _find(reportModuleCheckList?.eligibleOptions, {
          id: parseInt(otherOptions?.eligible_to_come_to_word),
        }) || reportModuleCheckList?.eligibleOptions[0]
      );
      break;
    case REPORT_TYPE.QUICKLINK:
      formik.setFieldValue(
        'allQuickLinks',
        _isEmpty(data?.f_module_items_value) ? true : false
      );
      formik.setFieldValue(
        'quickLinks',
        data?.f_module_items_value || EMPTY_ARRAY
      );
      break;
    case REPORT_TYPE.FITNESS_VIDEO:
      formik.setFieldValue(
        'allVideos',
        _isEmpty(data?.f_module_items_value) ? true : false
      );
      formik.setFieldValue('videos', data?.f_module_items_value || EMPTY_ARRAY);
      break;
    case REPORT_TYPE.BILLBOARDS:
      formik.setFieldValue(
        'deviceType',
        _find(reportModuleCheckList?.deviceType, {
          value: parseInt(otherOptions?.deviced_type),
        }) || reportModuleCheckList?.deviceType[0]
      );
      break;
    case REPORT_TYPE.EVENT:
      formik.setFieldValue(
        'eventType',
        _find(reportModuleCheckList?.eventType, { value: data?.event_type }) ||
          reportModuleCheckList?.eventType[0]
      );
      formik.setFieldValue(
        'allEvents',
        _isEmpty(data?.event_list) ? true : false
      );
      formik.setFieldValue('events', data?.event_list || EMPTY_ARRAY);
      break;
    case REPORT_TYPE.HEALTH:
      formik.setFieldValue(
        'dataSource',
        _map(reportModuleCheckList?.dataSource, (item) => {
          return {
            ...item,
            isCheck: _includes(otherOptions?.data_source, String(item?.key))
              ? 1
              : 0,
          };
        })
      );
      break;
    case REPORT_TYPE.ACTIVITY:
      formik.setFieldValue(
        'allUsers',
        _isEmpty(data?.f_module_items_value) ? true : false
      );
      formik.setFieldValue('users', data?.f_module_items_value || EMPTY_ARRAY);
      break;
    case REPORT_TYPE.QUIZ:
      formik.setFieldValue('quiz', data?.f_module_items_value?.[0] || NULL);
      break;
    case REPORT_TYPE.SURVEY:
      formik.setFieldValue(
        'reportType',
        _find(reportModuleCheckList?.covidReportOptions, {
          id: parseInt(data?.f_module_report_type),
        }) || reportModuleCheckList?.covidReportOptions[0]
      );
      break;
    case REPORT_TYPE.ENGAGEMENT_COMPARISON:
      // formik.setFieldValue(
      //   'allCampaigns',
      //   _isEmpty(data?.f_module_items_value) ? true : false
      // );
      formik.setFieldValue(
        'campaigns',
        data?.f_module_items_value?.[0] || NULL
      );
      formik.setFieldValue(
        'userType',
        _find(reportModuleCheckList?.userType, {
          id: parseInt(data?.f_module_report_type),
        }) || reportModuleCheckList?.userType[0]
      );
      formik.setFieldValue(
        'onHealthPlan',
        _find(reportModuleCheckList?.onHealthPlan, {
          id: data?.f_health_plans,
        }) || reportModuleCheckList?.onHealthPlan[0]
      );
      formik.setFieldValue(
        'date',
        data?.from_date ? setDatePickerFormat(data?.from_date) : UNDEFINED
      );
      break;
    case REPORT_TYPE.REIMBURSEMENTS:
      formik.setFieldValue(
        'reimbursementForm',
        data?.f_module_items_value?.[0] || NULL
      );
      break;
    default:
      break;
  }
};

export const getAutomaticReportData = async (filters: any) => {
  let requestBody: any = {
    org_id: filters?.organization?.id,
  };
  if (
    _includes(
      [
        REPORT_TYPE.INCENTIVE,
        REPORT_TYPE.MY_PLAN,
        REPORT_TYPE.CHALLENGE,
        REPORT_TYPE.COVID19,
        REPORT_TYPE.QUICKLINK,
        REPORT_TYPE.FITNESS_VIDEO,
        REPORT_TYPE.BILLBOARDS,
        REPORT_TYPE.EVENT,
        REPORT_TYPE.HEALTH,
        REPORT_TYPE.QUIZ,
        REPORT_TYPE.EMOTIONAL_WELL_BEING,
        REPORT_TYPE.SURVEY,
        REPORT_TYPE.ENGAGEMENT_COMPARISON,
        REPORT_TYPE.REIMBURSEMENTS,
      ],
      filters?.report?.id
    )
  ) {
    requestBody = {
      ...requestBody,
      f_department: !filters?.allDepartments
        ? !_isEmpty(filters?.departments)
          ? JSON.stringify(_map(filters?.departments, 'id'))
          : UNDEFINED
        : UNDEFINED,
      f_location: !filters?.allLocations
        ? !_isEmpty(filters?.locations)
          ? JSON.stringify(_map(filters?.locations, 'id'))
          : UNDEFINED
        : UNDEFINED,
    };
  }
  if (
    _includes(
      [
        REPORT_TYPE.INCENTIVE,
        REPORT_TYPE.MY_PLAN,
        REPORT_TYPE.COVID19,
        REPORT_TYPE.HEALTH,
        REPORT_TYPE.EMOTIONAL_WELL_BEING,
        REPORT_TYPE.SURVEY,
      ],
      filters?.report?.id
    )
  ) {
    requestBody = {
      ...requestBody,
      f_country: !filters?.allCountries
        ? !_isEmpty(filters?.counties)
          ? JSON.stringify(_map(filters?.counties, 'id'))
          : UNDEFINED
        : UNDEFINED,
      f_state: !filters?.allStates
        ? !_isEmpty(filters?.states)
          ? JSON.stringify(_map(filters?.states, 'id'))
          : UNDEFINED
        : UNDEFINED,
      f_city: !filters?.allCities
        ? !_isEmpty(filters?.cities)
          ? JSON.stringify(_map(filters?.cities, 'id'))
          : UNDEFINED
        : UNDEFINED,
    };
  }
  if (
    _includes(
      [
        REPORT_TYPE.INCENTIVE,
        REPORT_TYPE.MY_PLAN,
        REPORT_TYPE.COVID19,
        REPORT_TYPE.QUICKLINK,
        REPORT_TYPE.FITNESS_VIDEO,
        REPORT_TYPE.BILLBOARDS,
        REPORT_TYPE.HEALTH,
        REPORT_TYPE.ACTIVITY,
        REPORT_TYPE.QUIZ,
        REPORT_TYPE.EMOTIONAL_WELL_BEING,
        REPORT_TYPE.SURVEY,
        REPORT_TYPE.ENGAGEMENT_COMPARISON,
        REPORT_TYPE.REIMBURSEMENTS,
      ],
      filters?.report?.id
    )
  ) {
    requestBody = {
      ...requestBody,
      f_from_date: filters?.fromDate
        ? passDateFormatInRequest(filters?.fromDate, DATE_FORMATE.DD_MM_YYYY)
        : UNDEFINED,
      f_to_date: filters?.toDate
        ? passDateFormatInRequest(filters?.toDate, DATE_FORMATE.DD_MM_YYYY)
        : UNDEFINED,
    };
  }
  if (
    _includes(
      [
        REPORT_TYPE.INCENTIVE,
        REPORT_TYPE.CHALLENGE,
        REPORT_TYPE.COVID19,
        REPORT_TYPE.QUICKLINK,
        REPORT_TYPE.FITNESS_VIDEO,
        REPORT_TYPE.BILLBOARDS,
        REPORT_TYPE.HEALTH,
        REPORT_TYPE.ACTIVITY,
        REPORT_TYPE.EMOTIONAL_WELL_BEING,
        REPORT_TYPE.SURVEY,
        REPORT_TYPE.ENGAGEMENT_COMPARISON,
      ],
      filters?.report?.id
    )
  ) {
    requestBody = {
      ...requestBody,
      f_terminated_users: filters?.terminatedUser?.value,
    };
  }
  switch (filters?.report?.id) {
    case REPORT_TYPE.INCENTIVE:
      requestBody = {
        ...requestBody,
        f_module_items: !filters?.allCampaigns
          ? !_isEmpty(filters?.campaign)
            ? _map(filters?.campaign, 'id')
            : UNDEFINED
          : UNDEFINED,
        f_health_plans: filters?.onHealthPlan?.id,
        f_module_report_type: filters?.commonReportType?.id || UNDEFINED,
      };
      break;
    case REPORT_TYPE.MY_PLAN:
      requestBody = {
        ...requestBody,
        f_engagement_report: filters?.allPlans
          ? filters?.engagementReport
            ? 1
            : 0
          : UNDEFINED,
        f_module_items: !filters?.allPlans
          ? !_isEmpty(filters?.plans)
            ? _map(filters?.plans, 'id')
            : UNDEFINED
          : UNDEFINED,
      };
      break;
    case REPORT_TYPE.CHALLENGE:
      requestBody = {
        ...requestBody,
        challenge_status: filters?.challengeStatus?.id,
        f_module_items: [filters?.challenge?.id],
      };
      break;
    case REPORT_TYPE.COVID19:
      requestBody = {
        ...requestBody,
        f_module_report_type: filters?.reportType?.id,
        are_you_caccinated: filters?.areYouVaccinated?.id,
        eligible_to_come_to_word: filters?.eligibleToComeToWork?.id,
      };
      break;
    case REPORT_TYPE.QUICKLINK:
      requestBody = {
        ...requestBody,
        f_module_items: !filters?.allQuickLinks
          ? !_isEmpty(filters?.quickLinks)
            ? _map(filters?.quickLinks, 'id')
            : UNDEFINED
          : UNDEFINED,
      };
      break;
    case REPORT_TYPE.FITNESS_VIDEO:
      requestBody = {
        ...requestBody,
        f_module_items: !filters?.allVideos
          ? !_isEmpty(filters?.videos)
            ? _map(filters?.videos, 'id')
            : UNDEFINED
          : UNDEFINED,
      };
      break;
    case REPORT_TYPE.BILLBOARDS:
      requestBody = {
        ...requestBody,
        deviced_type: filters?.deviceType?.value,
      };
      break;
    case REPORT_TYPE.EVENT:
      requestBody = {
        ...requestBody,
        event_type: filters?.eventType?.value,
        event_list: !filters?.allEvents
          ? !_isEmpty(filters?.events)
            ? _map(filters?.events, 'id')
            : UNDEFINED
          : UNDEFINED,
        event_dates: !_isEmpty(filters?.eventsSlotDate)
          ? _map(filters?.eventsSlotDate, 'Dayid')
          : UNDEFINED,
      };
      break;
    case REPORT_TYPE.HEALTH:
      requestBody = {
        ...requestBody,
        data_source: _map(_filter(filters?.dataSource, { isCheck: 1 }), 'key'),
      };
      break;
    case REPORT_TYPE.ACTIVITY:
      requestBody = {
        ...requestBody,
        f_module_items: !filters?.allUsers
          ? !_isEmpty(filters?.users)
            ? _map(filters?.users, 'id')
            : UNDEFINED
          : UNDEFINED,
      };
      break;
    case REPORT_TYPE.QUIZ:
      requestBody = {
        ...requestBody,
        f_module_items: [filters?.quiz?.id],
      };
      break;
    case REPORT_TYPE.SURVEY:
      requestBody = {
        ...requestBody,
        f_module_report_type: filters?.reportType?.id,
      };
      break;
    case REPORT_TYPE.ENGAGEMENT_COMPARISON:
      requestBody = {
        ...requestBody,
        f_module_items: filters?.campaign?.id || UNDEFINED,
        f_health_plans: filters?.onHealthPlan?.id,
        f_module_report_type: filters?.userType?.id || UNDEFINED,
        from_date: filters?.date
          ? passDateFormatInRequest(filters?.date, DATE_FORMATE.DD_MM_YYYY)
          : UNDEFINED,
      };
      break;
    case REPORT_TYPE.REIMBURSEMENTS:
      requestBody = {
        ...requestBody,
        f_module_items: [filters?.reimbursementForm?.id],
        f_module_report_type: filters?.reimbursementType?.id,
      };
      break;
    default:
      break;
  }
  return requestBody;
};
