import { FormikProps } from 'formik';
import Stack from '@mui/material/Stack';
import { Fragment, useEffect, useState } from 'react';
import SelectBox from '@/components/SelectBox';
import { reportModuleCheckList } from '@common/mocks/reports';
import { countryList } from '@common/mocks/defaults';
import { EMPTY_ARRAY, UNDEFINED, NULL } from '@common/constants/defaults';
import DatePicker from '@/components/DatePicker';
import RadioButton from '@/components/RadioButton';
import ROLE from '@common/constants/roles';
import ControlledCheckbox from '@/components/CheckBox';
import Typography from '@mui/material/Typography';
import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import Box from '@mui/material/Box';
import _map from 'lodash/map';
import _includes from 'lodash/includes';
import _isEmpty from 'lodash/isEmpty';
import _size from 'lodash/size';
import _join from 'lodash/join';
import {
  getDepartmentsList,
  getLocationsList,
  myPlanReportList,
  challengesReportList,
  quizzesReportList,
  eventReportList,
  eventSlotReportList,
} from '@/redux/actions/oragnizationActions/organization';
import {
  getActivitiesList,
  getActivityFormList,
} from '@/redux/actions/oragnizationActions/forms';
import useAuth from '@/contexts/useAuth';
import {
  setDepartmentList,
  setLocationList,
} from '@/redux/slices/organizationSlices/organizationSlice';
import { getMultipleSelectBoxIds } from '@common/helpers/defaults';
import { useServerToast } from '@/utils/serverError';
import { setCampaignList } from '@/redux/slices/organizationSlices/incentiveSlice';
import { getCampaignsList } from '@/redux/actions/oragnizationActions/incentive';
import { getQuickLinksListRecord } from '@/redux/actions/oragnizationActions/quicklink';
import { setQuicklinkDocumentList } from '@/redux/slices/organizationSlices/documentSlice';
import { getFitnessVideoList } from '@/redux/actions/oragnizationActions/Media';
import { getUsersList } from '@/redux/actions/oragnizationActions/users';
import { setUserLists } from '@/redux/slices/organizationSlices/usersSlice';
import { useApiQueries } from '@/api';

interface Props {
  reportFields: any;
  formik: FormikProps<any>;
  loading: boolean;
  editId?: number | string | null;
  setDefaultReportFields: (moduleId: number) => void;
}

const ReportFields = ({
  reportFields,
  formik,
  loading,
  editId,
  setDefaultReportFields,
}: Props) => {
  const { getListQuery, getOneQuery } = useApiQueries();
  const { user } = useAuth();
  const dispatch = useDispatch();
  const serverErrorToast = useServerToast();
  const { preloadedContent } = useSelector((state: RootState) => state.report);
  const [deptLoading, setDeptLoading] = useState(false);
  const [locLoading, setLocLoading] = useState(false);
  const [campaignLoading, setCampaignLoading] = useState(false);
  const [quicklinkLoading, setQuicklinkLoading] = useState(false);
  const [challengesLoading, setChallengesLoading] = useState(false);
  const [planLoading, setPlanLoading] = useState(false);
  const [planList, setPlanList] = useState<any>([]);
  const [challengesList, setChallengesList] = useState<any>([]);
  const [userLoading, setUserLoading] = useState(false);
  const [stateList, setStateList] = useState<any>([]);
  const [cityList, setCityList] = useState<any>([]);
  const [reimbursementFormLoading, setReimbursementFormLoading] =
    useState(false);
  const [reimbursementActivityLoading, setReimbursementActivityLoading] =
    useState(false);
  const [reimbursementFormList, setReimbursementFormList] = useState<any>([]);
  const [reimbursementActivityList, setReimbursementActivityList] =
    useState<any>([]);
  const [quizzesLoading, setQuizzesLoading] = useState(false);
  const [quizzesList, setQuizzesList] = useState<any>([]);
  const [eventLoading, setEventLoading] = useState(false);
  const [eventList, setEventList] = useState<any>([]);
  const [eventSlotLoading, setEventSlotLoading] = useState(false);
  const [eventSlotList, setEventSlotList] = useState<any>([]);

  const { departmentList, locationList } = useSelector(
    (state: RootState) => state.organization
  );
  const { campaignsList } = useSelector((state: RootState) => state.incentive);
  const { userLists } = useSelector((state: RootState) => state.users);
  const { quicklinkDocumentList } = useSelector(
    (state: RootState) => state.document
  );
  const { fitVideoListLoading, fitVideoList } = useSelector(
    (state) => state.media
  );

  const getReportOptions = (id: number) => {
    switch (id) {
      case 1:
        return reportModuleCheckList.reportTypeOptions;
      case 4:
      case 13:
        return reportModuleCheckList.covidReportOptions;
      case 14:
        return reportModuleCheckList.userTypeReportOptions;
      default:
        break;
    }
  };
  const getReportLabel = (id: number) => {
    switch (id) {
      case 14:
        return 'User Type';
      default:
        return 'Report Type';
    }
  };

  const moduleItemList = (id: number) => {
    switch (id) {
      case 2:
        return {
          optionKey: 'name',
          list: planList,
          label: 'Select Plan',
          all: 'Plans',
        };
      case 3:
        return {
          optionKey: 'custom_cname',
          list: challengesList,
          label: 'Select Challenge',
        };
      case 5:
        return {
          optionKey: 'title',
          list: quicklinkDocumentList,
          label: 'Select Document Link',
          all: 'Document Links',
        };
      case 6:
        return {
          optionKey: 'name',
          list: fitVideoList,
          label: 'Select Video',
          all: 'Videos',
        };
      case 9:
        return {
          optionKey: 'name',
          list: eventList,
          label: 'Select Event',
        };
      case 10:
        return {
          optionKey: 'code_full_name',
          list: userLists,
          label: 'Select Users',
          all: 'Users',
        };
      case 11:
        return {
          optionKey: 'quiz_name',
          list: quizzesList,
          label: 'Select Quizzes',
        };
      case 15:
        return {
          optionKey: 'title',
          list: reimbursementFormList,
          label: 'Select Reimbursement Form',
        };
      default:
        return {
          optionKey: 'campaign_name',
          list: campaignsList,
          label: 'Select Campaign',
          all: 'Campaigns',
        };
    }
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
      dispatch(setDepartmentList(res?.data));
    } else {
      serverErrorToast(res);
    }
    setDeptLoading(false);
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
      dispatch(setLocationList(res?.data));

      setLocationList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setLocLoading(false);
  };

  const getCampaignList = async () => {
    setCampaignLoading(true);
    const res = await getCampaignsList(getListQuery, {
      company_id: user.org_id,
      status: 1,
    });
    if (res?.success === 1) {
      dispatch(setCampaignList(res?.data));
    } else {
      serverErrorToast(res);
    }
    setCampaignLoading(false);
  };

  const getPlansList = async () => {
    setPlanLoading(true);
    const res = await myPlanReportList(getListQuery, {
      order: 'ASC',
      order_by: 'id',
      org_id: user?.org_id,
      type: 1,
    });
    if (res?.success === 1) {
      setPlanList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setPlanLoading(false);
  };

  const getQuicklinkList = async () => {
    if (!_isEmpty(quicklinkDocumentList)) {
      return;
    }
    setQuicklinkLoading(true);
    const res = await getQuickLinksListRecord(getListQuery, {
      c_companies_id: user.org_id,
    });
    if (res?.success === 1) {
      dispatch(setQuicklinkDocumentList(res?.data));
    } else {
      serverErrorToast(res);
    }
    setQuicklinkLoading(false);
  };

  const getEventList = async (values: any) => {
    let props: any = {
      org_id: user.org_id,
      event_type: values?.event_type,
      created_by_user_id: user.id,
      role_id: user.role_id,
      department_id: !_isEmpty(values?.f_department)
        ? `${_join(_map(values?.f_department, 'id'), ',')}`
        : UNDEFINED,
      location_id: !_isEmpty(values?.f_location)
        ? `${_join(_map(values?.f_location, 'id'), ',')}`
        : UNDEFINED,
      // is_all: 1,
    };
    formik.setFieldValue('event_list', EMPTY_ARRAY);
    formik.setFieldValue('event_dates', EMPTY_ARRAY);
    try {
      setEventLoading(true);
      const res = await eventReportList(getOneQuery, props);
      if (res?.success === 1) {
        setEventLoading(false);
        setEventList(res?.data);
        getEventSlotList(res?.data);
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

  const getEventSlotList = async (list: any) => {
    let props: any = {
      org_id: user.org_id,
      id: getMultipleSelectBoxIds(list) || getMultipleSelectBoxIds(eventList),
    };
    try {
      setEventSlotLoading(true);
      const res = await eventSlotReportList(getOneQuery, props);
      if (res?.success === 1) {
        setEventSlotLoading(false);
        setEventSlotList(res?.data);
      } else {
        setEventSlotLoading(false);
        serverErrorToast(res);
      }
    } catch (error) {
      setEventSlotLoading(false);
      serverErrorToast(error);
    } finally {
      setEventSlotLoading(false);
    }
  };

  const getUserList = async () => {
    if (!_isEmpty(userLists)) {
      return;
    }
    setUserLoading(true);
    const res = await getUsersList(getListQuery, {
      role_id: [ROLE.REGISTERED, ROLE.SPOUSE],
      org_id: user.org_id,
      status: 1,
      type: 1,
    });
    if (res?.success === 1) {
      dispatch(setUserLists(res?.data));
    } else {
      serverErrorToast(res);
    }
    setUserLoading(false);
  };

  const getChallengesList = async (filters: any) => {
    // if (!filters?.challenge_type?.id) return;
    setChallengesLoading(true);
    const res = await challengesReportList(getListQuery, {
      challengestatus: filters?.challenge_status?.id,
      // challenge_type: filters?.challenge_type?.id,
      org_id: user.org_id,
      type: 'report',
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
    setReimbursementActivityLoading(true);
    const res = await getActivitiesList(getListQuery, {
      id: selectedValue?.[0]?.activity_id,
      activity_display: '0',
    });
    if (res?.success === 1) {
      formik.setFieldValue('activity_id', res?.data?.[0] || NULL);
      setReimbursementActivityList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setReimbursementActivityLoading(false);
  };

  const getQuizzesList = async () => {
    setQuizzesLoading(true);
    const res = await quizzesReportList(getListQuery, {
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

  useEffect(() => {
    if (!_isEmpty(locationList)) {
      const stateMap = Object.values(
        locationList?.reduce((acc: any, item: any) => {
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
        locationList?.reduce((acc: any, item: any) => {
          if (!acc[item.city]) {
            acc[item.city] = { id: item.id, city: item.city };
          }
          return acc;
        }, {})
      );

      setStateList(stateMap);
      setCityList(cityMap);
    }
  }, [locationList]);

  const clearFieldsOnModuleChange = (report: any) => {
    formik.resetForm({
      values: {
        ...formik.values,
        module_id: report,
        report_fields: formik.values.report_fields,
        ...reportFields,
      },
    });
  };

  const isDateRequired = _includes([9, 10], formik.values.module_id?.id);

  return (
    <Fragment>
      <SelectBox
        list={
          _map(preloadedContent?.report_list, (item, key) => ({
            id: parseInt(key),
            label: item,
          })) || []
        }
        formik={formik}
        name={`module_id`}
        value={formik?.values?.module_id}
        label='Reports'
        optionKey='label'
        mb={'0'}
        onChange={(value: any) => {
          clearFieldsOnModuleChange(value);
          formik.setErrors({});
          formik.setTouched({});
          setDefaultReportFields(value?.id);
          if (value?.id === 8) {
            getEventList({
              event_type: formik?.values?.event_type,
              f_department: formik?.values?.f_department,
              f_location: formik?.values?.f_location,
            });
          }
        }}
        required
        loading={loading}
        disabled={editId}
      />
      {/* for challenge */}
      {formik.values.module_id?.id === 3 && (
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <SelectBox
            list={reportModuleCheckList.challengeStatusOptions}
            formik={formik}
            name={`challenge_status`}
            value={formik?.values?.challenge_status}
            label='Challenge Status'
            optionKey='title'
            mb={'0'}
            disableClearable
          />
          {/* <SelectBox
            list={reportModuleCheckList.challengeTypeOptions}
            formik={formik}
            name={`challenge_type`}
            value={formik?.values?.challenge_type}
            label='Challenge Type'
            optionKey='title'
            mb={'0'}
            disableClearable
            required
          /> */}
        </Stack>
      )}
      {/* module items */}
      {_includes(
        [1, 2, 3, 5, 6, 9, 10, 11, 14, 15],
        formik.values.module_id?.id
      ) && (
        <Fragment>
          {formik.values.module_id?.id !== 9 && (
            <Box>
              {!_includes([3, 11, 15], formik?.values?.module_id?.id) && (
                <ControlledCheckbox
                  formik={formik}
                  name='all_module_items'
                  label={`All ${
                    moduleItemList(formik.values.module_id?.id)?.all
                  }`}
                  tooltip={true}
                  title='By default all is considered if none is selected'
                />
              )}
              {formik?.values?.all_module_items === 0 && (
                <SelectBox
                  list={moduleItemList(formik.values.module_id?.id).list}
                  formik={formik}
                  name={`f_module_items`}
                  label={moduleItemList(formik.values.module_id?.id).label}
                  onDropdownOpen={() => {
                    if (
                      formik.values.module_id?.id === 1 ||
                      formik.values.module_id?.id === 14
                    ) {
                      getCampaignList();
                    }
                    if (formik.values.module_id?.id === 2) {
                      getPlansList();
                    }
                    if (formik.values.module_id?.id === 3) {
                      getChallengesList(formik.values);
                    }
                    if (formik.values.module_id?.id === 5) {
                      getQuicklinkList();
                    }
                    if (formik.values.module_id?.id === 15) {
                      getReimbursementFormList();
                    }
                    if (formik.values.module_id?.id === 11) {
                      getQuizzesList();
                    }
                    if (formik.values.module_id?.id === 6) {
                      dispatch(
                        getFitnessVideoList(getListQuery, {
                          org_id: user.org_id,
                          order: 'ASC',
                          type: 1,
                        })
                      );
                    }
                    if (formik.values.module_id?.id === 10) {
                      getUserList();
                    }
                  }}
                  required={
                    _includes([3, 11, 15], formik?.values?.module_id?.id)
                      ? true
                      : false
                  }
                  loading={
                    campaignLoading ||
                    planLoading ||
                    challengesLoading ||
                    quicklinkLoading ||
                    fitVideoListLoading ||
                    userLoading ||
                    reimbursementFormLoading ||
                    quizzesLoading
                  }
                  onChange={async (selectedValue: any) => {
                    await formik.setFieldTouched('f_module_items', true);
                    if (
                      formik.values.module_id?.id === 15 &&
                      _size(selectedValue) > 0
                    ) {
                      getReimbursementActivityList(selectedValue);
                    } else {
                      formik.setFieldValue('activity_id', NULL);
                    }
                  }}
                  optionKey={
                    moduleItemList(formik.values.module_id?.id).optionKey
                  }
                  mb={'0'}
                  multiple
                />
              )}
            </Box>
          )}
          {_includes([1, 9, 14], formik.values.module_id?.id) && (
            <SelectBox
              list={reportModuleCheckList.onHealthPlan}
              formik={formik}
              name={`f_health_plans`}
              value={formik?.values?.f_health_plans}
              label='On Health Plan'
              optionKey='name'
              mb={'0'}
            />
          )}
          {formik.values.module_id?.id === 2 &&
            formik?.values?.all_module_items === 1 && (
              <ControlledCheckbox
                formik={formik}
                name='f_engagement_report'
                label='Engagement Report'
                tooltip={false}
                width='100%'
              />
            )}
          {formik.values.module_id?.id === 15 && (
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
          )}
        </Fragment>
      )}
      {formik.values.module_id?.id === 8 && (
        <RadioButton
          formik={formik}
          list={reportModuleCheckList.eventTypeRadio}
          name='event_type'
          label={'Event Type'}
          size={'small'}
          onChange={(val: any) => {
            getEventList({
              event_type: val,
              f_department: formik?.values?.f_department,
              f_location: formik?.values?.f_location,
            });
          }}
        />
      )}
      {/* department & location */}
      {(formik.values.module_id?.id === 1 ||
        formik.values.module_id?.id === 2 ||
        formik.values.module_id?.id === 3 ||
        formik.values.module_id?.id === 4 ||
        formik.values.module_id?.id === 5 ||
        formik.values.module_id?.id === 6 ||
        formik.values.module_id?.id === 7 ||
        formik.values.module_id?.id === 8 ||
        formik.values.module_id?.id === 9 ||
        formik.values.module_id?.id === 11 ||
        formik.values.module_id?.id === 12 ||
        formik.values.module_id?.id === 13 ||
        formik.values.module_id?.id === 14 ||
        formik.values.module_id?.id === 15) && (
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <SelectBox
            list={departmentList}
            onDropdownOpen={getDepartments}
            loading={deptLoading}
            formik={formik}
            name={`f_department`}
            value={formik?.values?.f_department}
            label='Department'
            optionKey='dept_name'
            onChange={(selectedValue: any) => {
              if (formik.values.module_id?.id === 8)
                getEventList({
                  event_type: formik?.values?.event_type,
                  f_department: selectedValue,
                  f_location: formik?.values?.f_location,
                });
            }}
            mb={'0'}
            multiple
          />
          <SelectBox
            list={locationList}
            onDropdownOpen={getLocations}
            loading={locLoading}
            formik={formik}
            name={`f_location`}
            value={formik?.values?.f_location}
            label='Location'
            optionKey='location_name'
            onChange={(selectedValue: any) => {
              if (formik.values.module_id?.id === 8)
                getEventList({
                  event_type: formik?.values?.event_type,
                  f_department: formik?.values?.f_department,
                  f_location: selectedValue,
                });
            }}
            mb={'0'}
            multiple
          />
        </Stack>
      )}

      {/* for event */}
      {formik.values.module_id?.id === 8 && (
        <Fragment>
          <Box>
            <ControlledCheckbox
              formik={formik}
              name='all_module_items'
              label='All Events'
              tooltip={true}
              title='By default all is considered if none is selected'
            />
            {formik.values.all_module_items === 0 && (
              <SelectBox
                list={eventList}
                formik={formik}
                name={`event_list`}
                value={formik?.values?.event_list}
                label='Select Events'
                optionKey='event_name'
                loading={eventLoading}
                onDropdownOpen={() => {
                  if (editId && _isEmpty(eventList)) {
                    getEventList({
                      event_type: formik?.values?.event_type,
                      f_department: formik?.values?.f_department,
                      f_location: formik?.values?.f_location,
                    });
                  }
                }}
                onChange={(selectedValue: any) => {
                  formik.setFieldValue('event_dates', EMPTY_ARRAY);
                  setEventSlotList(EMPTY_ARRAY);
                  getEventSlotList(selectedValue);
                }}
                mb={'0'}
                multiple
              />
            )}
          </Box>
          <SelectBox
            list={eventSlotList}
            formik={formik}
            name={`event_dates`}
            value={formik?.values?.event_dates}
            label='Date'
            optionKey='id'
            loading={eventSlotLoading}
            mb={'0'}
            multiple
          />
        </Fragment>
      )}

      {/* country, state & city */}
      {(formik.values.module_id?.id === 1 ||
        formik.values.module_id?.id === 2 ||
        formik.values.module_id?.id === 4 ||
        formik.values.module_id?.id === 9 ||
        formik.values.module_id?.id === 12 ||
        formik.values.module_id?.id === 13) && (
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <SelectBox
            list={countryList}
            formik={formik}
            name={`f_country`}
            value={formik?.values?.f_country}
            label='Country'
            optionKey='name'
            mb={'0'}
            multiple
          />
          <SelectBox
            list={stateList}
            onDropdownOpen={getLocations}
            formik={formik}
            name={`f_state`}
            value={formik?.values?.f_state}
            label='State'
            optionKey='stateName'
            mb={'0'}
            multiple
          />
          <SelectBox
            list={cityList}
            onDropdownOpen={getLocations}
            formik={formik}
            name={`f_city`}
            value={formik?.values?.f_city}
            label='City'
            optionKey='city'
            mb={'0'}
            multiple
          />
        </Stack>
      )}

      {/* report options */}
      {(formik.values.module_id?.id === 1 ||
        formik.values.module_id?.id === 4 ||
        formik.values.module_id?.id === 13) && (
        <SelectBox
          list={getReportOptions(formik.values.module_id?.id)}
          formik={formik}
          name={`f_module_report_type`}
          value={formik?.values?.f_module_report_type}
          label={getReportLabel(formik.values.module_id?.id)}
          optionKey='title'
          mb={'0'}
        />
      )}

      {/* for engagement comparison */}
      {formik.values.module_id?.id === 14 && (
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <SelectBox
            list={getReportOptions(formik.values.module_id?.id)}
            formik={formik}
            name={`f_module_report_type`}
            value={formik?.values?.f_module_report_type}
            label={getReportLabel(formik.values.module_id?.id)}
            optionKey='title'
            mb={'0'}
            maxWidth={{ lg: 'calc(50% - 12px)' }}
          />
          <DatePicker
            formik={formik}
            name={`f_from_date`}
            value={formik?.values?.f_from_date}
            label='Date'
            disableFuture
          />
        </Stack>
      )}

      {/* for health */}
      {formik.values.module_id?.id === 9 && (
        <Stack direction={'column'} gap={'14px'}>
          <Typography color={'var(--placeholder-text-color)'}>
            Data Source
          </Typography>
          <CheckBoxGroup
            list={formik?.values?.data_source}
            onClick={(newList: any) =>
              formik.setFieldValue('data_source', newList)
            }
            gap={'0'}
          />
        </Stack>
      )}

      {/* date range  */}
      {(formik.values.module_id?.id === 1 ||
        formik.values.module_id?.id === 4 ||
        formik.values.module_id?.id === 5 ||
        formik.values.module_id?.id === 6 ||
        formik.values.module_id?.id === 7 ||
        formik.values.module_id?.id === 9 ||
        formik.values.module_id?.id === 10 ||
        formik.values.module_id?.id === 11 ||
        formik.values.module_id?.id === 12 ||
        formik.values.module_id?.id === 13 ||
        formik.values.module_id?.id === 15) && (
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <DatePicker
            formik={formik}
            name={`f_from_date`}
            value={formik?.values?.f_from_date}
            label='Date Range (From)'
            maxDate={formik?.values?.f_to_date}
            disableFuture={_includes([7, 9, 10], formik.values.module_id?.id)}
            required={isDateRequired}
          />
          <DatePicker
            formik={formik}
            name={`f_to_date`}
            value={formik?.values?.f_to_date}
            label='Date Range (To)'
            minDate={formik?.values?.f_from_date}
            disableFuture={_includes([7, 9, 10], formik.values.module_id?.id)}
            required={isDateRequired}
          />
        </Stack>
      )}

      {/* for covid */}
      {formik.values.module_id?.id === 4 && (
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <SelectBox
            list={reportModuleCheckList.vaccinatedOptions}
            formik={formik}
            name={`are_you_caccinated`}
            value={formik?.values?.are_you_caccinated}
            label='Are You Vaccinated'
            optionKey='title'
            mb={'0'}
          />
          <SelectBox
            list={reportModuleCheckList.eligibleOptions}
            formik={formik}
            name={`eligible_to_come_to_word`}
            value={formik?.values?.eligible_to_come_to_word}
            label='Eligible To Come To Work'
            optionKey='title'
            mb={'0'}
          />
        </Stack>
      )}

      {/* device type for billboard */}
      {formik.values.module_id?.id === 7 && (
        <RadioButton
          formik={formik}
          list={reportModuleCheckList.deviceTypeRadio}
          name='deviced_type'
          label={'Device Type'}
          size={'small'}
        />
      )}

      {/* terminated users */}
      {(formik.values.module_id?.id === 1 ||
        formik.values.module_id?.id === 3 ||
        formik.values.module_id?.id === 4 ||
        formik.values.module_id?.id === 5 ||
        formik.values.module_id?.id === 6 ||
        formik.values.module_id?.id === 7 ||
        formik.values.module_id?.id === 9 ||
        formik.values.module_id?.id === 10 ||
        formik.values.module_id?.id === 12 ||
        formik.values.module_id?.id === 13 ||
        formik.values.module_id?.id === 14) && (
        <RadioButton
          formik={formik}
          list={reportModuleCheckList.terminatedUserRadio}
          name='f_terminated_users'
          label={'Terminated Users'}
          size={'small'}
        />
      )}
    </Fragment>
  );
};

export default ReportFields;
