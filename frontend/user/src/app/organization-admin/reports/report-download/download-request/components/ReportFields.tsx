import React, { Fragment, useEffect, useState } from 'react';
import SelectBox from '@/components/SelectBox';
import { reportModuleCheckList } from '@common/mocks/reports';
import { countryList } from '@common/mocks/defaults';
import {
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import Stack from '@mui/material/Stack';
import Input from '@/components/Input';
import DatePicker from '@/components/DatePicker';
import { FormikProps } from 'formik';
import RadioButton from '@/components/RadioButton';
import Typography from '@mui/material/Typography';
import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import ControlledCheckbox from '@/components/CheckBox';
import useAuth from '@/contexts/useAuth';
import {
  censusCustomeFields,
  challengesReportList,
  challengesGroupReportList,
  challengesTeamReportList,
  eventReportList,
  getDepartmentsList,
  getLocationsList,
  myPlanReportList,
  quizzesReportList,
  campaignsReportList,
} from '@/redux/actions/oragnizationActions/organization';
import { useServerToast } from '@/utils/serverError';
import _isEmpty from 'lodash/isEmpty';
import _compact from 'lodash/compact';
import { dispatch, useSelector } from '@/redux/store';
import { getDocumentList } from '@/redux/actions/oragnizationActions/documents';
import { getFitnessVideoList } from '@/redux/actions/oragnizationActions/Media';
import { getQuickLinksListRecord } from '@/redux/actions/oragnizationActions/quicklink';
import { getUsersList } from '@/redux/actions/oragnizationActions/users';
import moment from 'moment';
import {
  getActivitiesList,
  getActivityFormList,
} from '@/redux/actions/oragnizationActions/forms';
import { useApiQueries } from '@/api';
import _map from 'lodash/map';
import _join from 'lodash/join';
import _includes from 'lodash/includes';

interface Props {
  formik: FormikProps<any>;
  reportModule: string;
}

const ReportFields = ({ formik, reportModule }: Props) => {
  const {
    addUpdateQuery,
    deleteQuery,
    getListQuery,
    getOneQuery,
    getPaginationQuery,
  } = useApiQueries();
  const [deptLoading, setDeptLoading] = useState(false);
  const [quicklinkLoading, setQuicklinkLoading] = useState(false);
  const [eventLoading, setEventLoading] = useState(false);
  const [campaignsLoading, setCampaignsLoading] = useState(false);
  const [userLoading, setUserLoading] = useState(false);
  const [quizzesLoading, setQuizzesLoading] = useState(false);
  const [reimbursementFormLoading, setReimbursementFormLoading] =
    useState(false);
  const [reimbursementActivityLoading, setReimbursementActivityLoading] =
    useState(false);
  const [customeFieldsLoading, setCustomeFieldsLoading] = useState(false);
  const [challengesLoading, setChallengesLoading] = useState(false);
  const [challengeGroupLoading, setChallengeGroupLoading] = useState(false);
  const [challengeTeamLoading, setChallengeTeamLoading] = useState<any>([]);
  const [departmentList, setDepartmentList] = useState<any>([]);
  const [quicklinkList, setQuicklinkList] = useState<any>([]);
  const [reimbursementFormList, setReimbursementFormList] = useState<any>([]);
  const [reimbursementActivityList, setReimbursementActivityList] =
    useState<any>([]);
  const [userList, setUserList] = useState<any>([]);
  const [customeFieldsList, setCustomeFieldsList] = useState<any>([]);
  const [challengesList, setChallengesList] = useState<any>([]);
  const [challengeGroupList, setChallengeGroupList] = useState<any>([]);
  const [challengeTeamList, setChallengeTeamList] = useState<any>([]);
  const [locLoading, setLocLoading] = useState(false);
  const [locationList, setLocationList] = useState<any>([]);
  const [stateList, setStateList] = useState<any>([]);
  const [cityList, setCityList] = useState<any>([]);
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const { documentListLoading, documentListData, documentListError } =
    useSelector((state) => state.document);
  const { fitVideoListLoading, fitVideoList, fitVideoListError } = useSelector(
    (state) => state.media
  );
  const [myPlanList, setMyPlanList] = useState<any>([]);
  const [quizzesList, setQuizzesList] = useState<any>([]);
  const [eventList, setEventList] = useState<any>([]);
  const [campaignsList, setCampaignsList] = useState<any>([]);
  const [minStartDate, setMinStartDate] = useState<any>(null);
  const [maxEndDate, setMaxEndDate] = useState<any>(null);

  useEffect(() => {
    const error = documentListError || fitVideoListError;
    if (error) {
      serverErrorToast(error);
    }
  }, [documentListError, fitVideoListError]);

  useEffect(() => {
    getDepartments();
    getLocations();
  }, []);

  const resetSingleSelectBoxValue = async (
    setter: React.Dispatch<any>,
    formikField: string
  ) => {
    await Promise.resolve(setter(EMPTY_ARRAY));
    await formik.setFieldValue(formikField, NULL);
  };

  const resetChallengesSelectBoxValue = async () => {
    const stateSetters = [setChallengeGroupList, setChallengeTeamList];
    const formikFields = ['group_id', 'team_id'];
    await Promise.all(_map(stateSetters, (setter) => setter(EMPTY_ARRAY)));
    await Promise.all(
      _map(formikFields, (field) => formik.setFieldValue(field, EMPTY_ARRAY))
    );
  };

  const getDepartments = async () => {
    if (!_isEmpty(departmentList)) {
      return;
    }
    setDeptLoading(true);
    const res = await getDepartmentsList(getListQuery, {
      company_id: user.org_id,
      status: 1,
      order_by: 'id',
      order: 'ASC',
      type: 'report',
    });
    if (res?.success === 1) {
      setDepartmentList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setDeptLoading(false);
  };

  const getQuicklinkList = async () => {
    if (!_isEmpty(quicklinkList)) {
      return;
    }
    setQuicklinkLoading(true);
    const res = await getQuickLinksListRecord(getListQuery, {
      c_companies_id: user.org_id,
    });
    if (res?.success === 1) {
      setQuicklinkList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setQuicklinkLoading(false);
  };

  const getReimbursementFormList = async () => {
    if (!_isEmpty(reimbursementFormList)) {
      return;
    }
    setReimbursementFormLoading(true);
    const res = await getActivityFormList(
      getListQuery,
      { org_id: user.org_id },
      true
    );
    if (res?.success === 1) {
      setReimbursementFormList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setReimbursementFormLoading(false);
  };

  const getReimbursementActivityList = async (selectedValue: any) => {
    formik.setFieldValue('activity_id', NULL);
    setReimbursementActivityLoading(true);
    const res = await getActivitiesList(getListQuery, {
      id: selectedValue?.activity_id,
      activity_display: '0',
    });
    if (res?.success === 1) {
      setReimbursementActivityList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setReimbursementActivityLoading(false);
  };

  const getUserList = async () => {
    if (!_isEmpty(userList)) {
      return;
    }
    setUserLoading(true);
    const res = await getUsersList(getListQuery, {
      role_id: [ROLE.REGISTERED, ROLE.SPOUSE],
      org_id: user.org_id,
      subtype: 'report',
      type: 1,
    });
    if (res?.success === 1) {
      setUserList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setUserLoading(false);
  };

  const getLocations = async () => {
    if (!_isEmpty(locationList)) {
      return;
    }
    setLocLoading(true);
    const res = await getLocationsList(getListQuery, {
      company_id: user.org_id,
      status: 1,
      order_by: 'id',
      order: 'ASC',
      type: 'report',
      membership_code: user.membership_code,
    });
    if (res?.success === 1) {
      const stateMap = Object.values(
        res?.data?.reduce((acc: any, item: any) => {
          if (!acc[item.StateFullName]) {
            acc[item.StateFullName] = {
              id: item.id,
              state: item.state,
              stateName: item.StateFullName,
            };
          }
          return acc;
        }, {})
      );
      const cityMap = Object.values(
        res?.data?.reduce((acc: any, item: any) => {
          if (!acc[item.city]) {
            acc[item.city] = { id: item.id, city: item.city };
          }
          return acc;
        }, {})
      );

      setStateList(stateMap);
      setCityList(cityMap);
      setLocationList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setLocLoading(false);
  };

  const getReportOptions = (name: string) => {
    switch (name) {
      case 'incentive':
        return reportModuleCheckList.reportTypeOptions;
      case 'covid19':
      case 'survey':
        return reportModuleCheckList.covidReportOptions;
      default:
        break;
    }
  };

  const getReportLabel = (name: string) => {
    switch (name) {
      case 'health':
        return 'HRA Status';
      case 'engagementcomparison':
        return 'User Type';
      default:
        return 'Report Type';
    }
  };

  const heathPlanRadio = [
    { name: 'All', value: 'both' },
    { name: 'Yes', value: 'Yes' },
    { name: 'No', value: 'No' },
  ];

  const deviceTypeRadio = [
    { name: 'Both', value: 2 },
    { name: 'Desktop Only', value: 0 },
    { name: 'App Only', value: 1 },
  ];

  const HraStatusRadio = [
    { name: 'Partial Data', value: 1 },
    { name: 'Complete Data', value: 2 },
  ];

  const userTypeRadio = [
    { name: 'All', value: '' },
    { name: 'Employee', value: 2 },
    { name: 'Spouse', value: 16 },
  ];

  const getCensusCustomFields = async () => {
    if (!_isEmpty(customeFieldsList)) {
      return;
    }
    setCustomeFieldsLoading(true);
    const res = await censusCustomeFields(getOneQuery, {
      order_by: 'id',
      order: 'DESC',
      organization_id: user.org_id,
      type: 'report',
    });
    if (res?.success === 1) {
      if (res?.data.length > 0) {
        setCustomeFieldsList(res?.data);
        res?.data.map((item: any) =>
          formik.setFieldValue(`custom_field_${item.id}`, EMPTY_STRING)
        );
      }
    } else {
      serverErrorToast(res);
    }
    setCustomeFieldsLoading(false);
  };

  const getChallengesList = async (filters: any) => {
    setChallengesLoading(true);
    const res = await challengesReportList(getOneQuery, {
      org_id: user.org_id,
      type: 'report',
      ...filters,
    });
    if (res?.success === 1) {
      if (res?.data.length > 0) {
        setChallengesList(res?.data);
      }
    } else {
      serverErrorToast(res);
    }
    setChallengesLoading(false);
  };

  const getGroupChallengesList = async (filters: any) => {
    setChallengeGroupLoading(true);
    const res = await challengesGroupReportList(getOneQuery, {
      org_id: user.org_id,
      type: 'report',
      ...filters,
    });
    if (res?.success === 1) {
      if (res?.data.length > 0) {
        setChallengeGroupList(res?.data);
      }
    } else {
      serverErrorToast(res);
    }
    setChallengeGroupLoading(false);
  };

  const getTeamChallengesList = async (filters: any) => {
    setChallengeTeamLoading(true);
    const res = await challengesTeamReportList(getOneQuery, {
      org_id: user.org_id,
      type: 'report',
      ...filters,
    });
    if (res?.success === 1) {
      if (res?.data.length > 0) {
        setChallengeTeamList(res?.data);
      }
    } else {
      serverErrorToast(res);
    }
    setChallengeTeamLoading(false);
  };

  const getQuizzesList = async () => {
    setQuizzesLoading(true);
    const res = await quizzesReportList(getOneQuery, {
      org_id: user.org_id,
      type: 'report',
    });
    if (res?.success === 1) {
      if (res?.data.length > 0) {
        setQuizzesList(res?.data);
      }
    } else {
      serverErrorToast(res);
    }
    setQuizzesLoading(false);
  };

  const getEventTypeList = async (
    values: any = {
      event_type: formik?.values?.event_type,
      department_id: formik?.values?.department_id,
      location_id: formik?.values?.location_id,
    }
  ) => {
    formik.setFieldValue('event_id', EMPTY_ARRAY);
    let props: any = {
      org_id: user.org_id,
      event_type: values?.event_type,
      created_by_user_id: user.id,
      role_id: user.role_id,
      department_id: !_isEmpty(values?.department_id)
        ? `${_join(_map(values?.department_id, 'id'), ',')}`
        : UNDEFINED,
      location_id: !_isEmpty(values?.location_id)
        ? `${_join(_map(values?.location_id, 'id'), ',')}`
        : UNDEFINED,
      // is_all: 1,
    };
    try {
      setEventLoading(true);
      const res = await eventReportList(getOneQuery, props);
      if (res?.success === 1) {
        setEventLoading(false);
        setEventList(res?.data);
      } else {
        setEventLoading(false);
        serverErrorToast(res);
      }
    } catch (error) {
      setEventLoading(false);
      serverErrorToast(error);
    } finally {
      setEventLoading(false);
    }
  };

  const getCampaignsList = async () => {
    let props: any = {
      company_id: user.org_id,
    };
    try {
      setCampaignsLoading(true);
      const res = await campaignsReportList(getOneQuery, props);
      if (res?.success === 1) {
        setCampaignsLoading(false);
        setCampaignsList(res?.data);
      } else {
        setCampaignsLoading(false);
        serverErrorToast(res);
      }
    } catch (error) {
      setCampaignsLoading(false);
      serverErrorToast(error);
    } finally {
      setCampaignsLoading(false);
    }
  };

  const getMyPlanTypeList = async (val: any) => {
    try {
      setEventLoading(true);
      const res = await myPlanReportList(getOneQuery, {
        order: 'ASC',
        order_by: 'id',
        org_id: user?.org_id,
        type: 1,
      });
      if (res?.success === 1) {
        setEventLoading(false);
        setMyPlanList(res?.data);
      } else {
        setEventLoading(false);
        serverErrorToast(res);
      }
    } catch (error) {
      setEventLoading(false);
      serverErrorToast(error);
    } finally {
      setEventLoading(false);
    }
  };

  useEffect(() => {
    if (reportModule) {
      if (
        reportModule !== 'login' &&
        reportModule !== 'appdownload' &&
        reportModule !== 'loginagreement'
      ) {
        formik.setFieldValue(
          'terminated_users',
          reportModuleCheckList.terminatedUserRadio[1]?.value
        );
      }
      if (
        reportModule === 'covid19' ||
        reportModule === 'reimbursement' ||
        reportModule === 'incentive'
      ) {
        getCensusCustomFields();
      }
      if (reportModule === 'reimbursement') {
        getReimbursementFormList();
      }
      if (reportModule === 'event') {
        getEventTypeList({
          event_type: '0',
          department_id: UNDEFINED,
          location_id: UNDEFINED,
        });
      }
      if (reportModule === 'myplan') {
        getMyPlanTypeList('0');
      }
      if (
        reportModule === 'incentive' ||
        reportModule === 'engagementcomparison'
      ) {
        getCampaignsList();
      }
      switch (reportModule) {
        case 'incentive':
          formik.setFieldValue('camp_id', EMPTY_ARRAY);
          formik.setFieldValue('notify_email', EMPTY_STRING);
          formik.setFieldValue('on_insurance_plan', heathPlanRadio[0]?.value);
          formik.setFieldValue(
            'report_type',
            reportModuleCheckList.reportTypeOptions[0]
          );
          break;
        case 'myplan':
          formik.setFieldValue('display_all', 0);
          formik.setFieldValue('engagement_report', 0);
          formik.setFieldValue('plan_id', EMPTY_ARRAY);
          formik.setFieldValue('notify_email', EMPTY_STRING);
          break;
        case 'challenge':
          formik.setFieldValue('challengestatus', {
            id: 2,
            title: 'All Challenge',
          });
          formik.setFieldValue('schedule_id', NULL);
          break;
        case 'covid19':
        case 'survey':
          formik.setFieldValue(
            'rtype',
            reportModuleCheckList.covidReportOptions[0]
          );
          break;
        case 'billboard':
          formik.setFieldValue('source', deviceTypeRadio[0]?.value);
          break;
        case 'event':
          formik.setFieldValue(
            'event_type',
            reportModuleCheckList.eventTypeRadio[0]?.value
          );
          formik.setFieldValue('event_id', EMPTY_ARRAY);
          break;
        case 'health':
          formik.setFieldValue(
            'source',
            reportModuleCheckList.dataSourcOptionsCheck
          );
          // formik.setFieldValue('on_insurance_plan', heathPlanRadio[0]?.value);
          // formik.setFieldValue('hra_status', HraStatusRadio[0]?.value);
          break;

        case 'quiz':
          formik.setFieldValue('quiz_id', NULL);
          break;
        case 'engagementcomparison':
          formik.setFieldValue('user_type', userTypeRadio[0]?.value);
          formik.setFieldValue('on_insurance_plan', heathPlanRadio[0]?.value);
          break;
        default:
          break;
      }
    }
  }, [reportModule]);

  const getReportList = (name: string, type: string) => {
    switch (name) {
      case 'myplan':
        return type === 'name'
          ? 'plan_id'
          : type === 'value'
          ? formik?.values?.plan_id || EMPTY_ARRAY
          : type === 'label'
          ? 'Plan'
          : myPlanList;
      case 'activity':
        return type === 'name'
          ? 'user'
          : type === 'value'
          ? formik?.values?.user || EMPTY_ARRAY
          : type === 'label'
          ? 'Users'
          : [];
      case 'event':
        return type === 'name'
          ? 'event_id'
          : type === 'value'
          ? formik?.values?.event_id || EMPTY_ARRAY
          : type === 'label'
          ? 'Events'
          : eventList;
      default:
        return type === 'name'
          ? 'camp_id'
          : type === 'value'
          ? formik?.values?.camp_id || EMPTY_ARRAY
          : type === 'label'
          ? 'Campaign List'
          : campaignsList;
    }
  };

  const handleSelectedPlans = (val: any) => {
    if (!Array.isArray(val) || val.length === 0) {
      setMinStartDate(null);
      setMaxEndDate(null);
      formik.setFieldValue('activity_start_date', null);
      formik.setFieldValue('activity_end_date', null);
      return;
    }

    // Collect valid start and end dates only (https://linear.app/zomo-health/issue/ZOMO-2628/41-start-and-end-date-not-auto-populating-and-error-message-shown)
    const startDates = _compact(
      _map(val, (item) => {
        if (item?.assign_plan?.startdate) {
          return moment(item.assign_plan.startdate);
        }
        return null;
      })
    );

    const endDates = _compact(
      _map(val, (item) => {
        if (item?.assign_plan?.enddate) {
          return moment(item.assign_plan.enddate);
        }
        return null;
      })
    );

    // Find min startdate and max enddate
    const minStartDate = startDates.length ? moment.min(startDates) : null;
    const maxEndDate = endDates.length ? moment.max(endDates) : null;

    setMinStartDate(minStartDate);
    formik.setFieldValue('activity_start_date', minStartDate);
    setMaxEndDate(maxEndDate);
    formik.setFieldValue('activity_end_date', maxEndDate);
  };

  useEffect(() => {
    if (formik?.values?.display_all) {
      setMinStartDate(null);
      setMaxEndDate(null);
      formik.setFieldValue('activity_start_date', null);
      formik.setFieldValue('activity_end_date', null);
      handleSelectedPlans(EMPTY_ARRAY);
    } else {
      handleSelectedPlans(formik?.values?.plan_id);
    }
  }, [formik?.values?.display_all]);

  const isDateRequired = _includes(['activity', 'health'], reportModule);

  return (
    <Fragment>
      {/* event type */}
      {reportModule === 'event' && (
        <RadioButton
          formik={formik}
          list={reportModuleCheckList.eventTypeRadio}
          name='event_type'
          label={'Event Type'}
          size={'small'}
          onChange={(val: any) => {
            getEventTypeList({
              event_type: val,
              department_id: formik?.values?.department_id,
              location_id: formik?.values?.location_id,
            });
          }}
        />
      )}

      {reportModule === 'myplan' && (
        <Fragment>
          <ControlledCheckbox
            formik={formik}
            name='display_all'
            label='All Plans'
            tooltip={false}
          />
          {!formik?.values?.display_all ? (
            <SelectBox
              list={getReportList(reportModule, 'list')}
              formik={formik}
              name={getReportList(reportModule, 'name')}
              value={getReportList(reportModule, 'value')}
              label={getReportList(reportModule, 'label')}
              optionKey='name'
              mb={'0'}
              multiple
              maxWidth={{ lg: 'calc(50% - 12px)' }}
              onDropdownOpen={() => getMyPlanTypeList('0')}
              onChange={(val: any) => {
                handleSelectedPlans(val);
              }}
              required
            />
          ) : (
            <ControlledCheckbox
              formik={formik}
              name='engagement_report'
              label='Engagement Report'
              tooltip={false}
            />
          )}
        </Fragment>
      )}
      {reportModule === 'quicklink' && (
        <Stack width={'100%'}>
          <ControlledCheckbox
            formik={formik}
            name='all_documentlink'
            label='All Document Link'
            tooltip={true}
            title='By default all is considered if none is selected'
          />
          {!formik.values?.all_documentlink && (
            <SelectBox
              list={quicklinkList}
              loading={quicklinkLoading}
              onDropdownOpen={() => getQuicklinkList()}
              formik={formik}
              name={'qld_id'}
              value={formik.values.qld_id}
              label={'Document Link'}
              optionKey='title'
              mb={'0'}
              multiple
            />
          )}
        </Stack>
      )}
      {reportModule === 'fitnessvideo' && (
        <Stack width={'100%'}>
          <ControlledCheckbox
            formik={formik}
            name='all_videos'
            label='All Videos'
            tooltip={true}
            title='By default all is considered if none is selected'
          />
          {!formik.values?.all_videos && (
            <SelectBox
              list={fitVideoList}
              loading={fitVideoListLoading}
              onDropdownOpen={() =>
                dispatch(
                  getFitnessVideoList(getListQuery, {
                    org_id: user.org_id,
                    order: 'ASC',
                    type: 'report',
                  })
                )
              }
              formik={formik}
              name={'v_id'}
              value={formik.values.v_id}
              label={'Videos'}
              optionKey='name'
              mb={'0'}
              multiple
            />
          )}
        </Stack>
      )}
      {reportModule === 'activity' && (
        <SelectBox
          list={userList}
          formik={formik}
          value={formik.values.users}
          name='users'
          label={'All Users'}
          placeHolder='- Select Users -'
          onDropdownOpen={() => getUserList()}
          optionKey='code_full_name'
          loading={userLoading}
          mb={'0'}
          multiple
        />
      )}

      {reportModule === 'engagementcomparison' && (
        <SelectBox
          list={campaignsList}
          formik={formik}
          name='campaign_id'
          value={formik?.values?.campaign_id}
          label='Campaign List'
          optionKey='campaign_name'
          mb={'0'}
          required
        />
      )}

      {reportModule === 'incentive' && (
        <Stack width={'100%'}>
          <ControlledCheckbox
            formik={formik}
            name='all_campaigns'
            label='All Campaign'
            tooltip={true}
            title='By default all is considered if none is selected'
          />
          {formik?.values?.all_campaigns === 0 && (
            <SelectBox
              loading={campaignsLoading}
              list={getReportList(reportModule, 'list')}
              formik={formik}
              name={getReportList(reportModule, 'name')}
              value={getReportList(reportModule, 'value')}
              label={getReportList(reportModule, 'label')}
              optionKey='campaign_name'
              mb={'0'}
              multiple
              maxWidth={{ lg: 'calc(50% - 12px)' }}
            />
          )}
        </Stack>
      )}

      {/* health plan */}
      {(reportModule === 'incentive' ||
        reportModule === 'engagementcomparison') && (
        <Fragment>
          {reportModule === 'engagementcomparison' && (
            <RadioButton
              formik={formik}
              list={userTypeRadio}
              name='user_type'
              label={'User Type'}
              size={'small'}
            />
          )}
          <RadioButton
            formik={formik}
            list={heathPlanRadio}
            name='on_insurance_plan'
            label={'On Health Plan'}
            size={'small'}
          />
        </Fragment>
      )}

      {/* department & location */}
      {reportModule !== 'activity' &&
        reportModule !== 'biometrics' &&
        reportModule !== 'appdownload' &&
        reportModule !== 'campaignannual' && (
          <Stack
            direction={{ sm: 'column', md: 'row' }}
            gap={{ xs: '16px', md: '24px' }}
          >
            <Stack width={'100%'}>
              <ControlledCheckbox
                formik={formik}
                name='all_departments'
                label='All Departments'
                tooltip={true}
                title='By default all is considered if none is selected'
              />
              {!formik.values?.all_departments && (
                <SelectBox
                  list={departmentList}
                  loading={deptLoading}
                  formik={formik}
                  name={`department_id`}
                  value={formik?.values?.department_id}
                  label='Department'
                  optionKey='dept_name'
                  mb={'0'}
                  multiple
                  onChange={(selectedValue: any) =>
                    reportModule === 'event' &&
                    getEventTypeList({
                      event_type: formik?.values?.event_type,
                      department_id: selectedValue,
                      location_id: formik?.values?.location_id,
                    })
                  }
                />
              )}
            </Stack>
            <Stack width={'100%'}>
              <ControlledCheckbox
                formik={formik}
                name='all_locations'
                label='All Locations'
                tooltip={true}
                title='By default all is considered if none is selected'
              />
              {!formik.values?.all_locations && (
                <SelectBox
                  list={locationList}
                  loading={locLoading}
                  formik={formik}
                  name={`location_id`}
                  value={formik?.values?.location_id}
                  label='Location'
                  optionKey='location_name'
                  mb={'0'}
                  multiple
                  onChange={(selectedValue: any) =>
                    reportModule === 'event' &&
                    getEventTypeList({
                      event_type: formik?.values?.event_type,
                      department_id: formik?.values?.department_id,
                      location_id: selectedValue,
                    })
                  }
                />
              )}
            </Stack>
          </Stack>
        )}
      {/* event List */}
      {reportModule === 'event' && (
        <Stack width={'100%'}>
          <ControlledCheckbox
            formik={formik}
            name='all_events'
            label='All Events'
            tooltip={true}
            title='By default all is considered if none is selected'
          />
          {formik?.values?.all_events === 0 && (
            <SelectBox
              loading={eventLoading}
              list={getReportList(reportModule, 'list')}
              formik={formik}
              name={getReportList(reportModule, 'name')}
              value={getReportList(reportModule, 'value')}
              label={getReportList(reportModule, 'label')}
              optionKey={reportModule === 'event' ? 'event_name' : 'title'}
              mb={'0'}
              multiple
              maxWidth={{ lg: 'calc(50% - 12px)' }}
            />
          )}
        </Stack>
      )}
      {/* Quizzes */}
      {reportModule === 'quiz' && (
        <SelectBox
          list={quizzesList}
          formik={formik}
          name={`quiz_id`}
          value={formik?.values?.quiz_id}
          label='Quizzes'
          optionKey='quiz_name'
          onDropdownOpen={getQuizzesList}
          loading={quizzesLoading}
          mb={'0'}
          required
        />
      )}
      {/* Challenge */}
      {reportModule === 'challenge' && (
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <SelectBox
            list={[
              { title: 'All Challenge', id: 2 },
              { title: 'Active Challenge', id: 1 },
              { title: 'Inactive Challenge', id: 0 },
            ]}
            formik={formik}
            name={`challengestatus`}
            value={formik?.values?.challengestatus}
            label='Challenge Status'
            optionKey='title'
            onChange={(selectedValue: any) => {
              formik.setFieldValue('schedule_id', NULL);
              getChallengesList({
                challengestatus: selectedValue?.id,
              });
            }}
            mb={'0'}
            disableClearable
          />
          <SelectBox
            list={challengesList}
            formik={formik}
            name={`schedule_id`}
            value={formik?.values?.schedule_id}
            label='Challenges'
            optionKey='custom_cname'
            loading={challengesLoading}
            onDropdownOpen={() => {
              formik.setFieldValue('schedule_id', NULL);
              getChallengesList({
                challengestatus: 2,
              });
            }}
            onChange={(selectedValue: any) => {
              resetChallengesSelectBoxValue();
              if (selectedValue?.is_group === 1) {
                getGroupChallengesList({
                  schedule_id: selectedValue?.id,
                });
              }
              if (selectedValue?.is_team === 1) {
                getTeamChallengesList({
                  schedule_id: selectedValue?.id,
                });
              }
            }}
            mb={'0'}
            required
          />
        </Stack>
      )}
      {formik?.values?.schedule_id && (
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          {formik?.values?.schedule_id?.is_group === 1 && (
            <Stack width={'100%'}>
              <ControlledCheckbox
                formik={formik}
                name='all_group_id'
                label='All Groups'
                tooltip={true}
                title='By default all is considered if none is selected'
              />
              {!formik.values?.all_group_id && (
                <SelectBox
                  list={challengeGroupList}
                  formik={formik}
                  name={`group_id`}
                  value={formik?.values?.group_id}
                  label='Select Groups'
                  optionKey='name'
                  mb={'0'}
                  loading={challengeGroupLoading}
                  multiple
                />
              )}
            </Stack>
          )}
          {formik?.values?.schedule_id?.is_team === 1 && (
            <Stack width={'100%'}>
              <ControlledCheckbox
                formik={formik}
                name='all_team_id'
                label='All Teams'
                tooltip={true}
                title='By default all is considered if none is selected'
              />
              {!formik.values?.all_team_id && (
                <SelectBox
                  list={challengeTeamList}
                  formik={formik}
                  name={`team_id`}
                  value={formik?.values?.team_id}
                  label='Select Teams'
                  optionKey='tname'
                  mb={'0'}
                  loading={challengeTeamLoading}
                  multiple
                />
              )}
            </Stack>
          )}
        </Stack>
      )}

      {/* country, state, city */}
      {(reportModule === 'incentive' ||
        reportModule === 'covid19' ||
        reportModule === 'health' ||
        reportModule === 'emotionalwellbeing' ||
        reportModule === 'survey' ||
        reportModule === 'myplan') && (
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <Stack width={'100%'}>
            <ControlledCheckbox
              formik={formik}
              name='all_work_countries'
              label={
                reportModule === 'incentive'
                  ? 'All Countries'
                  : 'All Work Countries'
              }
              tooltip={true}
              title='By default all is considered if none is selected'
            />
            {!formik.values?.all_work_countries && (
              <SelectBox
                list={countryList}
                formik={formik}
                name={`country`}
                value={formik?.values?.country}
                label='Work Country'
                optionKey='name'
                mb={'0'}
                multiple
              />
            )}
          </Stack>
          <Stack width={'100%'}>
            <ControlledCheckbox
              formik={formik}
              name='all_work_states'
              label={
                reportModule === 'incentive' ? 'All States' : 'All Work States'
              }
              tooltip={true}
              title='By default all is considered if none is selected'
            />
            {!formik.values?.all_work_states && (
              <SelectBox
                list={stateList}
                formik={formik}
                name={`state`}
                value={formik?.values?.state}
                label='Work State'
                optionKey='stateName'
                mb={'0'}
                multiple
              />
            )}
          </Stack>
          <Stack width={'100%'}>
            <ControlledCheckbox
              formik={formik}
              name='all_work_cities'
              label={
                reportModule === 'incentive' ? 'All Cities' : 'All Work Cities'
              }
              tooltip={true}
              title='By default all is considered if none is selected'
            />
            {!formik.values?.all_work_cities && (
              <SelectBox
                list={cityList}
                formik={formik}
                name={`city`}
                value={formik?.values?.city}
                label='Work City'
                optionKey='city'
                mb={'0'}
                multiple
              />
            )}
          </Stack>
        </Stack>
      )}

      {/* report type */}
      {(reportModule === 'incentive' || reportModule === 'myplan') && (
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          {reportModule !== 'myplan' && (
            <Fragment>
              <SelectBox
                list={getReportOptions(reportModule)}
                formik={formik}
                name={`report_type`}
                value={formik?.values?.report_type}
                label={getReportLabel(reportModule)}
                optionKey='title'
                mb={'0'}
                maxWidth={{ lg: 'calc(50% - 12px)' }}
              />
            </Fragment>
          )}
          <Input
            formik={formik}
            name='notify_email'
            label='Notification Email'
            maxWidth={{ lg: 'calc(50% - 12px)' }}
          />
        </Stack>
      )}

      {/* covid 19 */}
      {(reportModule === 'covid19' || reportModule === 'incentive') && (
        <Stack direction='column' spacing={3}>
          {Array.from({ length: Math.ceil(customeFieldsList.length / 3) }).map(
            (_, rowIndex) => (
              <Stack
                key={rowIndex}
                direction={{ sm: 'column', md: 'row' }}
                spacing={{ xs: '16px', md: '24px' }}
              >
                {customeFieldsList
                  .slice(rowIndex * 3, rowIndex * 3 + 3)
                  .map((field: any, index: any) => (
                    <Input
                      key={index}
                      formik={formik}
                      name={`custom_field_${field.id}`} // Unique name for each field
                      label={field.title}
                      maxWidth={{ lg: 'calc(100%)' }}
                    />
                  ))}
              </Stack>
            )
          )}
        </Stack>
      )}

      {reportModule === 'reimbursement' && (
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <SelectBox
            list={reimbursementFormList}
            formik={formik}
            name={`form_id`}
            value={formik?.values?.form_id}
            onChange={(selectedValue: any) =>
              getReimbursementActivityList(selectedValue)
            }
            label='Reimbursement Form'
            optionKey='title'
            mb={'0'}
            loading={reimbursementFormLoading}
            required
          />
          <SelectBox
            list={reimbursementActivityList}
            formik={formik}
            name={`activity_id`}
            value={formik?.values?.activity_id}
            label='Select Reimbursement Type'
            optionKey='activity_name'
            mb={'0'}
            loading={reimbursementActivityLoading}
            required
          />
        </Stack>
      )}

      {/* covid 19 */}
      {(reportModule === 'covid19' || reportModule === 'survey') && (
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <SelectBox
            list={getReportOptions(reportModule)}
            formik={formik}
            name={`rtype`}
            label={getReportLabel(reportModule)}
            optionKey='title'
            mb={'0'}
            disableClearable
          />
          {reportModule !== 'survey' && (
            <Fragment>
              <SelectBox
                list={reportModuleCheckList.vaccinatedOptions}
                formik={formik}
                name={`vaccinated`}
                label={'Are You Vaccinated'}
                optionKey='title'
                mb={'0'}
                disableClearable
              />
              <SelectBox
                formik={formik}
                list={reportModuleCheckList.eligibleOptions}
                name='eligibletowork'
                label={'Eligible To Come To Work'}
                optionKey='title'
                mb={'0'}
                disableClearable
              />
            </Fragment>
          )}
        </Stack>
      )}
      {/* date range */}
      {reportModule === 'myplan' && (
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <DatePicker
            formik={formik}
            name={`activity_start_date`}
            value={minStartDate || formik?.values?.activity_start_date}
            label='Date Range (From)'
            maxWidth={{ lg: 'calc(50% - 12px)' }}
            // maxDate={moment()}
            disableClearable
          />
          <DatePicker
            formik={formik}
            name={`activity_end_date`}
            value={maxEndDate || formik?.values?.activity_end_date}
            // maxDate={moment()}
            label='Date Range (To)'
            disableClearable
          />
        </Stack>
      )}
      {(reportModule === 'incentive' ||
        reportModule === 'covid19' ||
        reportModule === 'quicklink' ||
        reportModule === 'fitnessvideo' ||
        reportModule === 'billboard' ||
        reportModule === 'health' ||
        reportModule === 'quiz' ||
        reportModule === 'emotionalwellbeing' ||
        reportModule === 'survey' ||
        reportModule === 'engagementcomparison' ||
        reportModule === 'reimbursement' ||
        reportModule === 'activity') && (
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <DatePicker
            formik={formik}
            name={`start_date`}
            value={formik?.values?.start_date}
            label='Date Range (From)'
            maxWidth={{ lg: 'calc(50% - 12px)' }}
            maxDate={formik?.values?.end_date}
            disableFuture={_includes(
              ['activity', 'health', 'engagementcomparison', 'billboard'],
              reportModule
            )}
            required={isDateRequired}
          />
          {reportModule !== 'engagementcomparison' && (
            <DatePicker
              formik={formik}
              name={`end_date`}
              value={formik?.values?.end_date}
              minDate={formik?.values?.start_date}
              label='Date Range (To)'
              disableFuture={_includes(
                ['activity', 'health', 'billboard'],
                reportModule
              )}
              required={isDateRequired}
            />
          )}
        </Stack>
      )}

      {reportModule === 'health' && (
        <Fragment>
          <Stack direction={'column'} gap={'14px'}>
            <Typography color={'var(--placeholder-text-color)'}>
              Data Source:
            </Typography>
            <CheckBoxGroup
              list={formik?.values?.source}
              onClick={(newList: any) =>
                formik.setFieldValue('source', newList)
              }
            />
          </Stack>
          {/* <RadioButton
            formik={formik}
            list={HraStatusRadio}
            name='hra_status'
            label={'Hra Status'}
            size={'small'}
          /> */}
        </Fragment>
      )}

      {/* device type  - billboard */}
      {reportModule === 'billboard' && (
        <RadioButton
          formik={formik}
          list={deviceTypeRadio}
          name='source'
          label={'Device Type'}
          size={'small'}
        />
      )}

      {/* user type */}
      {reportModule === 'login' && (
        <Fragment>
          <RadioButton
            formik={formik}
            list={reportModuleCheckList.selectAccess}
            name='access'
            label={'Select Access'}
            size={'small'}
          />
          <RadioButton
            formik={formik}
            list={reportModuleCheckList.loginType}
            name='logintype'
            label={'Login Type'}
            size={'small'}
          />
        </Fragment>
      )}

      {/* terminate user */}
      {(reportModule === 'incentive' ||
        reportModule === 'challenge' ||
        reportModule === 'covid19' ||
        reportModule === 'quicklink' ||
        reportModule === 'fitnessvideo' ||
        reportModule === 'billboard' ||
        reportModule === 'health' ||
        reportModule === 'activity' ||
        reportModule === 'emotionalwellbeing' ||
        reportModule === 'survey' ||
        reportModule === 'engagementcomparison' ||
        reportModule === 'login' ||
        reportModule === 'appdownload' ||
        reportModule === 'loginagreement') && (
        <Fragment>
          <RadioButton
            formik={formik}
            list={reportModuleCheckList.terminatedUserRadio}
            name='terminated_users'
            label={'Terminated Users:'}
            size={'small'}
          />
        </Fragment>
      )}

      {/* access type */}
      {(reportModule === 'login' ||
        reportModule === 'appdownload' ||
        reportModule === 'loginagreement') && (
        <Fragment>
          <RadioButton
            formik={formik}
            list={reportModuleCheckList.accessType}
            name='access_type'
            label={'Access Type'}
            size={'small'}
          />
          {(formik.values.access_type === 2 ||
            formik.values.access_type === 3) && (
            <Stack
              direction={{ sm: 'column', md: 'row' }}
              gap={{ xs: '16px', md: '24px' }}
            >
              <DatePicker
                formik={formik}
                name={`start_date`}
                value={formik?.values?.start_date}
                label='Date Range (From)'
                maxDate={formik?.values?.end_date}
                disableFuture
                required
              />
              {formik.values.access_type === 3 && (
                <DatePicker
                  formik={formik}
                  name={`end_date`}
                  value={formik?.values?.end_date}
                  label='Date Range (To)'
                  minDate={formik?.values?.start_date}
                  disableFuture
                  required
                />
              )}
            </Stack>
          )}
          {reportModule === 'appdownload' && (
            <RadioButton
              formik={formik}
              list={reportModuleCheckList.platformType}
              name='platform'
              label={'Platform'}
              size={'small'}
            />
          )}
        </Fragment>
      )}

      {reportModule === 'login' && (
        <ControlledCheckbox
          formik={formik}
          name='is_detail'
          label='Detail Report'
          tooltip={false}
        />
      )}
    </Fragment>
  );
};

export default ReportFields;
