'use client';

// Libraries
import { Fragment, useState } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import moment from 'moment';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import _compact from 'lodash/compact';
import _uniqBy from 'lodash/uniqBy';
import _debounce from 'lodash/debounce';
import _includes from 'lodash/includes';
import _filter from 'lodash/filter';
import _size from 'lodash/size';

// Common Components
import SelectBox from '@/components/SelectBox';
import SingleButton from '@/components/CheckBox/singleButton';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';
import MultipleSelectButtons from '@/components/CheckBox/multipleSelectButtons';
import Input from '@/components/Input';
import DatePicker from '@/components/DatePicker';

// Utils
import ROLE from '@common/constants/roles';
import { REPORT_TYPE } from '@/components/Report/mockData';
import {
  DATE_FORMATE,
  EMPTY_STRING,
  EMPTY_ARRAY,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useServerToast } from '@/utils/serverError';
import {
  getMultipleSelectBoxIds,
  getYearsList,
} from '@common/helpers/defaults';
import { setDatePickerFormat } from '@common/helpers/date';
import { countryList } from '@common/mocks/defaults';
import { reportModuleCheckList } from '@common/mocks/reports';
import { reportModuleShowFields } from '@/components/Report/mockData';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setActiveOrganizationsList } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const CommonFields = ({
  formik,
  automaticReport,
  isMultiSelectReport,
}: any) => {
  const { getListQuery } = useApiQueries();
  const { isLoading, activeOrganizationsList } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const dispatch = useDispatch();
  const serverErrorToast = useServerToast();

  const initialListingState = {
    listingLoading: false as boolean | string,
    departmentsList: EMPTY_ARRAY,
    locationsList: EMPTY_ARRAY,
    statesList: EMPTY_ARRAY,
    citiesList: EMPTY_ARRAY,
    quickLinksList: EMPTY_ARRAY,
    videosList: EMPTY_ARRAY,
    campaignsList: EMPTY_ARRAY,
    activitiesList: EMPTY_ARRAY,
    rewardWithActivitiesList: EMPTY_ARRAY,
    plansList: EMPTY_ARRAY,
    challengesList: EMPTY_ARRAY,
    groupChallengesList: EMPTY_ARRAY,
    teamChallengesList: EMPTY_ARRAY,
    eventsList: EMPTY_ARRAY,
    eventsSlotDateList: EMPTY_ARRAY,
    usersList: EMPTY_ARRAY,
    quizzesList: EMPTY_ARRAY,
    reimbursementFormList: EMPTY_ARRAY,
    reimbursementTypeList: EMPTY_ARRAY,
  };

  const [listState, setListingState] = useState(initialListingState);
  const {
    listingLoading,
    departmentsList,
    locationsList,
    statesList,
    citiesList,
    quickLinksList,
    videosList,
    campaignsList,
    activitiesList,
    rewardWithActivitiesList,
    plansList,
    challengesList,
    groupChallengesList,
    teamChallengesList,
    eventsList,
    eventsSlotDateList,
    usersList,
    quizzesList,
    reimbursementFormList,
    reimbursementTypeList,
  } = listState;

  const updateListState = (
    key: keyof typeof initialListingState,
    value: any
  ) => {
    setListingState((prev) => ({ ...prev, [key]: value }));
  };

  const resetMultipleSelectBoxValues = async () => {
    setListingState(initialListingState);

    const formikFields = [
      'departments',
      'locations',
      'counties',
      'states',
      'cities',
      'quickLinks',
      'videos',
      ...(formik?.values?.report?.id === 1 ? ['campaign'] : []),
      'campaign',
      'activities',
      'plans',
      'events',
      'users',
    ];

    // Define specific fields that need to be set to null
    const fieldsToNull = [
      ...(formik?.values?.report?.id !== 1 ? ['campaign'] : []),
      'challenge',
      'reimbursementForm',
      'reimbursementType',
      'quiz',
    ];

    // Reset state values
    await Promise.all(
      _map(initialListingState, (key: keyof typeof initialListingState) =>
        updateListState(key, EMPTY_ARRAY)
      )
    );

    // Reset Formik field values with different logic for specific fields
    await Promise.all(
      _map([...formikFields, ...fieldsToNull], (field) =>
        formik.setFieldValue(
          field,
          _includes(fieldsToNull, field) ? NULL : EMPTY_ARRAY
        )
      )
    );
  };

  const resetSingleSelectBoxValue = async (
    key: keyof typeof initialListingState,
    formikField: string,
    isArrayField = false
  ) => {
    await Promise.resolve(updateListState(key, EMPTY_ARRAY));
    await formik.setFieldValue(formikField, isArrayField ? EMPTY_ARRAY : NULL);
  };

  const resetChallengesSelectBoxValue = async () => {
    const stateSetters: (keyof typeof initialListingState)[] = [
      'groupChallengesList',
      'teamChallengesList',
    ];
    const formikFields = ['groupChallenge', 'teamChallenge'];
    await Promise.all(
      _map(stateSetters, (setter) => updateListState(setter, EMPTY_ARRAY))
    );
    await Promise.all(
      _map(formikFields, (field) => formik.setFieldValue(field, EMPTY_ARRAY))
    );
  };

  const getCustomFieldsList = async (organization: any) => {
    if (!_includes([1, 4], formik?.values?.report?.id)) return;
    try {
      const response: any = await getListQuery(
        endpoints?.report?.customFieldList,
        {
          organization_id: organization?.id,
          order: 'DESC',
          order_by: 'id',
          type: 'report',
        }
      );
      if (response?.data?.success) {
        return formik.setFieldValue('customFieldsList', response?.data?.data);
      }
      serverErrorToast(response);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  const getDepartmentsList = async (organization: any) => {
    updateListState('listingLoading', 'departments');
    try {
      const response: any = await getListQuery(
        endpoints?.organizations?.departments?.list,
        {
          company_id: isMultiSelectReport
            ? getMultipleSelectBoxIds(organization)
            : `${organization?.id}`,
          order: 'DESC',
          order_by: 'id',
          type: 'report',
          status: 1,
        }
      );
      if (response?.data?.success) {
        updateListState('departmentsList', response?.data?.data);
        return updateListState('listingLoading', false);
      }
      updateListState('listingLoading', false);
      serverErrorToast(response);
    } catch (error) {
      updateListState('listingLoading', false);
      return serverErrorToast(error);
    }
  };

  const getLocationsList = async (report: string, organization: any) => {
    updateListState('listingLoading', 'locations');
    try {
      const response: any = await getListQuery(
        endpoints?.organizations?.locations?.list,
        {
          company_id: isMultiSelectReport
            ? getMultipleSelectBoxIds(organization)
            : `${organization?.id}`,
          membership_code: isMultiSelectReport
            ? getMultipleSelectBoxIds(organization, 'code')
            : organization?.code,
          order: 'ASC',
          order_by: 'id',
          type: 'report',
          status: 1,
        }
      );
      if (response?.data?.success) {
        updateListState('locationsList', response?.data?.data);
        if (_includes(reportModuleShowFields[report], 'countyStateCity')) {
          updateListState(
            'statesList',
            _uniqBy(
              _map(
                _filter(
                  response?.data?.data,
                  (item) => item?.StateFullName?.trim() !== EMPTY_STRING
                ),
                (item) => ({
                  id: item?.StateFullName,
                  title: item?.StateFullName,
                })
              ),
              'title'
            )
          );
          updateListState(
            'citiesList',
            _uniqBy(
              _map(
                _filter(
                  response?.data?.data,
                  (item) => item?.city?.trim() !== EMPTY_STRING
                ),
                (item) => ({
                  id: item?.city,
                  title: item?.city,
                })
              ),
              'title'
            )
          );
        }
        return updateListState('listingLoading', false);
      }
      updateListState('listingLoading', false);
      serverErrorToast(response);
    } catch (error) {
      updateListState('listingLoading', false);
      return serverErrorToast(error);
    }
  };

  const getQuickLinksList = async (organization: any) => {
    updateListState('listingLoading', 'quickLinks');
    try {
      const response: any = await getListQuery(
        endpoints?.quickLink?.quickLinks?.listRecord,
        {
          c_companies_id: `${organization?.id}`,
        }
      );
      if (response?.data?.success) {
        updateListState('quickLinksList', response?.data?.data);
        return updateListState('listingLoading', false);
      }
      updateListState('listingLoading', false);
      serverErrorToast(response);
    } catch (error) {
      updateListState('listingLoading', false);
      return serverErrorToast(error);
    }
  };

  const getVideosList = async (organization: any, searchValue: string) => {
    if (!searchValue) return;
    updateListState('listingLoading', 'videos');
    try {
      const response: any = await getListQuery(
        endpoints?.languages?.translation?.subVideosList,
        {
          org_id: `${organization?.id}`,
          search_str: searchValue,
          type: 'report',
        }
      );
      if (response?.data?.success) {
        updateListState('videosList', response?.data?.data);
        return updateListState('listingLoading', false);
      }
      updateListState('listingLoading', false);
      serverErrorToast(response);
    } catch (error) {
      updateListState('listingLoading', false);
      return serverErrorToast(error);
    }
  };

  const getCampaignsList = async (organization: any) => {
    updateListState('listingLoading', 'campaigns');
    try {
      const response: any = await getListQuery(
        endpoints?.campaign?.campaignList?.list,
        {
          company_id: `${organization?.id}`,
        }
      );
      if (response?.data?.success) {
        updateListState('campaignsList', response?.data?.data);
        return updateListState('listingLoading', false);
      }
      updateListState('listingLoading', false);
      serverErrorToast(response);
    } catch (error) {
      updateListState('listingLoading', false);
      return serverErrorToast(error);
    }
  };

  const getActivitiesList = async (campaigns: any) => {
    updateListState('listingLoading', 'activities');
    try {
      const response: any = await getListQuery(
        endpoints?.campaign?.activity?.list,
        {
          campaign_id: `${campaigns.id}`,
        }
      );
      if (response?.data?.success) {
        updateListState('activitiesList', response?.data?.data);
        return updateListState('listingLoading', false);
      }
      updateListState('listingLoading', false);
      serverErrorToast(response);
    } catch (error) {
      updateListState('listingLoading', false);
      return serverErrorToast(error);
    }
  };

  const getRewardWithActivitiesList = async (
    organization: any,
    campaigns: any
  ) => {
    updateListState('listingLoading', 'rewardWithActivities');
    try {
      const [activityResponse, rewardResponse]: any = await Promise.all([
        getListQuery(endpoints?.campaign?.activity?.list, {
          campaign_id: `${campaigns.id}`,
        }),
        getListQuery(endpoints?.campaign?.reward?.list, {
          campaign_id: campaigns.id,
          organization_id: organization?.id,
        }),
      ]);
      const setRewardAndActivities = _map(
        [
          ...(rewardResponse?.data?.data || EMPTY_ARRAY),
          ...(activityResponse?.data?.data || EMPTY_ARRAY),
        ],
        (activity) => ({
          id: activity?.id,
          title: activity?.activity_name
            ? activity?.activity_name
            : activity?.reward_name,
          type: activity?.activity_name ? 'Activity List' : 'Reward List',
        })
      );
      if (activityResponse?.data?.success && rewardResponse?.data?.success) {
        updateListState('rewardWithActivitiesList', setRewardAndActivities);
        updateListState('listingLoading', false);
        return;
      }
      updateListState('listingLoading', false);
      serverErrorToast(activityResponse);
    } catch (error) {
      updateListState('listingLoading', false);
      serverErrorToast(error);
    }
  };

  const getPlansList = async (organization: any) => {
    updateListState('listingLoading', 'plans');
    try {
      const response: any = await getListQuery(endpoints?.myPlan?.plans?.list, {
        org_id: `${organization?.id}`,
        type: 1,
      });
      if (response?.data?.success) {
        updateListState('plansList', response?.data?.data);
        return updateListState('listingLoading', false);
      }
      updateListState('listingLoading', false);
      serverErrorToast(response);
    } catch (error) {
      updateListState('listingLoading', false);
      return serverErrorToast(error);
    }
  };

  const getPlanDateRange = async (plans: any) => {
    const startDates = _compact(_map(plans, 'assign_plan.startdate'));
    const endDates = _compact(_map(plans, 'assign_plan.enddate'));
    if (_isEmpty(startDates) || _isEmpty(endDates))
      return { minStart: NULL, maxEnd: NULL };
    const minStart = moment.min(startDates.map((d) => moment(d)));
    const maxEnd = moment.max(endDates.map((d) => moment(d)));
    await Promise.resolve(formik.setFieldValue('fromDate', minStart));
    await Promise.resolve(formik.setFieldValue('toDate', maxEnd));
  };

  const getChallengesList = async (values: any) => {
    updateListState('listingLoading', 'challenge');
    try {
      const response: any = await getListQuery(
        endpoints?.challenges?.scheduleChallenges?.list,
        {
          org_id: `${values?.organization?.id}`,
          challengestatus: values?.challengeStatus?.id,
          type: 'report',
        }
      );
      if (response?.data?.success) {
        updateListState('challengesList', response?.data?.data);
        return updateListState('listingLoading', false);
      }
      updateListState('listingLoading', false);
      serverErrorToast(response);
    } catch (error) {
      updateListState('listingLoading', false);
      return serverErrorToast(error);
    }
  };

  const getGroupChallengesList = async (values: any) => {
    updateListState('listingLoading', 'groupChallenge');
    try {
      const response: any = await getListQuery(
        endpoints?.challenges?.scheduleChallenges?.group,
        {
          org_id: `${values?.organization?.id}`,
          schedule_id: values?.challenge?.id,
          type: 'report',
        }
      );
      if (response?.data?.success) {
        updateListState('groupChallengesList', response?.data?.data);
        return updateListState('listingLoading', false);
      }
      updateListState('listingLoading', false);
      serverErrorToast(response);
    } catch (error) {
      updateListState('listingLoading', false);
      return serverErrorToast(error);
    }
  };

  const getTeamChallengesList = async (values: any) => {
    updateListState('listingLoading', 'teamChallenge');
    try {
      const response: any = await getListQuery(
        endpoints?.challenges?.scheduleChallenges?.team,
        {
          org_id: `${values?.organization?.id}`,
          schedule_id: values?.challenge?.id,
          type: 'report',
        }
      );
      if (response?.data?.success) {
        updateListState('teamChallengesList', response?.data?.data);
        return updateListState('listingLoading', false);
      }
      updateListState('listingLoading', false);
      serverErrorToast(response);
    } catch (error) {
      updateListState('listingLoading', false);
      return serverErrorToast(error);
    }
  };

  const getEventsList = async (values: any) => {
    updateListState('listingLoading', 'events');
    try {
      const response: any = await getListQuery(
        endpoints?.events?.eventList?.list,
        {
          org_id: `${values?.organization?.id}`,
          event_type: values?.eventType?.value,
          department_id:
            getMultipleSelectBoxIds(values?.departments) || UNDEFINED,
          location_id: getMultipleSelectBoxIds(values?.locations) || UNDEFINED,
          status: 1,
          // is_all: 1,
        }
      );
      if (response?.data?.success) {
        updateListState('eventsList', response?.data?.data);
        return updateListState('listingLoading', false);
      }
      updateListState('listingLoading', false);
      serverErrorToast(response);
    } catch (error) {
      updateListState('listingLoading', false);
      return serverErrorToast(error);
    }
  };

  const setEventsSlotDateList = async (values: any) => {
    updateListState('listingLoading', 'eventsSlotDate');
    try {
      const response: any = await getListQuery(
        endpoints?.events?.eventList?.slots?.slotDateList,
        {
          org_id: `${values?.organization?.id}`,
          id:
            getMultipleSelectBoxIds(values?.events) ||
            getMultipleSelectBoxIds(eventsList),
        }
      );
      if (response?.data?.success) {
        updateListState('eventsSlotDateList', response?.data?.data);
        return updateListState('listingLoading', false);
      }
      updateListState('listingLoading', false);
      serverErrorToast(response);
    } catch (error) {
      updateListState('listingLoading', false);
      return serverErrorToast(error);
    }
  };

  const getUsersList = async (organization: any) => {
    updateListState('listingLoading', 'users');
    try {
      const response: any = await getListQuery(endpoints?.users?.users?.list, {
        role_id: [ROLE.REGISTERED, ROLE.SPOUSE],
        org_id: `${organization?.id}`,
        subtype: 'report',
        type: 1,
      });
      if (response?.data?.success) {
        updateListState('usersList', response?.data?.data);
        return updateListState('listingLoading', false);
      }
      updateListState('listingLoading', false);
      serverErrorToast(response);
    } catch (error) {
      updateListState('listingLoading', false);
      return serverErrorToast(error);
    }
  };

  const getQuizzesList = async (organization: any) => {
    updateListState('listingLoading', 'quizzes');
    try {
      const response: any = await getListQuery(
        endpoints?.learning?.quiz?.list,
        {
          org_id: `${organization?.id}`,
          type: 'report',
        }
      );
      if (response?.data?.success) {
        updateListState('quizzesList', response?.data?.data);
        return updateListState('listingLoading', false);
      }
      updateListState('listingLoading', false);
      serverErrorToast(response);
    } catch (error) {
      updateListState('listingLoading', false);
      return serverErrorToast(error);
    }
  };

  const getReimbursementFormList = async (organization: any) => {
    updateListState('listingLoading', 'reimbursementForm');
    try {
      const response: any = await getListQuery(
        endpoints?.reimbursements?.forms?.formList,
        {
          org_id: `${organization?.id}`,
        }
      );
      if (response?.data?.success) {
        updateListState('reimbursementFormList', response?.data?.data);
        return updateListState('listingLoading', false);
      }
      updateListState('listingLoading', false);
      serverErrorToast(response);
    } catch (error) {
      updateListState('listingLoading', false);
      return serverErrorToast(error);
    }
  };

  const getReimbursementTypeList = async (activityId: number) => {
    updateListState('listingLoading', 'reimbursementType');
    try {
      const response: any = await getListQuery(
        endpoints?.activities?.activity?.list,
        {
          id: activityId,
        }
      );
      if (response?.data?.success) {
        updateListState('reimbursementTypeList', response?.data?.data);
        return updateListState('listingLoading', false);
      }
      updateListState('listingLoading', false);
      serverErrorToast(response);
    } catch (error) {
      updateListState('listingLoading', false);
      return serverErrorToast(error);
    }
  };

  const departmentsDropDown = (
    <Fragment>
      <SingleButton
        title='All Departments'
        checked={formik?.values?.allDepartments}
        textColor='var(--color-common-text)'
        infoButtonContent='By default all is considered if none is selected'
        onClick={() =>
          formik.setFieldValue(
            'allDepartments',
            !formik?.values?.allDepartments
          )
        }
        marginBottom={1.5}
      />
      {!formik?.values?.allDepartments && (
        <SelectBox
          list={departmentsList}
          formik={formik}
          name='departments'
          placeHolder='-Select Departments-'
          onDropdownOpen={() =>
            formik?.values?.organization &&
            getDepartmentsList(formik?.values?.organization)
          }
          onChange={() => {
            resetSingleSelectBoxValue('eventsList', 'events');
            resetSingleSelectBoxValue('eventsSlotDateList', 'eventsSlotDate');
          }}
          optionKey='dept_name'
          loading={listingLoading === 'departments'}
          marginBottom={15}
          disabled={formik?.values?.allDepartments}
          multiple
        />
      )}
    </Fragment>
  );

  return (
    <Box>
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'searchMember'
      ) && (
        <Input
          formik={formik}
          type='text'
          name='searchMember'
          label='Search Member'
          marginBottom={15}
          required
        />
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'organization'
      ) && (
        <SelectBox
          list={activeOrganizationsList}
          formik={formik}
          name='organization'
          label='Organization'
          placeHolder='-Select Organization-'
          onDropdownOpen={() =>
            dispatch(
              setActiveOrganizationsList(
                getListQuery,
                formik?.values?.report?.id === REPORT_TYPE.HRA_EHA
                  ? { is_emo_health_asssessments: 1 }
                  : {}
              )
            )
          }
          optionKey='company_name'
          onChange={(value: any) => {
            resetMultipleSelectBoxValues();
            getCustomFieldsList(value);
          }}
          loading={isLoading === 'organizations'}
          marginBottom={15}
          multiple={isMultiSelectReport}
          required
        />
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'campaign'
      ) && (
        <Box>
          {_includes(
            [REPORT_TYPE.INCENTIVE, REPORT_TYPE.HRA_COHORT],
            formik?.values?.report?.id
          ) && (
            <SingleButton
              title='All Campaigns'
              checked={formik?.values?.allCampaigns}
              textColor='var(--color-common-text)'
              infoButtonContent='By default all is considered if none is selected'
              onClick={() =>
                formik.setFieldValue(
                  'allCampaigns',
                  !formik?.values?.allCampaigns
                )
              }
              marginBottom={1.5}
            />
          )}
          {!formik?.values?.allCampaigns && (
            <SelectBox
              list={campaignsList}
              formik={formik}
              label='Campaign'
              name='campaign'
              placeHolder='-Select Campaign-'
              onDropdownOpen={() =>
                formik?.values?.organization &&
                getCampaignsList(formik?.values?.organization)
              }
              onChange={(value: any) => {
                resetSingleSelectBoxValue('activitiesList', 'activities', true);
                resetSingleSelectBoxValue(
                  'rewardWithActivitiesList',
                  'rewardWithActivities',
                  true
                );
                if (
                  _includes([REPORT_TYPE.CAMPAIGN], formik?.values?.report?.id)
                ) {
                  formik.setFieldValue(
                    'fromDate',
                    setDatePickerFormat(value?.start_date)
                  );
                  formik.setFieldValue(
                    'toDate',
                    setDatePickerFormat(value?.end_date)
                  );
                }
              }}
              optionKey='campaign_name'
              loading={listingLoading === 'campaigns'}
              marginBottom={15}
              multiple={_includes(
                [REPORT_TYPE.INCENTIVE],
                formik?.values?.report?.id
              )}
              required={
                _includes(
                  [REPORT_TYPE.INCENTIVE, REPORT_TYPE.HRA_COHORT],
                  formik?.values?.report?.id
                )
                  ? false
                  : true
              }
            />
          )}
        </Box>
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'activities'
      ) && (
        <SelectBox
          list={activitiesList}
          formik={formik}
          name='activities'
          placeHolder='-Select Activities-'
          label='Activities'
          optionKey='activity_name'
          onDropdownOpen={() =>
            formik?.values?.campaign &&
            getActivitiesList(formik?.values?.campaign)
          }
          loading={listingLoading === 'activities'}
          marginBottom={15}
          multiple
        />
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'rewardWithActivities'
      ) && (
        <Box>
          <SingleButton
            title='All Activities'
            checked={formik?.values?.allActivities}
            textColor='var(--color-common-text)'
            infoButtonContent='By default all is considered if none is selected'
            onClick={() =>
              formik.setFieldValue(
                'allActivities',
                !formik?.values?.allActivities
              )
            }
            marginBottom={1.5}
          />
          {!formik?.values?.allActivities && (
            <SelectBox
              list={rewardWithActivitiesList}
              formik={formik}
              name='rewardWithActivities'
              placeHolder='-Select Reward And Activities-'
              label='Activities'
              groupBy='type'
              optionKey='title'
              onDropdownOpen={() =>
                formik?.values?.campaign &&
                getRewardWithActivitiesList(
                  formik?.values?.organization,
                  formik?.values?.campaign
                )
              }
              loading={listingLoading === 'rewardWithActivities'}
              marginBottom={15}
              multiple
            />
          )}
        </Box>
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'userType'
      ) && (
        <SelectBox
          list={reportModuleCheckList?.userType}
          formik={formik}
          name='userType'
          label='User Type'
          placeHolder='-Select User Type-'
          optionKey='title'
          marginBottom={15}
          disableClearable
        />
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'onHealthPlan'
      ) && (
        <SelectBox
          list={reportModuleCheckList?.onHealthPlan}
          formik={formik}
          name='onHealthPlan'
          label='On Health Plan'
          placeHolder='-Select On Health Plan-'
          optionKey='title'
          marginBottom={15}
          disableClearable
        />
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'allPlans'
      ) && (
        <SingleButton
          title='All Plans'
          checked={formik?.values?.allPlans}
          onClick={() =>
            formik.setFieldValue('allPlans', !formik?.values?.allPlans)
          }
          marginBottom={2}
        />
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'allPlans'
      ) &&
        formik?.values?.allPlans && (
          <SingleButton
            title='Engagement Report'
            checked={formik?.values?.engagementReport}
            onClick={() =>
              formik.setFieldValue(
                'engagementReport',
                !formik?.values?.engagementReport
              )
            }
            marginBottom={2}
          />
        )}
      {_includes(reportModuleShowFields[formik?.values?.report?.id], 'plans') &&
        !formik?.values?.allPlans && (
          <SelectBox
            list={plansList}
            formik={formik}
            name='plans'
            label='Plans'
            placeHolder='-Select Plans-'
            onDropdownOpen={() =>
              formik?.values?.organization &&
              getPlansList(formik?.values?.organization)
            }
            onChange={(values: any) => getPlanDateRange(values)}
            optionKey='name'
            loading={listingLoading === 'plans'}
            marginBottom={15}
            required
            multiple
          />
        )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'quickLinks'
      ) && (
        <Box>
          <SingleButton
            title='All Document Links'
            checked={formik?.values?.allQuickLinks}
            textColor='var(--color-common-text)'
            infoButtonContent='By default all is considered if none is selected'
            onClick={() =>
              formik.setFieldValue(
                'allQuickLinks',
                !formik?.values?.allQuickLinks
              )
            }
            marginBottom={1.5}
          />
          {!formik?.values?.allQuickLinks && (
            <SelectBox
              list={quickLinksList}
              formik={formik}
              name='quickLinks'
              placeHolder='-Select Document Links-'
              onDropdownOpen={() =>
                formik?.values?.organization &&
                getQuickLinksList(formik?.values?.organization)
              }
              optionKey='title'
              loading={listingLoading === 'quickLinks'}
              marginBottom={15}
              disabled={formik?.values?.allQuickLinks}
              multiple
            />
          )}
        </Box>
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'videos'
      ) && (
        <Box>
          <SingleButton
            title='All Videos'
            checked={formik?.values?.allVideos}
            textColor='var(--color-common-text)'
            infoButtonContent='By default all is considered if none is selected'
            onClick={() =>
              formik.setFieldValue('allVideos', !formik?.values?.allVideos)
            }
            marginBottom={1.5}
          />
          {!formik?.values?.allVideos && (
            <SelectBox
              list={videosList}
              formik={formik}
              name='videos'
              placeHolder='Search for a videos...'
              relatedFields={['organization']}
              inputOnChange={(value: string, relatedFields: any) => {
                relatedFields?.organization &&
                  getVideosList(relatedFields?.organization, value);
              }}
              optionKey='name'
              loading={listingLoading === 'videos'}
              marginBottom={15}
              disabled={formik?.values?.allVideos}
              reFetchSearchList
              multiple
            />
          )}
        </Box>
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'eventType'
      ) && (
        <RadioGroupButtons
          label='Event Type'
          list={reportModuleCheckList?.eventType}
          checked={formik?.values?.eventType}
          onClick={(value: any) => {
            formik.setFieldValue('eventType', value);
            resetSingleSelectBoxValue('eventsList', 'events');
            resetSingleSelectBoxValue('eventsSlotDateList', 'eventsSlotDate');
          }}
          marginBottom={2}
        />
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'users'
      ) && (
        <Box>
          <SingleButton
            title='All Users'
            checked={formik?.values?.allUsers}
            textColor='var(--color-common-text)'
            infoButtonContent='By default all is considered if none is selected'
            onClick={() =>
              formik.setFieldValue('allUsers', !formik?.values?.allUsers)
            }
            marginBottom={1.5}
          />
          {!formik?.values?.allUsers && (
            <SelectBox
              list={usersList}
              formik={formik}
              name='users'
              placeHolder='-Select Users-'
              relatedFields={['organization']}
              onDropdownOpen={() =>
                formik?.values?.organization &&
                getUsersList(formik?.values?.organization)
              }
              optionKey='code_full_name'
              loading={listingLoading === 'users'}
              marginBottom={15}
              disabled={formik?.values?.allUsers}
              reFetchSearchList
              multiple
            />
          )}
        </Box>
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'departments'
      ) && (
        <Grid container columnSpacing={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 12 }}>{departmentsDropDown}</Grid>
        </Grid>
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'departmentsLocations'
      ) && (
        <Grid container columnSpacing={2.5}>
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>{departmentsDropDown}</Grid>
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <Box>
              <SingleButton
                title='All Locations'
                checked={formik?.values?.allLocations}
                textColor='var(--color-common-text)'
                infoButtonContent='By default all is considered if none is selected'
                onClick={() =>
                  formik.setFieldValue(
                    'allLocations',
                    !formik?.values?.allLocations
                  )
                }
                marginBottom={1.5}
              />
              {!formik?.values?.allLocations && (
                <SelectBox
                  list={locationsList}
                  formik={formik}
                  name='locations'
                  placeHolder='-Select Locations-'
                  onDropdownOpen={() =>
                    formik?.values?.organization &&
                    getLocationsList(
                      formik?.values?.report?.id,
                      formik?.values?.organization
                    )
                  }
                  onChange={() => {
                    resetSingleSelectBoxValue('eventsList', 'events');
                    resetSingleSelectBoxValue(
                      'eventsSlotDateList',
                      'eventsSlotDate'
                    );
                  }}
                  optionKey='location_name'
                  loading={listingLoading === 'locations'}
                  marginBottom={15}
                  disabled={formik?.values?.allLocations}
                  multiple
                />
              )}
            </Box>
          </Grid>
        </Grid>
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'countyStateCity'
      ) && (
        <Grid container columnSpacing={2.5}>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Box>
              <SingleButton
                title='All Countries'
                checked={formik?.values?.allCountries}
                textColor='var(--color-common-text)'
                infoButtonContent='By default all is considered if none is selected'
                onClick={() =>
                  formik.setFieldValue(
                    'allCountries',
                    !formik?.values?.allCountries
                  )
                }
                marginBottom={1.5}
              />
              {!formik?.values?.allCountries && (
                <SelectBox
                  list={countryList}
                  formik={formik}
                  name='counties'
                  placeHolder='-Select Countries-'
                  optionKey='name'
                  marginBottom={15}
                  disabled={formik?.values?.allCountries}
                  multiple
                />
              )}
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Box>
              <SingleButton
                title='All States'
                checked={formik?.values?.allStates}
                textColor='var(--color-common-text)'
                infoButtonContent='By default all is considered if none is selected'
                onClick={() =>
                  formik.setFieldValue('allStates', !formik?.values?.allStates)
                }
                marginBottom={1.5}
              />
              {!formik?.values?.allStates && (
                <SelectBox
                  list={statesList}
                  formik={formik}
                  name='states'
                  placeHolder='-Select States-'
                  onDropdownOpen={() =>
                    formik?.values?.organization &&
                    getLocationsList(
                      formik?.values?.report?.id,
                      formik?.values?.organization
                    )
                  }
                  optionKey='title'
                  loading={listingLoading === 'locations'}
                  marginBottom={15}
                  disabled={formik?.values?.allStates}
                  multiple
                />
              )}
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Box>
              <SingleButton
                title='All Cities'
                checked={formik?.values?.allCities}
                textColor='var(--color-common-text)'
                infoButtonContent='By default all is considered if none is selected'
                onClick={() =>
                  formik.setFieldValue('allCities', !formik?.values?.allCities)
                }
                marginBottom={1.5}
              />
              {!formik?.values?.allCities && (
                <SelectBox
                  list={citiesList}
                  formik={formik}
                  name='cities'
                  placeHolder='-Select Cities-'
                  onDropdownOpen={() =>
                    formik?.values?.organization &&
                    getLocationsList(
                      formik?.values?.report?.id,
                      formik?.values?.organization
                    )
                  }
                  optionKey='title'
                  loading={listingLoading === 'locations'}
                  marginBottom={15}
                  disabled={formik?.values?.allCities}
                  multiple
                />
              )}
            </Box>
          </Grid>
        </Grid>
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'challengeStatus'
      ) && (
        <SelectBox
          list={reportModuleCheckList?.challengeStatus}
          formik={formik}
          name='challengeStatus'
          label='Challenge Status'
          placeHolder='-Select Challenge Status-'
          onChange={() =>
            resetSingleSelectBoxValue('challengesList', 'challenge')
          }
          optionKey='title'
          marginBottom={15}
          disableClearable
        />
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'challenge'
      ) && (
        <SelectBox
          list={challengesList}
          formik={formik}
          name='challenge'
          label='Challenge'
          placeHolder='-Select Challenge-'
          onDropdownOpen={() => {
            if (formik?.values?.organization) {
              getChallengesList(formik?.values);
            }
          }}
          optionKey='custom_cname'
          onChange={resetChallengesSelectBoxValue}
          loading={listingLoading === 'challenge'}
          marginBottom={15}
          required
        />
      )}
      {!automaticReport &&
        _includes(
          reportModuleShowFields[formik?.values?.report?.id],
          'challenge'
        ) &&
        formik?.values?.challenge && (
          <Grid container columnSpacing={2.5}>
            {formik?.values?.challenge?.is_group === 1 && (
              <Grid
                size={{
                  xs: 12,
                  sm: formik?.values?.challenge?.is_team ? 6 : 12,
                  md: formik?.values?.challenge?.is_team ? 6 : 12,
                }}
              >
                <Box>
                  <SingleButton
                    title='All Groups'
                    checked={formik?.values?.allGroupChallenges}
                    textColor='var(--color-common-text)'
                    infoButtonContent='By default all is considered if none is selected'
                    onClick={() =>
                      formik.setFieldValue(
                        'allGroupChallenges',
                        !formik?.values?.allGroupChallenges
                      )
                    }
                    marginBottom={1.5}
                  />
                  {!formik?.values?.allGroupChallenges && (
                    <SelectBox
                      list={groupChallengesList}
                      formik={formik}
                      name='groupChallenge'
                      placeHolder='-Select Groups-'
                      onDropdownOpen={() =>
                        getGroupChallengesList(formik?.values)
                      }
                      optionKey='name'
                      loading={listingLoading === 'groupChallenge'}
                      marginBottom={15}
                      disabled={formik?.values?.allGroupChallenges}
                      multiple
                    />
                  )}
                </Box>
              </Grid>
            )}
            {formik?.values?.challenge?.is_team === 1 && (
              <Grid
                size={{
                  xs: 12,
                  sm: formik?.values?.challenge?.is_group ? 6 : 12,
                  md: formik?.values?.challenge?.is_group ? 6 : 12,
                }}
              >
                <Box>
                  <SingleButton
                    title='All Teams'
                    checked={formik?.values?.allTeamChallenges}
                    textColor='var(--color-common-text)'
                    infoButtonContent='By default all is considered if none is selected'
                    onClick={() =>
                      formik.setFieldValue(
                        'allTeamChallenges',
                        !formik?.values?.allTeamChallenges
                      )
                    }
                    marginBottom={1.5}
                  />
                  {!formik?.values?.allTeamChallenges && (
                    <SelectBox
                      list={teamChallengesList}
                      formik={formik}
                      name='teamChallenge'
                      placeHolder='-Select Teams-'
                      onDropdownOpen={() =>
                        getTeamChallengesList(formik?.values)
                      }
                      optionKey='tname'
                      loading={listingLoading === 'teamChallenge'}
                      marginBottom={15}
                      disabled={formik?.values?.allTeamChallenges}
                      multiple
                    />
                  )}
                </Box>
              </Grid>
            )}
          </Grid>
        )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'events'
      ) && (
        <Box>
          <SingleButton
            title='All Events'
            checked={formik?.values?.allEvents}
            textColor='var(--color-common-text)'
            infoButtonContent='By default all is considered if none is selected'
            onClick={() =>
              formik.setFieldValue('allEvents', !formik?.values?.allEvents)
            }
            marginBottom={1.5}
          />
          {!formik?.values?.allEvents && (
            <Box>
              <SelectBox
                list={eventsList}
                formik={formik}
                name='events'
                placeHolder='-Select Events-'
                onDropdownOpen={() =>
                  formik?.values?.organization && getEventsList(formik?.values)
                }
                onChange={() => {
                  resetSingleSelectBoxValue(
                    'eventsSlotDateList',
                    'eventsSlotDate'
                  );
                }}
                optionKey='event_name'
                loading={listingLoading === 'events'}
                marginBottom={15}
                disabled={formik?.values?.allEvents}
                multiple
              />
              <SelectBox
                list={eventsSlotDateList}
                formik={formik}
                label='Date'
                name='eventsSlotDate'
                placeHolder='-Select Events Slot Date-'
                onDropdownOpen={() =>
                  formik?.values?.organization &&
                  (!_isEmpty(formik?.values?.events) ||
                    !_isEmpty(eventsList)) &&
                  setEventsSlotDateList(formik?.values)
                }
                optionKey='id'
                loading={listingLoading === 'eventsSlotDate'}
                marginBottom={15}
                disabled={formik?.values?.allEvents}
                multiple
              />
            </Box>
          )}
        </Box>
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'quizzes'
      ) && (
        <SelectBox
          list={quizzesList}
          formik={formik}
          label='Quizzes'
          name='quiz'
          placeHolder='-Select Quiz-'
          onDropdownOpen={() =>
            formik?.values?.organization &&
            getQuizzesList(formik?.values?.organization)
          }
          optionKey='quiz_name'
          loading={listingLoading === 'quizzes'}
          disabled={formik?.values?.allQuizzes}
          marginBottom={15}
          required
        />
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'commonReportType'
      ) && (
        <SelectBox
          list={reportModuleCheckList?.commonReportType}
          formik={formik}
          name='commonReportType'
          label='Report Type'
          placeHolder='-Select Report Type-'
          optionKey='title'
          marginBottom={15}
          disableClearable
        />
      )}
      {!automaticReport &&
        _includes(
          reportModuleShowFields[formik?.values?.report?.id],
          'customField'
        ) &&
        _map(formik?.values?.customFieldsList, (field: any) => (
          <Input
            key={field?.id}
            formik={formik}
            type='text'
            name={`customField_${field?.id}`}
            label={field?.title}
            marginBottom={15}
          />
        ))}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'selectAccess'
      ) && (
        <RadioGroupButtons
          label='Select Access'
          list={reportModuleCheckList?.selectAccess}
          checked={formik?.values?.selectAccess}
          onClick={(value: any) => formik.setFieldValue('selectAccess', value)}
          marginBottom={2}
        />
      )}
      {!automaticReport &&
        _includes(
          reportModuleShowFields[formik?.values?.report?.id],
          'year'
        ) && (
          <SelectBox
            list={getYearsList()}
            formik={formik}
            name='year'
            placeHolder='-Select Year-'
            optionKey='title'
            label='Select Year'
            marginBottom={15}
            required
          />
        )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'loginType'
      ) && (
        <RadioGroupButtons
          label='Login Type'
          list={reportModuleCheckList?.loginType}
          checked={formik?.values?.loginType}
          onClick={(value: any) => formik.setFieldValue('loginType', value)}
          marginBottom={2}
        />
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'reportType'
      ) && (
        <SelectBox
          list={reportModuleCheckList?.covidReportOptions}
          formik={formik}
          name='reportType'
          label='Report Type'
          placeHolder='-Select Report Type-'
          optionKey='title'
          marginBottom={15}
          disableClearable
        />
      )}
      <Grid container columnSpacing={2.5}>
        {_includes(
          reportModuleShowFields[formik?.values?.report?.id],
          'areYouVaccinated'
        ) && (
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <SelectBox
              list={reportModuleCheckList?.vaccinatedOptions}
              formik={formik}
              name='areYouVaccinated'
              label='Are You Vaccinated'
              placeHolder='-Select Are You Vaccinated-'
              optionKey='title'
              marginBottom={15}
              disableClearable
            />
          </Grid>
        )}
        {_includes(
          reportModuleShowFields[formik?.values?.report?.id],
          'eligibleToComeToWork'
        ) && (
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <SelectBox
              list={reportModuleCheckList?.eligibleOptions}
              formik={formik}
              name='eligibleToComeToWork'
              label='Eligible To Come To Work'
              placeHolder='-Select Eligible To Come To Work-'
              optionKey='title'
              marginBottom={15}
              disableClearable
            />
          </Grid>
        )}
      </Grid>
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'reimbursementForm'
      ) && (
        <SelectBox
          list={reimbursementFormList}
          formik={formik}
          name='reimbursementForm'
          label='Reimbursement Form'
          placeHolder='-Select Reimbursement Form-'
          onDropdownOpen={() =>
            formik?.values?.organization &&
            getReimbursementFormList(formik?.values?.organization)
          }
          onChange={() =>
            resetSingleSelectBoxValue(
              'reimbursementTypeList',
              'reimbursementType'
            )
          }
          optionKey='quiz_name'
          loading={listingLoading === 'reimbursementForm'}
          marginBottom={15}
          required
        />
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'reimbursementType'
      ) && (
        <SelectBox
          list={reimbursementTypeList}
          formik={formik}
          name='reimbursementType'
          label='Select Reimbursement Type'
          placeHolder='-Select Reimbursement Type-'
          onDropdownOpen={() =>
            formik?.values?.reimbursementForm?.activity_id &&
            getReimbursementTypeList(
              formik?.values?.reimbursementForm?.activity_id
            )
          }
          optionKey='activity_name'
          loading={listingLoading === 'reimbursementType'}
          marginBottom={15}
          required
        />
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'fromToDate'
      ) && (
        <Box>
          {formik?.values?.report?.id === REPORT_TYPE.HRA_COHORT && (
            <Typography marginBottom={1.25}>Date Range First</Typography>
          )}
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <DatePicker
                formik={formik}
                name='fromDate'
                label='From Date'
                maxDate={setDatePickerFormat(formik?.values?.toDate)}
                onChange={(fromDate: any) => {
                  if (formik?.values?.report?.id === REPORT_TYPE.HRA_COHORT) {
                    formik.setFieldValue(
                      'toDate',
                      moment(fromDate).clone().add(1, 'year')
                    );
                  }
                }}
                disableFuture={_includes(
                  [REPORT_TYPE.ACTIVITY, REPORT_TYPE.BILLBOARDS],
                  formik?.values?.report?.id
                )}
                required={_includes(
                  [REPORT_TYPE.ACTIVITY, REPORT_TYPE.CAMPAIGN],
                  formik?.values?.report?.id
                )}
                marginBottom={15}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <DatePicker
                formik={formik}
                name='toDate'
                label='To Date'
                minDate={setDatePickerFormat(formik?.values?.fromDate)}
                maxDate={
                  formik?.values?.report?.id === REPORT_TYPE.HRA_COHORT &&
                  formik?.values?.fromDate
                    ? moment(formik?.values?.fromDate, DATE_FORMATE.MMM_D_YYYY)
                        .clone()
                        .add(1, 'year')
                    : NULL
                }
                disableFuture={_includes(
                  [REPORT_TYPE.ACTIVITY, REPORT_TYPE.BILLBOARDS],
                  formik?.values?.report?.id
                )}
                required={_includes(
                  [REPORT_TYPE.ACTIVITY, REPORT_TYPE.CAMPAIGN],
                  formik?.values?.report?.id
                )}
                marginBottom={15}
              />
            </Grid>
          </Grid>
        </Box>
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'fromToDate2'
      ) && (
        <Box>
          {formik?.values?.report?.id === REPORT_TYPE.HRA_COHORT && (
            <Typography marginBottom={1.25}>Date Range Second</Typography>
          )}
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <DatePicker
                formik={formik}
                name='secondFromDate'
                label='From Date'
                maxDate={setDatePickerFormat(formik?.values?.secondToDate)}
                onChange={(secondFromDate: any) =>
                  formik.setFieldValue(
                    'secondToDate',
                    moment(secondFromDate).clone().add(1, 'year')
                  )
                }
                disableFuture={_includes(
                  [REPORT_TYPE.ACTIVITY],
                  formik?.values?.report?.id
                )}
                required={_includes(
                  [REPORT_TYPE.ACTIVITY],
                  formik?.values?.report?.id
                )}
                marginBottom={15}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <DatePicker
                formik={formik}
                name='secondToDate'
                label='To Date'
                minDate={setDatePickerFormat(formik?.values?.secondFromDate)}
                maxDate={
                  formik?.values?.secondFromDate
                    ? moment(
                        formik?.values?.secondFromDate,
                        DATE_FORMATE.MMM_D_YYYY
                      )
                        .clone()
                        .add(1, 'year')
                    : NULL
                }
                disableFuture={_includes(
                  [REPORT_TYPE.ACTIVITY],
                  formik?.values?.report?.id
                )}
                required={_includes(
                  [REPORT_TYPE.ACTIVITY],
                  formik?.values?.report?.id
                )}
                marginBottom={15}
              />
            </Grid>
          </Grid>
        </Box>
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'submissionDate'
      ) && (
        <DatePicker
          formik={formik}
          name='submissionDate'
          label='Submission Date'
          marginBottom={15}
          disableFuture
        />
      )}
      {!automaticReport &&
        _includes(
          reportModuleShowFields[formik?.values?.report?.id],
          'notificationEmail'
        ) && (
          <Input
            formik={formik}
            type='text'
            name='notificationEmail'
            label='Notification Email'
            marginBottom={15}
          />
        )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'date'
      ) && (
        <DatePicker
          formik={formik}
          name='date'
          label='Date'
          marginBottom={15}
          disableFuture
        />
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'deviceType'
      ) && (
        <RadioGroupButtons
          label='Device Type'
          list={reportModuleCheckList?.deviceType}
          checked={formik?.values?.deviceType}
          onClick={(value: any) => formik.setFieldValue('deviceType', value)}
          marginBottom={2}
        />
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'medicalPlan'
      ) && (
        <RadioGroupButtons
          label='Medical Plan'
          list={reportModuleCheckList?.medicalPlan}
          checked={formik?.values?.medicalPlan}
          onClick={(value: any) => formik.setFieldValue('medicalPlan', value)}
          marginBottom={3}
        />
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'gender'
      ) && (
        <RadioGroupButtons
          label='Gender'
          list={reportModuleCheckList?.gender}
          checked={formik?.values?.gender}
          onClick={(value: any) => formik.setFieldValue('gender', value)}
          marginBottom={3}
        />
      )}
      {_includes(reportModuleShowFields[formik?.values?.report?.id], 'age') && (
        <Box>
          <RadioGroupButtons
            label='Age'
            list={reportModuleCheckList?.age}
            checked={formik?.values?.age}
            onClick={(value: any) => formik.setFieldValue('age', value)}
            marginBottom={3}
          />
          {formik?.values?.age?.value && (
            <Input
              formik={formik}
              type='number'
              name='range'
              label='Value'
              marginBottom={15}
              minValue={1}
              maxValue={200}
            />
          )}
        </Box>
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'dataSource'
      ) && (
        <CheckBoxGroupButtons
          label='Data Source'
          list={formik?.values?.dataSource}
          onClick={(newList: any) =>
            formik.setFieldValue('dataSource', newList)
          }
          marginBottom={2}
        />
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'biometricDataSource'
      ) && (
        <Box>
          <Typography marginBottom={2}>Biometric Data Source</Typography>
          <MultipleSelectButtons
            data={formik?.values?.biometricDataSource}
            handleChange={(newList: any) =>
              formik.setFieldValue('biometricDataSource', newList)
            }
            marginLeft={3.75}
            marginBottom={2}
            flexDirection='column'
          />
        </Box>
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'biometricDataSource2'
      ) && (
        <SingleButton
          title='Physician entered'
          checked={formik?.values?.biometricDataSource2}
          onClick={() =>
            formik.setFieldValue(
              'biometricDataSource2',
              !formik?.values?.biometricDataSource2
            )
          }
          marginBottom={2}
        />
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'terminatedUser'
      ) && (
        <RadioGroupButtons
          label='Terminated Users'
          list={reportModuleCheckList?.terminatedUser}
          checked={formik?.values?.terminatedUser}
          onClick={(value: any) =>
            formik.setFieldValue('terminatedUser', value)
          }
          marginBottom={2}
        />
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'displayData'
      ) && (
        <RadioGroupButtons
          label='Display Data'
          list={reportModuleCheckList?.displayData}
          checked={formik?.values?.displayData}
          onClick={(value: any) => formik.setFieldValue('displayData', value)}
          marginBottom={2}
        />
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'accessType'
      ) && (
        <Box>
          <RadioGroupButtons
            label='Access Type'
            list={reportModuleCheckList?.accessType}
            checked={formik?.values?.accessType}
            onClick={(value: any) => formik.setFieldValue('accessType', value)}
            marginBottom={2}
          />
          {_includes(
            reportModuleShowFields[formik?.values?.report?.id],
            'accessTypeFromDateToData'
          ) && (
            <Grid container columnSpacing={2.5}>
              {(formik?.values?.accessType?.value === 2 ||
                formik?.values?.accessType?.value === 3) && (
                <Grid
                  size={{
                    xs: 12,
                    sm: formik?.values?.accessType?.value === 3 ? 6 : 12,
                    md: formik?.values?.accessType?.value === 3 ? 6 : 12,
                  }}
                >
                  <DatePicker
                    formik={formik}
                    name='fromDate'
                    label='From Date'
                    maxDate={
                      formik?.values?.accessType?.value === 3
                        ? setDatePickerFormat(formik?.values?.toDate)
                        : NULL
                    }
                    marginBottom={15}
                    disableFuture
                    required
                  />
                </Grid>
              )}
              {formik?.values?.accessType?.value === 3 && (
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                  <DatePicker
                    formik={formik}
                    name='toDate'
                    label='To Date'
                    minDate={setDatePickerFormat(formik?.values?.fromDate)}
                    marginBottom={15}
                    disableFuture
                    required
                  />
                </Grid>
              )}
            </Grid>
          )}
        </Box>
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'detailReport'
      ) && (
        <SingleButton
          title='Detail Report'
          checked={formik?.values?.detailReport}
          onClick={() =>
            formik.setFieldValue('detailReport', !formik?.values?.detailReport)
          }
          marginBottom={2}
        />
      )}
      {_includes(
        reportModuleShowFields[formik?.values?.report?.id],
        'platformType'
      ) && (
        <RadioGroupButtons
          label='Platform Type'
          list={reportModuleCheckList?.platformType}
          checked={formik?.values?.platformType}
          onClick={(value: any) => formik.setFieldValue('platformType', value)}
          marginBottom={2}
        />
      )}
    </Box>
  );
};

export default CommonFields;
