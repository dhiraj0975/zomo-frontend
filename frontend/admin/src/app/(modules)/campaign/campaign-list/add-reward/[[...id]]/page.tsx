'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useSearchParams, useParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import moment from 'moment';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';
import _slice from 'lodash/slice';
import _find from 'lodash/find';
import _noop from 'lodash/noop';
import _uniq from 'lodash/uniq';
import _isNaN from 'lodash/isNaN';

// Common Components
import Tabs from '@/components/Tabs';
import Button from '@/components/Button';
import LoadingScreen from '@/components/Loader';
import { Form, StatusSectionStyled } from '@/styles/common';
import Activities from './activities';
import FocusError from '@/components/FocusError';
import Dates from './dates';
import Rewards from './rewards';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { useSelectionHandlers } from '@/utils/useTableRowSelectionHandlers';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  ADD_REWARD_TYPE,
  ADD_CAMPAIGN_TYPE,
  EMPTY_STRING,
  EMPTY_ARRAY,
  DATE_FORMATE,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { campaignAddReward } from '@/utils/breadcrumbList';
import {
  getMultipleSelectBoxIds,
  setDefaultCheckList,
  getCheckListValues,
  convertStringToArray,
} from '@common/helpers/defaults';
import { setDatePickerFormat, formatDateInSession } from '@common/helpers/date';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import {
  frequencyType,
  openType,
  optionsFrequencyType,
  eligibilitySettingList,
} from '@common/mocks/defaults';
import { organizationAdminEngagementTabSettingsList } from '@common/mocks/organizations';
import {
  setAddRewardSession,
  getAddRewardSession,
  removeAddRewardSession,
} from '@/utils/localStorage';
import { campaignCheckList } from '../../mockData';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setRewardsListRefetch } from '@/redux/slices/campaignSlice';

// API
import { useApiQueries } from '@/api';

const AddReward = () => {
  const params = useParams<{ id: string[] }>();
  const campaignId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;
  const organizationId = params?.id?.[1] ? parseInt(params.id[1]) : NULL;
  const rewardId = params?.id?.[2] ? parseInt(params.id[2]) : NULL;

  const { getOneQuery, getListQuery, addUpdateQuery } = useApiQueries();

  useBreadcrumb(
    'Campaign',
    campaignAddReward(rewardId ? 'Edit Reward' : 'Add Reward')
  );

  const dispatch = useDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const tab: any = searchParams.get('tab');
  const currentTab = tab === NULL ? 0 : parseInt(tab);

  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(currentTab);
  const [initialValues] = useState<any>({
    selectedActivityType: NULL,
    selectedChallengeType: NULL,
    selectedCategoryType: NULL,
    activities: EMPTY_ARRAY,
    rewardName: EMPTY_STRING,
    rewardOrder: EMPTY_STRING,
    rewardCheckList: campaignCheckList?.rewardCheckList,
    hireDateCount: EMPTY_STRING,
    eligibilitySetting: eligibilitySettingList[0],
    organizationAdminEngagementTabSettings: _slice(
      organizationAdminEngagementTabSettingsList,
      0,
      3
    ),
    rewardDescription: EMPTY_STRING,
    plans: EMPTY_ARRAY,
    cashes: EMPTY_ARRAY,
    others: EMPTY_ARRAY,
  });

  const getPlansList = async (selectedPlansList: any) => {
    try {
      const response: any = await getListQuery(
        '/incentive/insurance-plan/list',
        {
          company_id: organizationId,
        }
      );
      if (response?.data?.success) {
        const getSelectedIds = _map(selectedPlansList, 'ins_id');
        setSelected(getSelectedIds);
        return formik.setFieldValue(
          'plans',
          _map(response?.data?.data, (list: any) => {
            if (rewardId && _includes(getSelectedIds, list?.id)) {
              let getPlan = _find(selectedPlansList, { ins_id: list?.id });
              return {
                insuranceId: getPlan?.ins_id,
                title: list?.plan_name,
                customName: getPlan?.cust_name || EMPTY_STRING,
                wellnessPlanSavings: getPlan?.amt_user || EMPTY_STRING,
                spouseSavings: getPlan?.amt_spouse || EMPTY_STRING,
                pointsRequiredByUser: getPlan?.point_user || EMPTY_STRING,
                pointsRequiredBySpouse: getPlan?.point_spouse || EMPTY_STRING,
                noMaxLimit: getPlan?.max_point_limit === 1 ? true : false,
                considerRequirements:
                  getPlan?.consider_require === 1 ? true : false,
                order:
                  getPlan?.order_id === 0
                    ? '0'
                    : getPlan?.order_id || EMPTY_STRING,
              };
            }
            return {
              insuranceId: list?.id,
              title: list?.plan_name,
              customName: EMPTY_STRING,
              wellnessPlanSavings: EMPTY_STRING,
              spouseSavings: EMPTY_STRING,
              pointsRequiredByUser: EMPTY_STRING,
              pointsRequiredBySpouse: EMPTY_STRING,
              noMaxLimit: false,
              considerRequirements: false,
              order: EMPTY_STRING,
            };
          })
        );
      }
      serverErrorToast(response);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery('/campaign/reward/get-one', {
        campaign_id: campaignId,
        organization_id: organizationId,
        reward_id: rewardId,
      });
      if (response?.data?.success) {
        formik.setFieldValue(
          'activities',
          _map(response?.data?.data?.Activities, (item: any, index: number) => {
            const categoryId7WithQtyRequired =
              item?.category?.id !== 7 && item?.category?.qty_req === 0;
            if (item?.isDefine === ADD_CAMPAIGN_TYPE.CHALLENGE) {
              return {
                id: item?.id,
                collapseRowId: index + 1,
                challengeScheduleId: item?.challenge_schedule_id,
                title: item?.ch?.challenge_name,
                challengePoints: item?.point,
                challengeCheckList:
                  _find(campaignCheckList?.challengeCheckList, {
                    value: item?.reward_for,
                  }) || campaignCheckList?.challengeCheckList[0],
                pointStartDate: setDatePickerFormat(item?.start_date),
                pointDeadlineDate: setDatePickerFormat(item?.end_date),
                submissionPointDeadlineDate: setDatePickerFormat(
                  item?.point_end_date
                ),
                afterDeadlineDate: setDatePickerFormat(
                  item?.after_deadline_date
                ),
                considerAfterDeadline: item?.consider_after_deadline
                  ? true
                  : false,
                order:
                  item?.order_id === 0 ? '0' : item?.order_id || EMPTY_STRING,
                isDefine: item?.isDefine,
              };
            }
            return {
              id: item?.id,
              collapseRowId: index + 1,
              activityId: item?.activity?.id || NULL,
              categoryId: item?.category?.id || NULL,
              qty_req: item?.category?.qty_req,
              reqby_usr: item?.category?.reqby_usr,
              reqby_spouse: item?.category?.reqby_spouse,
              max_freto_earn_point: item?.category?.max_freto_earn_point,
              point_for_each: item?.category?.point_for_each,
              max_point_per_cham: item?.category?.max_point_per_cham,
              title:
                item?.isDefine === ADD_CAMPAIGN_TYPE.ACTIVITY
                  ? item?.activity_name
                  : item?.category?.category_name,
              customName: item?.cust_name || EMPTY_STRING,
              considerPartOfCategory: item?.category_visibility ? true : false,
              clickShowActivityCompleteIncompleteStatus: item?.is_display_status
                ? true
                : false,
              clickHideCategoryActivityPage: item?.is_hidden_on_activity_page
                ? true
                : false,
              openType: _find(openType, { id: item?.opentype }) || openType[0],
              openInternal: item?.interlinks || NULL,
              openExternal: item?.openexternal || EMPTY_STRING,
              sourceType1:
                (item?.activity?.id === 1 &&
                  _find(campaignCheckList?.sourceType1, {
                    value: item?.source_type,
                  })) ||
                campaignCheckList?.sourceType1[1],
              sourceType:
                (item?.activity?.id === 11 &&
                  _find(campaignCheckList?.sourceType, {
                    value: item?.source_type,
                  })) ||
                campaignCheckList?.sourceType[0],
              video: item?.activity?.id === 4887 ? item?.videos || NULL : NULL,
              post: item?.activity?.id === 5905 ? item?.post || NULL : NULL,
              countType:
                (item?.activity?.id === 11 &&
                  _find(campaignCheckList?.countType, {
                    value: item?.count_type,
                  })) ||
                campaignCheckList?.countType[0],
              alternative:
                item?.category?.id === 7 || categoryId7WithQtyRequired
                  ? item?.altactivity || NULL
                  : NULL,
              description: item?.cust_description || EMPTY_STRING,
              quantityRequired: item?.quentity || EMPTY_STRING,
              optionsFrequency:
                (item?.qty_req === 2 &&
                  _find(optionsFrequencyType, { id: item?.optionsfre })) ||
                optionsFrequencyType[0],
              requiredByUser:
                item?.category?.reqby_usr === 1 &&
                item?.required_by_user === 'Y'
                  ? true
                  : false,
              requiredBySpouse:
                item?.category?.reqby_spouse === 1 &&
                item?.required_by_spouse === 'Y'
                  ? true
                  : false,
              frequency:
                (item?.category?.max_freto_earn_point === 1 &&
                  _find(frequencyType, { id: item?.frequincy })) ||
                frequencyType[0],
              maxFrequencyEarnPoints:
                item?.category?.max_freto_earn_point === 1
                  ? item?.frequincy_max_point
                  : EMPTY_STRING,
              mac:
                item?.category?.max_freto_earn_point === 1 &&
                item?.activity?.id === 8784
                  ? item?.min_act_req_camp
                  : EMPTY_STRING,
              foodWaterGoalBased:
                item?.category?.max_freto_earn_point === 1 &&
                item?.activity?.id === 151
                  ? item?.steps
                  : EMPTY_STRING,
              waterGoalBased:
                item?.category?.max_freto_earn_point === 1 &&
                item?.activity?.id === 10
                  ? item?.steps
                  : EMPTY_STRING,
              footGoalBased:
                item?.category?.max_freto_earn_point === 1 &&
                item?.activity?.id === 6
                  ? item?.steps
                  : EMPTY_STRING,
              totalStepsEarnPoints:
                item?.category?.max_freto_earn_point === 1 &&
                item?.activity?.id === 11
                  ? item?.steps
                  : EMPTY_STRING,
              pointsForEach:
                item?.category?.point_for_each === 1
                  ? item?.point_for_each
                  : EMPTY_STRING,
              maxPointsPerCampaign:
                item?.category?.max_point_per_cham === 1
                  ? item?.max_point
                  : EMPTY_STRING,
              order:
                item?.order_id === 0 ? '0' : item?.order_id || EMPTY_STRING,
              pointStartDate: setDatePickerFormat(item?.start_date),
              pointDeadlineDate: setDatePickerFormat(item?.end_date),
              submissionPointDeadlineDate: setDatePickerFormat(
                item?.point_end_date
              ),
              afterDeadlineDate: setDatePickerFormat(item?.after_deadline_date),
              considerAfterDeadline: item?.consider_after_deadline
                ? true
                : false,
              isDefine: item?.isDefine,
            };
          })
        );
        formik.setFieldValue(
          'rewardName',
          response?.data?.data?.rewards?.reward_name || EMPTY_STRING
        );
        formik.setFieldValue(
          'rewardOrder',
          response?.data?.data?.rewards?.order_id === 0
            ? '0'
            : response?.data?.data?.rewards?.order_id || EMPTY_STRING
        );
        formik.setFieldValue(
          'rewardCheckList',
          setDefaultCheckList(
            formik?.values?.rewardCheckList,
            response?.data?.data?.rewards
          )
        );
        formik.setFieldValue(
          'hireDateCount',
          response?.data?.data?.rewards?.hire_date_count === 0
            ? '0'
            : response?.data?.data?.rewards?.hire_date_count || EMPTY_STRING
        );
        formik.setFieldValue(
          'eligibility',
          _find(eligibilitySettingList, {
            id: response?.data?.data?.rewards?.eligibility,
          }) || eligibilitySettingList[0]
        );
        formik.setFieldValue(
          'organizationAdminEngagementTabSettings',
          _filter(organizationAdminEngagementTabSettingsList, (list: any) =>
            _includes(
              convertStringToArray(
                response?.data?.data?.rewards?.org_tab_setting
              ),
              list.id
            )
          )
        );
        formik.setFieldValue(
          'rewardDescription',
          response?.data?.data?.rewards?.reward_desc || EMPTY_STRING
        );
        setSelectedAll(
          response?.data?.data?.rewards?.ins_reward === 1 ? true : false
        );
        getPlansList(response?.data?.data?.rewards?.insurance || EMPTY_ARRAY);
        formik.setFieldValue(
          'cashes',
          _map(response?.data?.data?.rewards?.cash, (item) => {
            return {
              id: item.id,
              customName: item?.cust_name || EMPTY_STRING,
              pointsRequiredByUser: item?.point_user || EMPTY_STRING,
              pointsRequiredBySpouse: item?.point_spouse || EMPTY_STRING,
              cashAmountForUser: item?.amt_user || EMPTY_STRING,
              cashAmountForSpouse: item?.amt_spouse || EMPTY_STRING,
              considerRequirements: item?.consider_require === 1 ? true : false,
              noMaxLimit: item?.max_point_limit === 1 ? true : false,
              order:
                item?.order_id === 0 ? '0' : item?.order_id || EMPTY_STRING,
            };
          })
        );
        formik.setFieldValue(
          'others',
          _map(response?.data?.data?.rewards?.other, (item) => {
            return {
              id: item.id,
              customName: item?.cust_name || EMPTY_STRING,
              pointsRequired: item?.point || EMPTY_STRING,
              noMaxLimit: item?.max_point_limit === 1 ? true : false,
              considerRequirements: item?.consider_require === 1 ? true : false,
              order:
                item?.order_id === 0 ? '0' : item?.order_id || EMPTY_STRING,
            };
          })
        );
        setLoading(false);
        return;
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!campaignId || !organizationId) {
      setLoading(true);
      return errorToast('Campaign and organization id is required.');
    }
    if (rewardId) {
      setDefaultValue();
    } else {
      getPlansList(EMPTY_ARRAY);
    }
  }, []);

  useEffect(() => {
    if (currentTab !== activeTab) {
      setActiveTab(currentTab);
    }
  }, [currentTab]);

  const handleTabChange = (value: number) => {
    clearValidation();
    setActiveTab(value);
    router.push(
      rewardId
        ? `/campaign/campaign-list/add-reward/${campaignId}/${organizationId}/${rewardId}?tab=${value}`
        : `/campaign/campaign-list/add-reward/${campaignId}/${organizationId}?tab=${value}`
    );
  };

  const clearValidation = () => {
    formik.setErrors({}); // Clear all errors
    formik.setTouched({}); // Clear all touched fields
  };

  const validationSchema = Yup.object().shape({
    activities: Yup.array().when('$condition', (condition, schema) =>
      _includes([0, 1], activeTab)
        ? Yup.array().of(
            Yup.object().shape({
              quantityRequired: Yup.string().when(
                'isDefine',
                (condition, schema) =>
                  activeTab === 0 &&
                  _includes(
                    [ADD_CAMPAIGN_TYPE.ACTIVITY, ADD_CAMPAIGN_TYPE.CATEGORY],
                    condition[0]
                  )
                    ? schema.required('Quantity required is required.')
                    : schema.notRequired()
              ),
              maxFrequencyEarnPoints: Yup.string().when(
                'max_freto_earn_point',
                (condition, schema) =>
                  activeTab === 0 && condition[0] === 1
                    ? schema
                        .required('Max frequency to earn points is required.')
                        .test(
                          'is-greater-than-0',
                          'Value must be greater than 0',
                          (value) => {
                            const num = Number(value);
                            return !isNaN(num) && num > 0;
                          }
                        )
                    : schema.notRequired()
              ),
              mac: Yup.string().when(
                ['max_freto_earn_point', 'activityId'],
                (condition, schema) =>
                  activeTab === 0 && condition[0] === 1 && condition[1] === 8784
                    ? schema.required('MAC is required.')
                    : schema.notRequired()
              ),
              foodWaterGoalBased: Yup.string().when(
                ['max_freto_earn_point', 'activityId'],
                (condition, schema) =>
                  activeTab === 0 && condition[0] === 1 && condition[1] === 151
                    ? schema.required('Food & water - goal based is required.')
                    : schema.notRequired()
              ),
              waterGoalBased: Yup.string().when(
                ['max_freto_earn_point', 'activityId'],
                (condition, schema) =>
                  activeTab === 0 && condition[0] === 1 && condition[1] === 10
                    ? schema.required('Water - goal based is required.')
                    : schema.notRequired()
              ),
              footGoalBased: Yup.string().when(
                ['max_freto_earn_point', 'activityId'],
                (condition, schema) =>
                  activeTab === 0 && condition[0] === 1 && condition[1] === 6
                    ? schema.required('Food - goal based is required.')
                    : schema.notRequired()
              ),
              totalStepsEarnPoints: Yup.string().when(
                ['max_freto_earn_point', 'activityId'],
                (condition, schema) =>
                  activeTab === 0 && condition[0] === 1 && condition[1] === 11
                    ? schema.required(
                        'Total steps to to earn points is required.'
                      )
                    : schema.notRequired()
              ),
              pointsForEach: Yup.string().when(
                'point_for_each',
                (condition, schema) =>
                  activeTab === 0 && condition[0] === 1
                    ? schema
                        .required('Points for each is required.')
                        .test(
                          'is-greater-than-0',
                          'Value must be greater than 0',
                          (value) => {
                            const num = Number(value);
                            return !isNaN(num) && num > 0;
                          }
                        )
                    : schema.notRequired()
              ),
              maxPointsPerCampaign: Yup.string().when(
                'max_point_per_cham',
                (condition, schema) =>
                  activeTab === 0 && condition[0] === 1
                    ? schema
                        .required('Max points per campaign is required.')
                        .test(
                          'is-greater-than-0',
                          'Value must be greater than 0',
                          (value) => {
                            const num = Number(value);
                            return !isNaN(num) && num > 0;
                          }
                        )
                    : schema.notRequired()
              ),
              challengePoints: Yup.string().when(
                'isDefine',
                (condition, schema) =>
                  activeTab === 0 &&
                  condition[0] === ADD_CAMPAIGN_TYPE.CHALLENGE
                    ? schema.required('Points is required.')
                    : schema.notRequired()
              ),
              pointDeadlineDate: Yup.date().when(
                '$condition',
                (condition, schema) =>
                  activeTab === 1
                    ? schema.test(
                        'is-after-pointStartDate',
                        'To date must be after start date',
                        (value, context) => {
                          const { pointStartDate } = context.parent;
                          if (pointStartDate && value) {
                            return moment(value).isSameOrAfter(
                              moment(pointStartDate)
                            );
                          }
                          return true;
                        }
                      )
                    : schema.notRequired()
              ),
              submissionPointDeadlineDate: Yup.date().when(
                '$condition',
                (condition, schema) =>
                  activeTab === 1
                    ? schema
                        .notRequired()
                        .test(
                          'is-after-pointStartDate',
                          'To date must be after start date',
                          (value, context) => {
                            const { pointStartDate } = context.parent;
                            if (pointStartDate && value) {
                              return moment(value).isSameOrAfter(
                                moment(pointStartDate)
                              );
                            }
                            return true;
                          }
                        )
                    : schema.notRequired()
              ),
              afterDeadlineDate: Yup.date().when(
                '$condition',
                (condition, schema) =>
                  activeTab === 1
                    ? schema
                        .notRequired()
                        .test(
                          'is-after-pointStartDate',
                          'To date must be after start date',
                          (value, context) => {
                            const { pointStartDate } = context.parent;
                            if (pointStartDate && value) {
                              return moment(value).isSameOrAfter(
                                moment(pointStartDate)
                              );
                            }
                            return true;
                          }
                        )
                    : schema.notRequired()
              ),
            })
          )
        : schema.notRequired()
    ),
    rewardName: Yup.string().when('$condition', (condition, schema) =>
      activeTab === 2
        ? schema.required('Reward name is required.')
        : schema.notRequired()
    ),
    rewardOrder: Yup.string().when('$condition', (condition, schema) =>
      activeTab === 2
        ? schema.required('Reward order is required.')
        : schema.notRequired()
    ),
    plans: Yup.array().when('$condition', (condition, schema) =>
      activeTab === 2
        ? Yup.array().of(
            Yup.object().shape({
              wellnessPlanSavings: Yup.string().when(
                'insuranceId',
                (condition, schema) =>
                  _includes(selected, condition[0])
                    ? schema.required('Wellness plan savings is required.')
                    : schema.notRequired()
              ),
              spouseSavings: Yup.string().when(
                'insuranceId',
                (condition, schema) =>
                  _includes(selected, condition[0])
                    ? schema.required('Spouse savings is required.')
                    : schema.notRequired()
              ),
              pointsRequiredByUser: Yup.string().when(
                'insuranceId',
                (condition, schema) =>
                  _includes(selected, condition[0])
                    ? schema.required('Points required by user is required.')
                    : schema.notRequired()
              ),
              pointsRequiredBySpouse: Yup.string().when(
                'insuranceId',
                (condition, schema) =>
                  _includes(selected, condition[0])
                    ? schema.required('points required by spouse is required.')
                    : schema.notRequired()
              ),
              order: Yup.string().when('insuranceId', (condition, schema) =>
                _includes(selected, condition[0])
                  ? schema.required('Order is required.')
                  : schema.notRequired()
              ),
            })
          )
        : schema.notRequired()
    ),
    cashes: Yup.array().when('$condition', (condition, schema) =>
      activeTab === 2
        ? Yup.array().of(
            Yup.object().shape({
              customName: Yup.string().required('Custom name is required.'),
              pointsRequiredByUser: Yup.string().required(
                'Points required by user is required.'
              ),
              pointsRequiredBySpouse: Yup.string().required(
                'Points required by spouse is required.'
              ),
              cashAmountForUser: Yup.string().required(
                'Cash amount for user is required.'
              ),
              cashAmountForSpouse: Yup.string().required(
                'Cash amount for spouse is required.'
              ),
              order: Yup.string().required('Order is required.'),
            })
          )
        : schema.notRequired()
    ),
    others: Yup.array().when('$condition', (condition, schema) =>
      activeTab === 2
        ? Yup.array().of(
            Yup.object().shape({
              customName: Yup.string().required('Custom name is required.'),
              pointsRequired: Yup.string().required(
                'Points required by user is required.'
              ),
              order: Yup.string().required('Order is required.'),
            })
          )
        : schema.notRequired()
    ),
  });

  const setStepsData = (item: any) => {
    if (item?.activityId === 151) {
      return item?.foodWaterGoalBased;
    } else if (item?.activityId === 10) {
      return item?.waterGoalBased;
    } else if (item?.activityId === 6) {
      return item?.footGoalBased;
    } else {
      return item?.totalStepsEarnPoints;
    }
  };

  const setActivitiesData = (activitiesList: any) => {
    return _map(activitiesList, (item: any) => {
      const categoryId7WithQtyRequired =
        item?.categoryId !== 7 && item?.qty_req === 0;
      if (item?.isDefine === ADD_CAMPAIGN_TYPE.CHALLENGE) {
        return {
          id: rewardId ? item?.id : UNDEFINED,
          challenge_schedule_id: item.challengeScheduleId,
          point: item?.challengePoints,
          reward_for: item?.challengeCheckList?.value,
          start_date: item?.pointStartDate
            ? moment(item?.pointStartDate).format(DATE_FORMATE.YYYY_MM_DD)
            : EMPTY_STRING,
          end_date: item?.pointDeadlineDate
            ? moment(item?.pointDeadlineDate).format(DATE_FORMATE.YYYY_MM_DD)
            : EMPTY_STRING,
          point_end_date: item?.submissionPointDeadlineDate
            ? moment(item?.submissionPointDeadlineDate).format(
                DATE_FORMATE.YYYY_MM_DD
              )
            : EMPTY_STRING,
          after_deadline_date: item?.afterDeadlineDate
            ? moment(item?.afterDeadlineDate).format(DATE_FORMATE.YYYY_MM_DD)
            : EMPTY_STRING,
          consider_after_deadline: item?.considerAfterDeadline ? 1 : 0,
          order_id: item?.order,
          isDefine: item?.isDefine,
        };
      }
      return {
        id: rewardId ? item?.id : UNDEFINED,
        activity_id: item?.activityId || UNDEFINED,
        category_id: item?.categoryId || UNDEFINED,
        cust_name: item?.customName,
        category_visibility: item?.considerPartOfCategory ? 1 : 0,
        is_display_status: item?.clickShowActivityCompleteIncompleteStatus
          ? 1
          : 0,
        is_hidden_on_activity_page: item?.clickHideCategoryActivityPage ? 1 : 0,
        opentype: item?.openType?.id,
        openinternal: item?.openInternal?.id || EMPTY_STRING,
        openexternal: item?.openExternal,
        source_type:
          item?.activityId === 1
            ? item?.sourceType1?.value
            : item?.activityId === 11
            ? item?.sourceType?.value
            : UNDEFINED,
        video:
          item?.activityId === 4887
            ? item?.video?.id || EMPTY_STRING
            : item?.activityId === 5905
            ? item?.post?.id || EMPTY_STRING
            : UNDEFINED,
        count_type: item?.countType?.value,
        alt_activity:
          item?.categoryId === 7 || categoryId7WithQtyRequired
            ? item?.alternative?.id || EMPTY_STRING
            : UNDEFINED,
        cust_description: item?.description,
        quentity: item?.quantityRequired,
        optionsfre:
          item?.qty_req === 2 ? item?.optionsFrequency?.id : UNDEFINED,
        required_by_user:
          item?.reqby_usr === 1
            ? item?.requiredByUser
              ? 'Y'
              : 'N'
            : UNDEFINED,
        required_by_spouse:
          item?.reqby_spouse === 1
            ? item?.requiredBySpouse
              ? 'Y'
              : 'N'
            : UNDEFINED,
        frequincy:
          item?.max_freto_earn_point === 1 ? item?.frequency?.id : UNDEFINED,
        frequincy_max_point:
          item?.max_freto_earn_point === 1
            ? item?.maxFrequencyEarnPoints
            : UNDEFINED,
        min_act_req_camp:
          item?.max_freto_earn_point === 1 && item?.activityId === 8784
            ? item?.mac
            : UNDEFINED,
        steps:
          item?.max_freto_earn_point === 1 &&
          _includes([151, 10, 6, 11], item?.activityId)
            ? setStepsData(item)
            : UNDEFINED,
        point_for_each:
          item?.point_for_each === 1 ? item?.pointsForEach : UNDEFINED,
        max_point:
          item?.max_point_per_cham === 1
            ? item?.maxPointsPerCampaign
            : UNDEFINED,
        order_id: item?.order,
        start_date: item?.pointStartDate
          ? moment(item?.pointStartDate).format(DATE_FORMATE.YYYY_MM_DD)
          : EMPTY_STRING,
        end_date: item?.pointDeadlineDate
          ? moment(item?.pointDeadlineDate).format(DATE_FORMATE.YYYY_MM_DD)
          : EMPTY_STRING,
        point_end_date: item?.submissionPointDeadlineDate
          ? moment(item?.submissionPointDeadlineDate).format(
              DATE_FORMATE.YYYY_MM_DD
            )
          : EMPTY_STRING,
        after_deadline_date: item?.afterDeadlineDate
          ? moment(item?.afterDeadlineDate).format(DATE_FORMATE.YYYY_MM_DD)
          : EMPTY_STRING,
        consider_after_deadline: item?.considerAfterDeadline ? 1 : 0,
        isDefine: item?.isDefine,
      };
    });
  };

  const createUpdateCampaign = async (values: any, data: any) => {
    try {
      const response: any = await addUpdateQuery(
        rewardId
          ? '/incentive/campaign-activity/update'
          : '/incentive/campaign-activity/create',
        {
          campaign_id: data?.campaign_id,
          organization_id: data?.organization_id,
          reward_id: data?.reward_id,
          activityData: JSON.stringify(setActivitiesData(values?.activities)),
        },
        rewardId ? 'put' : UNDEFINED
      );
      if (response?.data?.success) {
        successToast(
          rewardId
            ? 'Reward updated successfully.'
            : 'Reward created successfully.'
        );
        dispatch(setRewardsListRefetch(true));
        return router.push(
          `/campaign/campaign-list${tableFilter?.campaigns || EMPTY_STRING}`
        );
      }
      setButtonLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      if (_size(values?.activities) === 0) {
        return errorToast(
          'Please select at least any one activity or any one challenges or any one category.'
        );
      }
      if (_size(values?.activities) !== 0) {
        const orders = _filter(
          _map(values?.activities, (a: any) => parseInt(a.order)),
          (o: any) => !_isNaN(o)
        );
        const hasDuplicates = _size(orders) !== _size(_uniq(orders));
        if (hasDuplicates) return errorToast('Order must be unique.');
      }
      if (
        activeTab === 2 &&
        _size(selected) === 0 &&
        _size(values?.cashes) === 0 &&
        _size(values?.others) === 0
      ) {
        return errorToast(
          'Please add at least any one insurance or any one cash or any one other.'
        );
      }
      const rewardData = {
        id: rewardId ? rewardId : UNDEFINED,
        campaign_id: campaignId,
        organization_id: organizationId,
        reward_name: values?.rewardName,
        order_id: values?.rewardOrder,
        hire_date_count: values?.hireDateCount,
        ...getCheckListValues(values?.rewardCheckList),
        eligibility: values?.eligibilitySetting?.id,
        org_tab_setting: getMultipleSelectBoxIds(
          values?.organizationAdminEngagementTabSettings
        ),
        reward_desc: values?.rewardDescription,
        ins_reward: _size(selected) > 0 ? 1 : 0,
        ins_datas: JSON.stringify(
          _map(values?.plans, (item) => {
            if (_includes(selected, item.insuranceId)) {
              return {
                id: rewardId ? item?.id : UNDEFINED,
                ins_id: item.insuranceId,
                cust_name: item.customName,
                amt_user: item.wellnessPlanSavings,
                amt_spouse: item.spouseSavings,
                point_user: item.pointsRequiredByUser,
                point_spouse: item.pointsRequiredBySpouse,
                max_point_limit: item.noMaxLimit ? 1 : 0,
                consider_require: item.considerRequirements ? 1 : 0,
                order_id: item.order,
              };
            }
            return NULL;
          }).filter(Boolean)
        ),
        cash_reward: _size(values?.cashes) > 0 ? 1 : 0,
        cash_datas: JSON.stringify(
          _map(values?.cashes, (item) => {
            return {
              id: rewardId ? item?.id : UNDEFINED,
              cust_name: item.customName,
              point_user: item.pointsRequiredByUser,
              point_spouse: item.pointsRequiredBySpouse,
              amt_user: item.cashAmountForUser,
              amt_spouse: item.cashAmountForSpouse,
              max_point_limit: item.noMaxLimit ? 1 : 0,
              consider_require: item.considerRequirements ? 1 : 0,
              order_id: item.order,
            };
          })
        ),
        other_reward: _size(values?.others) > 0 ? 1 : 0,
        other_datas: JSON.stringify(
          _map(values?.others, (item) => {
            return {
              id: rewardId ? item?.id : UNDEFINED,
              cust_name: item.customName,
              point: item.pointsRequired,
              max_point_limit: item.noMaxLimit ? 1 : 0,
              consider_require: item.considerRequirements ? 1 : 0,
              order_id: item.order,
            };
          })
        ),
      };
      if (activeTab === 0 || activeTab === 1) {
        handleTabChange(activeTab + 1);
      } else {
        setButtonLoading(true);
        try {
          const response: any = await addUpdateQuery(
            rewardId ? '/campaign/reward/update' : '/campaign/reward/create',
            rewardData,
            rewardId ? 'put' : UNDEFINED
          );
          if (response?.data?.success) {
            return createUpdateCampaign(values, response?.data?.data);
          }
          setButtonLoading(false);
          serverErrorToast(response);
        } catch (error) {
          setButtonLoading(false);
          return serverErrorToast(error);
        }
      }
    },
  });

  const setDataBeforeRefresh = (data: any, save?: boolean) => {
    return {
      ...data,
      activities: _map(data?.activities, (item: any) => ({
        ...item,
        pointStartDate: formatDateInSession(item?.pointStartDate, save),
        pointDeadlineDate: formatDateInSession(item?.pointDeadlineDate, save),
        submissionPointDeadlineDate: formatDateInSession(
          item?.submissionPointDeadlineDate,
          save
        ),
        afterDeadlineDate: formatDateInSession(item?.afterDeadlineDate, save),
      })),
    };
  };

  // Restore data when the page loads
  useEffect(() => {
    if (!rewardId) {
      const savedData = getAddRewardSession();
      if (savedData) {
        formik.setValues(setDataBeforeRefresh(savedData, true)); // Restore form values
        removeAddRewardSession(); // Clean up
      }
    }
  }, []);

  // Store data before page unload (refresh/close)
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (!rewardId) {
        setAddRewardSession(setDataBeforeRefresh(formik.values));
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [formik.values]); // Track form values so updates are saved

  const {
    selectedAll,
    selected,
    setSelectedAll,
    setSelected,
    handleSelectAllClick,
    handleSelectSingleClick,
  } = useSelectionHandlers(formik?.values?.plans);

  const TabPanel: any = (() => {
    switch (activeTab) {
      case 1:
        return (
          <Dates formik={formik} campaignId={campaignId} rewardId={rewardId} />
        );
      case 2:
        return (
          <Rewards
            formik={formik}
            selectedAll={selectedAll}
            selected={selected}
            handleSelectAllClick={handleSelectAllClick}
            handleSelectSingleClick={handleSelectSingleClick}
          />
        );
      default:
        return (
          <Activities
            formik={formik}
            campaignId={campaignId}
            organizationId={organizationId}
          />
        );
    }
  })();

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title='Add Reward' description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={3.7}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Tabs
              list={ADD_REWARD_TYPE}
              activeTab={activeTab}
              handleTabChange={_noop}
            />
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            {activeTab !== 0 && (
              <Box>
                <Button
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Previous'
                  backgroundColor='var(--color-button-background-primary-opacity)'
                  borderColor='var(--color-button-background-primary-opacity)'
                  textColor='var(--color-icon-file-check)'
                  onClick={() =>
                    activeTab !== 0 && handleTabChange(activeTab - 1)
                  }
                  width={100}
                />
              </Box>
            )}
            <Box>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text={activeTab === 2 ? 'Save' : 'Next'}
                backgroundColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                loading={buttonLoading}
                width={85}
              />
            </Box>
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Cancel'
                backgroundColor='var(--color-button-background-secondary)'
                textColor='var(--color-button-text-secondary)'
                borderColor='var(--color-button-background-secondary)'
                onClick={() =>
                  router.push(
                    `/campaign/campaign-list${
                      tableFilter?.campaigns || EMPTY_STRING
                    }`
                  )
                }
                width={85}
              />
            </Box>
          </Grid>
        </Grid>
        {TabPanel}
      </Form>
    </Box>
  );
};

export default withRole(
  AddReward,
  modulesAccess?.campaign?.campaignList?.addReward
);
