'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect, useRef } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import _size from 'lodash/size';
import _debounce from 'lodash/debounce';
import _slice from 'lodash/slice';
import _find from 'lodash/find';
import _includes from 'lodash/includes';

// Common Components
import Switch from '@/components/Switch';
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import TextFormatter from '@/components/TextFormatter';
import File from '@/components/Input/file';
import UploadedFileView from '@/components/UploadedFileView';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';

// Utils
import ROLE from '@common/constants/roles';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  SUPPORTED_IMAGE_EXTENSIONS,
  EMPTY_ARRAY,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { blockActivitiesAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { getMultipleSelectBoxIds } from '@common/helpers/defaults';
import { modulesList, myPlans } from '@common/mocks/myPlans';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Hook
import useAuth from '@/contexts/useAuth';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import {
  setOrganizationsList,
  setGlobalCoachOrganizationsList,
  setInterLinksList,
} from '@/redux/slices/commonSlice';
import {
  setActivitiesListRefetch,
  setChangeActivitiesOrderListRefetch,
} from '@/redux/slices/myPlanSlice';

// API
import { useApiQueries } from '@/api';

const frequencyTypeList = [
  { id: 0, name: 'Steps' },
  { id: 1, name: 'Miles' },
  { id: 2, name: 'Number of entry' },
];

const unitSizeList = [
  { id: 0, name: 'fl oz' },
  { id: 1, name: 'cup' },
  { id: 2, name: 'ml' },
];

const AddBlock = () => {
  const params = useParams<{ planId: string; blockId: string; id: string[] }>();
  const planId = params?.planId ? parseInt(params.planId) : NULL;
  const blockId = params?.blockId ? parseInt(params.blockId) : NULL;
  const activityId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { getOneQuery, getListQuery, addUpdateQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { user, userRole }: any = useAuth();
  const { isLoading, organizationsList, interLinksList, tableFilter } =
    useSelector((state: RootState) => state.commonReducer);

  const isGlobalCoach = _includes([ROLE.GLOBAL_COACH], userRole);
  useBreadcrumb(
    'My Plan',
    blockActivitiesAdd(
      isGlobalCoach,
      planId,
      blockId,
      activityId ? 'Edit Activity' : 'Add Activity'
    )
  );

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);
  const [status, setStatus] = useState(true);
  const [initialValues] = useState<any>({
    activity: {
      id: 0,
      activity_name: 'Add activity',
      category: null,
      accebility: null,
      company: null,
    },
    activityName: EMPTY_STRING,
    requirementBasedOn: myPlans?.requirementBasedOn[0],
    optometristFormBasedOn: myPlans?.optometristFormBasedOn[0],
    foodTrackerBasedOn: myPlans?.foodTrackerBasedOn[0],
    commonActivity: myPlans?.commonActivity[0],
    eventActivity: myPlans?.eventActivity[0],
    eventActivityGraterThan: '0',
    frequencyBasedOn: myPlans?.frequencyBasedOn[0],
    frequencyRange: EMPTY_STRING,
    frequencyType: frequencyTypeList[0],
    postVideoName: NULL,
    videoName: NULL,
    preventiveCareBasesOn: myPlans?.preventiveCareBasesOn[0],
    physicianBasedOn: myPlans?.physicianBasedOn1[0],
    startRange: EMPTY_STRING,
    endRange: EMPTY_STRING,
    range: EMPTY_STRING,
    baseType: myPlans?.baseType[0],
    unitSize: unitSizeList[0],
    organization: NULL,
    module: NULL,
    events: EMPTY_ARRAY,
    eventBasedOn: myPlans?.eventReBasedOn[0],
    graterThan: '0',
    selectedModuleValue: NULL,
    commonHealthBasedOn: myPlans?.commonHealthBasedOn[0],
    commonBasedOn: myPlans?.commonBasedOn[0],
    quizBasedOn: myPlans?.quizReBasedOn[0],
    quizStartRange: EMPTY_STRING,
    quizEndRange: EMPTY_STRING,
    wellbeingCategory: NULL,
    displayType: myPlans?.displayType[0],
    howMuchSecond: EMPTY_STRING,
    basedOnHealthPlan: myPlans?.basedOnHealthPlan[1],
    healthPlanName: EMPTY_STRING,
    days: EMPTY_STRING,
    attachImage: NULL,
    hideDefaultButton: myPlans?.basedOnHealthPlan[1],
    linkType: myPlans?.linkType[0],
    link: EMPTY_STRING,
    internalLink: NULL,
    description: EMPTY_STRING,
    buttonCustomText: EMPTY_STRING,
    gender: myPlans?.gender[0],
    age: myPlans?.age[0],
    ageOptions: myPlans?.ageOptions[0],
    areOptionStartRange: EMPTY_STRING,
    areOptionEndRange: EMPTY_STRING,
    areOptionRange: EMPTY_STRING,
    uploadType: myPlans?.uploadType[0],
    uploadText: EMPTY_STRING,
    optionActivities: EMPTY_ARRAY,
  });

  const [activitiesListLoading, setActivitiesListLoading] = useState(false);
  const [moduleSelectLoading, setModuleSelectLoading] = useState(false);
  const [postsListLoading, setPostsListLoading] = useState(false);
  const [videosListLoading, setVideosListLoading] = useState(false);
  const [optionActivitiesListLoading, setOptionActivitiesListLoading] =
    useState(false);
  const [wellbeingCategoriesListLoading, setWellbeingCategoriesListLoading] =
    useState(false);
  const [activitiesList, setActivitiesList] = useState<object | any>(
    EMPTY_ARRAY
  );
  const [eventsList, setEventsList] = useState(EMPTY_ARRAY);
  const [postsList, setPostsList] = useState(EMPTY_ARRAY);
  const [videosList, setVideosList] = useState(EMPTY_ARRAY);
  const [optionActivitiesList, setOptionActivitiesList] = useState(EMPTY_ARRAY);
  const [wellbeingCategoriesList, setWellbeingCategoriesList] =
    useState(EMPTY_ARRAY);
  const [selectedModuleList, setSelectedModuleList] =
    useState<any>(EMPTY_ARRAY);

  const HIDE_ACTIVITY_FIELDS = [-1, 11, 15, 5905, 16, 17, 18, 19, 4, 2, 5, 189];
  const HIDE_CATEGORY_FIELDS = [21, 43, 8, 20, 75, 36, 75];

  const getActivitiesList = async (searchValue?: string) => {
    if (!searchValue) return;
    setActivitiesListLoading(true);
    try {
      const response: any = await getListQuery('/activity/activity-list', {
        search_str: searchValue,
      });
      if (response?.data?.success) {
        setActivitiesList(response?.data?.data);
        return setActivitiesListLoading(false);
      }
      setActivitiesListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setActivitiesListLoading(false);
      return serverErrorToast(error);
    }
  };

  const getPostList = async (searchValue: string) => {
    if (!searchValue) return;
    setPostsListLoading(true);
    try {
      const response: any = await getListQuery(
        '/emotional-wellbeing/post/post-list',
        {
          search_str: isGlobalCoach ? EMPTY_STRING : searchValue,
        }
      );
      if (response?.data?.success) {
        setPostsList(response?.data?.data);
        return setPostsListLoading(false);
      }
      setPostsListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setPostsListLoading(false);
      return serverErrorToast(error);
    }
  };

  const getVideosList = async (searchValue: string) => {
    if (!searchValue) return;
    setVideosListLoading(true);
    try {
      const response: any = await getListQuery('/media-fitness/videos/list', {
        search_str: isGlobalCoach ? EMPTY_STRING : searchValue,
      });
      if (response?.data?.success) {
        setVideosList(response?.data?.data);
        return setVideosListLoading(false);
      }
      setVideosListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setVideosListLoading(false);
      return serverErrorToast(error);
    }
  };

  const getWellbeingCategoriesList = async (org: any) => {
    setWellbeingCategoriesListLoading(true);
    try {
      const response: any = await getListQuery(
        'emotional-wellbeing/category/list',
        {
          org_id: org?.id,
        }
      );
      if (response?.data?.success) {
        setWellbeingCategoriesList(response?.data?.data);
        return setWellbeingCategoriesListLoading(false);
      }
      setWellbeingCategoriesListLoading(false);
      serverErrorToast(response?.data);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  const getOptionActivitiesList = async () => {
    setOptionActivitiesListLoading(true);
    try {
      const response: any = await getListQuery('/my-plan/activity/list', {
        block_id: blockId,
        id: activityId || UNDEFINED,
      });
      if (response?.data?.success) {
        setOptionActivitiesList(response?.data?.data);
        return setOptionActivitiesListLoading(false);
      }
      setOptionActivitiesListLoading(false);
      serverErrorToast(response?.data);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  const resetMultipleSelectBoxValues = () => {
    setEventsList(EMPTY_ARRAY);
    setSelectedModuleList(EMPTY_ARRAY);
    formik.setFieldValue('events', EMPTY_ARRAY);
    formik.setFieldValue('selectedModuleValue', NULL);
  };

  const delayedQuery = useRef(
    _debounce((organization: any, module: any) => {
      if (!module) return;
      getSelectedModuleList(organization, module);
    }, 1000)
  ).current;

  const getSelectedModuleList = async (organization: any, module: any) => {
    setModuleSelectLoading(true);
    try {
      const response: any = await getOneQuery(
        '/my-plan/business-rule/activity-get',
        {
          organization_id: organization?.id,
          module_id: module?.id,
        }
      );
      if (response?.data?.success) {
        if (module?.id === modulesList[1]?.id) {
          setEventsList(response?.data?.data);
        } else {
          setSelectedModuleList(response?.data?.data);
        }
        return setModuleSelectLoading(false);
      }
      setModuleSelectLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setModuleSelectLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery('/my-plan/activity/get-one', {
        id: activityId,
      });
      if (response?.data?.success) {
        if (response?.data?.data?.ac) {
          formik.setFieldValue('activity', {
            id: response?.data?.data?.activity_id,
            activity_name: response?.data?.data?.ac?.activity_name,
            category: {
              id: response?.data?.data?.ac?.category_id,
              category_name: EMPTY_STRING,
            },
          });
        } else {
          formik.setFieldValue('activity', {
            id: -1,
            activity_name: 'Org Specific Activity',
          });
        }
        if (
          _includes([11, 15, 16, 17, 18, 19], response?.data?.data?.activity_id)
        ) {
          if (_includes([11, 15], response?.data?.data?.activity_id)) {
            formik.setFieldValue(
              'frequencyBasedOn',
              _find(myPlans?.frequencyBasedOn, {
                value: response?.data?.data?.frequency_base,
              })
            );
          }
          if (response?.data?.data?.frequency_base !== 4) {
            formik.setFieldValue(
              'frequencyRange',
              response?.data?.data?.f_range === 0
                ? '0'
                : response?.data?.data?.f_range || EMPTY_STRING
            );
            formik.setFieldValue(
              'frequencyType',
              _find(frequencyTypeList, { id: response?.data?.data?.f_type })
            );
          }
        }
        if (response?.data?.data?.activity_id === 4887) {
          formik.setFieldValue(
            'videoName',
            response?.data?.data?.video_type || NULL
          );
        }
        if (response?.data?.data?.activity_id === 4) {
          formik.setFieldValue(
            'preventiveCareBasesOn',
            _find(myPlans?.preventiveCareBasesOn, {
              value: response?.data?.data?.type,
            })
          );
        }
        if (response?.data?.data?.activity_id === 2) {
          formik.setFieldValue(
            'physicianBasedOn',
            _find(myPlans?.physicianBasedOn1, {
              value: response?.data?.data?.type,
            })
          );
        }
        if (response?.data?.data?.activity_id === 10) {
          formik.setFieldValue(
            'baseType',
            _find(myPlans?.baseType, { value: response?.data?.data?.wtype })
          );
          if (response?.data?.data?.wtype === 0) {
            formik.setFieldValue(
              'unitSize',
              _find(unitSizeList, { id: response?.data?.data?.wtypeunit })
            );
          }
        }
        if (_includes([5, 189], response?.data?.data?.activity_id)) {
          formik.setFieldValue(
            'optometristFormBasedOn',
            _find(myPlans?.optometristFormBasedOn, {
              value: response?.data?.data?.type,
            })
          );
        }
        if (response?.data?.data?.activity_id === 6) {
          formik.setFieldValue(
            'foodTrackerBasedOn',
            _find(myPlans?.foodTrackerBasedOn, {
              value: response?.data?.data?.wtype,
            })
          );
        }
        if (_includes([43, 8, 20, 75], response?.data?.data?.ac?.category_id)) {
          formik.setFieldValue(
            'commonActivity',
            _find(myPlans?.commonActivity, {
              value: response?.data?.data?.type,
            })
          );
        }
        if (response?.data?.data?.ac?.category_id === 21) {
          formik.setFieldValue(
            'eventActivity',
            _find(myPlans?.eventActivity, { value: response?.data?.data?.type })
          );
          if (_includes([0, 1], response?.data?.data?.type))
            formik.setFieldValue(
              'eventActivityGraterThan',
              response?.data?.data?.grater_than === 0
                ? '0'
                : response?.data?.data?.grater_than || EMPTY_STRING
            );
        }
        if (response?.data?.data?.ac?.category_id === 36) {
          formik.setFieldValue(
            'quizBasedOn',
            _find(myPlans?.quizReBasedOn, { value: response?.data?.data?.type })
          );
          if (_includes([0], response?.data?.data?.type)) {
            formik.setFieldValue(
              'quizStartRange',
              response?.data?.data?.s_range === 0
                ? '0'
                : response?.data?.data?.s_range || EMPTY_STRING
            );
            formik.setFieldValue(
              'quizEndRange',
              response?.data?.data?.e_range === 0
                ? '0'
                : response?.data?.data?.e_range || EMPTY_STRING
            );
          }
        }
        if (response?.data?.data?.ac?.category_id === 75) {
          formik.setFieldValue(
            'postVideoName',
            response?.data?.data?.post_video_type || NULL
          );
        }
        if (response?.data?.data?.activity_id === 0) {
          formik.setFieldValue(
            'custom_name',
            response?.data?.data?.ac?.activity_name || EMPTY_STRING
          );
        }
        if (
          !_includes(HIDE_ACTIVITY_FIELDS, response?.data?.data?.activity_id) &&
          !_includes(
            HIDE_CATEGORY_FIELDS,
            response?.data?.data?.ac?.category_id
          )
        ) {
          formik.setFieldValue(
            'requirementBasedOn',
            _find(myPlans?.requirementBasedOn, {
              value: response?.data?.data?.type,
            })
          );
          if (response?.data?.data?.type === 0) {
            formik.setFieldValue(
              'startRange',
              response?.data?.data?.s_range === 0
                ? '0'
                : response?.data?.data?.s_range || EMPTY_STRING
            );
            formik.setFieldValue(
              'endRange',
              response?.data?.data?.e_range === 0
                ? '0'
                : response?.data?.data?.e_range || EMPTY_STRING
            );
          }
          if (
            response?.data?.data?.type === 1 ||
            response?.data?.data?.type === 2
          ) {
            formik.setFieldValue(
              'range',
              response?.data?.data?.s_range === 0
                ? '0'
                : response?.data?.data?.s_range || EMPTY_STRING
            );
          }
        }
        formik.setFieldValue(
          'organization',
          response?.data?.data?.company || NULL
        );
        formik.setFieldValue(
          'module',
          _find(modulesList, { id: response?.data?.data?.module_id })
        );
        if (
          response?.data?.data?.activity_id === -1 &&
          response?.data?.data?.module_id
        ) {
          getSelectedModuleList(
            response?.data?.data?.company,
            _find(modulesList, { id: response?.data?.data?.module_id })
          );
          if (response?.data?.data?.module_id === modulesList[1]?.id) {
            formik.setFieldValue(
              'events',
              response?.data?.data?.module_list || EMPTY_ARRAY
            );
            formik.setFieldValue(
              'eventBasedOn',
              _find(myPlans?.eventReBasedOn, {
                value: response?.data?.data?.type,
              })
            );
            if (_includes([0, 1], response?.data?.data?.type))
              formik.setFieldValue(
                'graterThan',
                response?.data?.data?.grater_than === 0
                  ? '0'
                  : response?.data?.data?.grater_than || EMPTY_STRING
              );
          } else {
            formik.setFieldValue(
              'selectedModuleValue',
              response?.data?.data?.module_list[0] || NULL
            );
            if (
              _includes([2, 7], response?.data?.data?.module_id) &&
              response?.data?.data?.org_activity_id
            ) {
              formik.setFieldValue(
                'commonHealthBasedOn',
                _find(myPlans?.commonHealthBasedOn, {
                  value: response?.data?.data?.type,
                })
              );
            }
            if (
              _includes([3, 4, 5, 8], response?.data?.data?.module_id) &&
              response?.data?.data?.org_activity_id
            ) {
              formik.setFieldValue(
                'commonBasedOn',
                _find(myPlans?.commonBasedOn, {
                  value: response?.data?.data?.type,
                })
              );
            }
            if (
              response?.data?.data?.module_id === modulesList[6]?.id &&
              response?.data?.data?.org_activity_id
            ) {
              formik.setFieldValue(
                'quizBasedOn',
                _find(myPlans?.quizReBasedOn, {
                  value: response?.data?.data?.type,
                })
              );
              if (_includes([0], response?.data?.data?.type)) {
                formik.setFieldValue(
                  'quizStartRange',
                  response?.data?.data?.s_range === 0
                    ? '0'
                    : response?.data?.data?.s_range || EMPTY_STRING
                );
                formik.setFieldValue(
                  'quizEndRange',
                  response?.data?.data?.e_range === 0
                    ? '0'
                    : response?.data?.data?.e_range || EMPTY_STRING
                );
              }
            }
            if (response?.data?.data?.module_id === modulesList[9]?.id) {
              if (parseInt(response?.data?.data?.org_activity_id) === 0) {
                formik.setFieldValue(
                  'wellbeingCategory',
                  response?.data?.data?.wellbeing_category || NULL
                );
              } else {
                formik.setFieldValue(
                  'displayType',
                  _find(myPlans?.displayType, {
                    value: response?.data?.data?.display_type,
                  })
                );
                formik.setFieldValue(
                  'howMuchSecond',
                  response?.data?.data?.video_second || EMPTY_STRING
                );
              }
              formik.setFieldValue(
                'commonActivity',
                _find(myPlans?.commonActivity, {
                  value: response?.data?.data?.type,
                })
              );
            }
          }
        }
        formik.setFieldValue(
          'basedOnHealthPlan',
          _find(myPlans?.basedOnHealthPlan, {
            value: response?.data?.data?.healthplan,
          })
        );
        formik.setFieldValue(
          'healthPlanName',
          response?.data?.data?.healthplan_name || EMPTY_STRING
        );
        formik.setFieldValue(
          'days',
          response?.data?.data?.days === 0
            ? '0'
            : response?.data?.data?.days || EMPTY_STRING
        );
        formik.setFieldValue(
          'attachImage',
          response?.data?.data?.icon
            ? {
                file: NULL,
                uploadedFileView: `${response?.data?.data?.icon}?${Date.now()}`,
              }
            : NULL
        );
        formik.setFieldValue(
          'hideDefaultButton',
          _find(myPlans?.basedOnHealthPlan, {
            value: response?.data?.data?.hide_button,
          })
        );
        formik.setFieldValue(
          'linkType',
          _find(myPlans?.linkType, { value: response?.data?.data?.link_type })
        );
        formik.setFieldValue(
          'link',
          response?.data?.data?.link || EMPTY_STRING
        );
        formik.setFieldValue(
          'internalLink',
          response?.data?.data?.link_list || NULL
        );
        formik.setFieldValue(
          'description',
          response?.data?.data?.description || EMPTY_STRING
        );
        formik.setFieldValue(
          'buttonCustomText',
          response?.data?.data?.button_text || EMPTY_STRING
        );
        formik.setFieldValue(
          'gender',
          _find(myPlans?.gender, { value: response?.data?.data?.gender })
        );
        formik.setFieldValue(
          'age',
          _find(myPlans?.age, { value: response?.data?.data?.age })
        );
        formik.setFieldValue(
          'ageOptions',
          _find(myPlans?.ageOptions, { value: response?.data?.data?.ageoption })
        );
        formik.setFieldValue(
          'areOptionStartRange',
          response?.data?.data?.age_s_range === 0
            ? '0'
            : response?.data?.data?.age_s_range || EMPTY_STRING
        );
        formik.setFieldValue(
          'areOptionEndRange',
          response?.data?.data?.age_e_range === 0
            ? '0'
            : response?.data?.data?.age_e_range || EMPTY_STRING
        );
        formik.setFieldValue(
          'areOptionRange',
          response?.data?.data?.age_s_range === 0
            ? '0'
            : response?.data?.data?.age_s_range || EMPTY_STRING
        );
        formik.setFieldValue(
          'uploadType',
          _find(myPlans?.uploadType, { value: response?.data?.data?.add_image })
        );
        if (response?.data?.data?.activity_id === 7717)
          formik.setFieldValue(
            'uploadText',
            response?.data?.data?.upload_text || EMPTY_ARRAY
          );
        formik.setFieldValue(
          'optionActivities',
          response?.data?.data?.activity_list || EMPTY_ARRAY
        );
        setStatus(response?.data?.data?.status ? true : false);
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!planId) {
      setLoading(true);
      return errorToast('Block id is required.');
    }
    if (activityId) setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    activity: Yup.object().required('Activity is required.'),
    frequencyRange: Yup.string().when(
      ['activity', 'frequencyBasedOn'],
      (condition, schema) =>
        _includes([11, 15, 16, 17, 18, 19], condition[0]?.id) &&
        condition[1]?.value !== 4
          ? schema.required('Range is required.')
          : schema.notRequired()
    ),
    postVideoName: Yup.object().when('activity', (condition, schema) =>
      condition[0]?.category?.id === 75
        ? schema.required('Post video name is required.')
        : schema.notRequired()
    ),
    activityName: Yup.string().when('activity', (condition, schema) =>
      condition[0]?.id === 0
        ? schema.required('Activity name is required.')
        : schema.notRequired()
    ),
    organization: Yup.object().when('activity', (condition, schema) =>
      condition[0]?.id === -1
        ? schema.required('Organization name is required.')
        : schema.notRequired()
    ),
    module: Yup.object().when(
      ['activity', 'organization'],
      (condition, schema) =>
        condition[0]?.id === -1 && condition[1]?.id
          ? schema.required('Module name is required.')
          : schema.notRequired()
    ),
    events: Yup.array().when(['activity', 'module'], (condition, schema) =>
      condition[0]?.id === -1 && condition[1]?.id === modulesList[1]?.id
        ? schema
            .required('Events is required.')
            .min(1, 'Select at least one event')
        : schema.notRequired()
    ),
    wellbeingCategory: Yup.object().when(
      ['activity', 'module', 'selectedModuleValue'],
      (condition, schema) =>
        condition[0]?.id === -1 &&
        condition[1]?.id === modulesList[9]?.id &&
        condition[2]?.id === 0
          ? schema.required('Wellbeing category is required.')
          : schema.notRequired()
    ),
    selectedModuleValue: Yup.object().when(
      ['activity', 'module'],
      (condition, schema) =>
        condition[0]?.id === -1 &&
        condition[1]?.id &&
        condition[1]?.id !== modulesList[1]?.id
          ? schema.required(`${condition[1]?.name} is required.`)
          : schema.notRequired()
    ),
    startRange: Yup.string().when(
      ['activity', 'requirementBasedOn'],
      (condition, schema) =>
        !_includes(HIDE_ACTIVITY_FIELDS, condition[0]?.id) &&
        !_includes(HIDE_CATEGORY_FIELDS, condition[0]?.category?.id) &&
        condition[1]?.value === 0
          ? schema
              .required('Please enter values.')
              .test(
                'is-less-than-end',
                'Start range must be less than or equal to end range.',
                function (value: any) {
                  const { endRange } = this.parent;
                  const start = parseFloat(value);
                  const end = parseFloat(endRange);
                  return start <= end;
                }
              )
          : schema.notRequired()
    ),
    endRange: Yup.string().when(
      ['activity', 'requirementBasedOn'],
      (condition, schema) =>
        !_includes(HIDE_ACTIVITY_FIELDS, condition[0]?.id) &&
        !_includes(HIDE_CATEGORY_FIELDS, condition[0]?.category?.id) &&
        condition[1]?.value === 0
          ? schema
              .required('Please enter values.')
              .test(
                'is-greater-than-start',
                'End range must be greater than or equal to start range.',
                function (value: any) {
                  const { startRange } = this.parent;
                  const end = parseFloat(value);
                  const start = parseFloat(startRange);
                  return end >= start;
                }
              )
          : schema.notRequired()
    ),
    range: Yup.string().when(
      ['activity', 'requirementBasedOn'],
      (condition, schema) =>
        (!_includes(HIDE_ACTIVITY_FIELDS, condition[0]?.id) &&
          !_includes(HIDE_CATEGORY_FIELDS, condition[0]?.category?.id) &&
          condition[1]?.value === 1) ||
        condition[1]?.value === 2
          ? schema.required('Please enter values.')
          : schema.notRequired()
    ),
    quizStartRange: Yup.string().when(
      ['activity', 'module', 'quizBasedOn'],
      (condition, schema) =>
        (condition[0]?.category?.id === 36 ||
          (condition[0]?.id === -1 &&
            condition[1]?.id &&
            condition[1]?.id === modulesList[6]?.id)) &&
        _includes([0], condition[2]?.value)
          ? schema
              .required('Please enter values.')
              .test(
                'is-less-than-end',
                'Start range must be less than or equal to end range.',
                function (value: any) {
                  const { quizEndRange } = this.parent;
                  const start = parseFloat(value);
                  const end = parseFloat(quizEndRange);
                  return start <= end;
                }
              )
          : schema.notRequired()
    ),
    quizEndRange: Yup.string().when(
      ['activity', 'module', 'quizBasedOn'],
      (condition, schema) =>
        (condition[0]?.category?.id === 36 ||
          (condition[0]?.id === -1 &&
            condition[1]?.id &&
            condition[1]?.id === modulesList[6]?.id)) &&
        _includes([0], condition[2]?.value)
          ? schema
              .required('Please enter values.')
              .test(
                'is-greater-than-start',
                'End range must be greater than or equal to start range.',
                function (value: any) {
                  const { quizStartRange } = this.parent;
                  const end = parseFloat(value);
                  const start = parseFloat(quizStartRange);
                  return end >= start;
                }
              )
          : schema.notRequired()
    ),
    healthPlanName: Yup.string().when(
      'basedOnHealthPlan',
      (condition, schema) =>
        condition[0]?.value === 1
          ? schema.required('Health plan name is required.')
          : schema.notRequired()
    ),
    days: Yup.string().required('Please enter days.'),
    attachImage: Yup.object().required('Please select image.'),
    areOptionStartRange: Yup.string().when(
      ['age', 'ageOptions'],
      (condition, schema) =>
        condition[0]?.value === 1 && condition[1]?.value === 5
          ? schema.test(
              'is-less-than-end',
              'Start range must be less than or equal to end range.',
              function (value: any) {
                const { areOptionEndRange } = this.parent;
                const start = parseFloat(value);
                const end = parseFloat(areOptionEndRange);
                return !areOptionEndRange || start <= end;
              }
            )
          : schema.notRequired()
    ),
    areOptionEndRange: Yup.string().when(
      ['age', 'ageOptions'],
      (condition, schema) =>
        condition[0]?.value === 1 && condition[1]?.value === 5
          ? schema.test(
              'is-greater-than-start',
              'End range must be greater than or equal to start range.',
              function (value: any) {
                const { areOptionStartRange } = this.parent;
                const end = parseFloat(value);
                const start = parseFloat(areOptionStartRange);
                return !areOptionStartRange || end >= start;
              }
            )
          : schema.notRequired()
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        let data: any = new FormData();
        if (activityId) data.append('id', activityId);
        data.append('plan_id', planId);
        data.append('block_id', blockId);
        data.append('activity_id', values?.activity?.id);
        if (_includes([11, 15, 16, 17, 18, 19], values?.activity?.id)) {
          if (_includes([11, 15], values?.activity?.id))
            data.append('frequency_base', values?.frequencyBasedOn?.value);
          if (values?.frequencyBasedOn?.value !== 4) {
            data.append('f_range', values?.frequencyRange);
            data.append('f_type', values?.frequencyType?.id);
          }
        }
        if (values?.activity?.id === 4887 && values?.videoName?.id)
          data.append('fpost_id', values?.videoName?.id);
        if (values?.activity?.id === 4)
          data.append('type', values?.preventiveCareBasesOn?.value);
        if (values?.activity?.id === 2)
          data.append('type', values?.physicianBasedOn?.value);
        if (values?.activity?.id === 10) {
          data.append('wtype', values?.baseType?.value);
          if (values?.baseType?.value === 0)
            data.append('wtypeunit', values?.unitSize?.id);
        }
        if (_includes([5, 189], values?.activity?.id))
          data.append('type', values?.optometristFormBasedOn?.value);
        if (values?.activity?.id === 6)
          data.append('wtype', values?.foodTrackerBasedOn?.value);
        if (_includes([43, 8, 20, 75], values?.activity?.category?.id))
          data.append('type', values?.commonActivity?.value);
        if (values?.activity?.category?.id === 21) {
          data.append('type', values?.eventActivity?.value);
          if (_includes([0, 1], values?.eventActivity?.value))
            data.append('grater_than', values?.eventActivityGraterThan);
        }
        if (values?.activity?.category?.id === 36) {
          data.append('type', values?.quizBasedOn?.value);
          if (_includes([0], values?.quizBasedOn?.value)) {
            data.append('s_range', values?.quizStartRange);
            data.append('e_range', values?.quizEndRange);
          }
        }
        if (values?.activity?.category?.id === 75) {
          data.append('post_id', values?.postVideoName?.id);
        }
        if (values?.activity?.id === 0)
          data.append('custom_name', values?.activityName);
        if (
          !_includes(HIDE_ACTIVITY_FIELDS, values?.activity?.id) &&
          !_includes(HIDE_CATEGORY_FIELDS, values?.activity?.category?.id)
        ) {
          data.append('type', values?.requirementBasedOn?.value);
          if (values?.requirementBasedOn?.value === 0) {
            data.append('s_range', values?.startRange);
            data.append('e_range', values?.endRange);
          }
          if (
            values?.requirementBasedOn?.value === 1 ||
            values?.requirementBasedOn?.value === 2
          ) {
            data.append('s_range', values?.range);
          }
        }
        if (values?.activity?.id === -1)
          data.append('organization_id', values?.organization?.id);
        if (values?.activity?.id === -1 && values?.organization?.id)
          data.append('module_id', values?.module?.id);
        if (values?.activity?.id === -1 && values?.module?.id) {
          if (values?.module?.id === modulesList[1]?.id) {
            data.append(
              'org_activity_id',
              getMultipleSelectBoxIds(values?.events)
            );
            data.append('type', values?.eventBasedOn?.value);
            if (_includes([0, 1], values?.eventBasedOn?.value))
              data.append('grater_than', values?.graterThan);
          } else {
            data.append('org_activity_id', values?.selectedModuleValue?.id);
            if (
              _includes([2, 7], values?.module?.id) &&
              values?.selectedModuleValue?.id
            ) {
              data.append('type', values?.commonHealthBasedOn?.value);
            }
            if (
              _includes([3, 4, 5, 8], values?.module?.id) &&
              values?.selectedModuleValue?.id
            ) {
              data.append('type', values?.commonBasedOn?.value);
            }
            if (
              values?.module?.id === modulesList[6]?.id &&
              values?.selectedModuleValue?.id
            ) {
              data.append('type', values?.quizBasedOn?.value);
              if (_includes([0], values?.quizBasedOn?.value)) {
                data.append('s_range', values?.quizStartRange);
                data.append('e_range', values?.quizEndRange);
              }
            }
            if (values?.module?.id === modulesList[9]?.id) {
              if (values?.selectedModuleValue?.id === 0) {
                data.append(
                  'wellbeing_category_id',
                  values?.wellbeingCategory?.id
                );
              } else {
                data.append('display_type', values?.displayType?.value);
                data.append('video_second', values?.howMuchSecond);
              }
              data.append('type', values?.commonActivity?.value);
            }
          }
        }
        data.append('healthplan', values?.basedOnHealthPlan?.value);
        if (values?.basedOnHealthPlan?.value === 1)
          data.append('healthplan_name', values?.healthPlanName);
        data.append('days', values?.days);
        if (values?.attachImage?.file)
          data.append('icon', values?.attachImage?.file);
        data.append('hide_button', values?.hideDefaultButton?.value);
        data.append('link_type', values?.linkType?.value);
        if (values?.linkType?.value === 1) {
          if (values?.internalLink?.id)
            data.append('link_id', values?.internalLink?.id);
        } else {
          data.append('link', values?.link);
        }
        data.append('description', values?.description);
        data.append('button_text', values?.buttonCustomText);
        data.append('gender', values?.gender?.value);
        data.append('age', values?.age?.value);
        if (values?.age?.value === 1) {
          data.append('ageoption', values?.ageOptions?.value);
          if (values?.ageOptions?.value === 5) {
            data.append('age_s_range', values?.areOptionStartRange);
            data.append('age_e_range', values?.areOptionEndRange);
          } else {
            data.append('age_s_range', values?.areOptionRange);
          }
        }
        data.append('add_image', values?.uploadType?.value);
        if (values?.activity?.id === 7717)
          data.append('upload_text', values?.uploadText);
        data.append(
          'option_activity_ids',
          getMultipleSelectBoxIds(values?.optionActivities)
        );
        data.append('status', status ? 1 : 0);
        const response: any = await addUpdateQuery(
          activityId ? '/my-plan/activity/update' : '/my-plan/activity/create',
          data,
          activityId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            activityId
              ? 'Activity has been updated successfully.'
              : 'Activity has been created successfully.'
          );
          dispatch(setActivitiesListRefetch(true));
          dispatch(setChangeActivitiesOrderListRefetch(true));
          return router.push(
            `/my-plan/plans/${planId}/view-blocks/${blockId}/view-activities${
              tableFilter?.blockActivities || EMPTY_STRING
            }`
          );
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  const quizSection = (
    <Box>
      <RadioGroupButtons
        label='Requirement Based On'
        list={myPlans?.quizReBasedOn}
        checked={formik?.values?.quizBasedOn}
        onClick={(value: any) => formik.setFieldValue('quizBasedOn', value)}
        marginBottom={2}
      />
      {_includes([0], formik?.values?.quizBasedOn?.value) && (
        <Grid container columnSpacing={2.5}>
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <Input
              formik={formik}
              type='number'
              name='quizStartRange'
              label='Start Range'
              marginBottom={15}
              required
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <Input
              formik={formik}
              type='number'
              name='quizEndRange'
              label='End Range'
              marginBottom={15}
              required
            />
          </Grid>
        </Grid>
      )}
    </Box>
  );

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta
        title={activityId ? 'Edit Activity' : 'Add Activity'}
        description=''
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {activityId ? 'Edit' : 'Add'} Activity
            </Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            {activityId && (
              <Stack
                direction='row'
                alignItems='center'
                spacing={1.3}
                className='cursor-pointer'
              >
                <Switch
                  defaultChecked={status}
                  onChange={() => setStatus(!status)}
                />
                <Typography color='var(--color-title)'>Status</Typography>
              </Stack>
            )}
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text={activityId ? 'Update' : 'Create'}
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              loading={buttonLoading}
              width={85}
            />
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Cancel'
              backgroundColor='var(--color-button-background-secondary)'
              textColor='var(--color-button-text-secondary)'
              borderColor='var(--color-button-background-secondary)'
              onClick={() =>
                router.push(
                  `/my-plan/plans/${planId}/view-blocks/${blockId}/view-activities${
                    tableFilter?.blockActivities || EMPTY_STRING
                  }`
                )
              }
              width={85}
            />
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <SelectBox
            list={activitiesList}
            formik={formik}
            name='activity'
            label='Select Activity'
            placeHolder='Search for a activities...'
            inputOnChange={getActivitiesList}
            onChange={(value: any) => {
              formik.setFieldValue('postVideoName', NULL);
              formik.setFieldValue('videoName', NULL);
            }}
            optionKey='activity_name'
            marginBottom={15}
            loading={activitiesListLoading}
            groupBy='category.category_name'
            reFetchSearchList
            required
          />
          {_includes(
            [11, 15, 16, 17, 18, 19],
            formik?.values?.activity?.id
          ) && (
            <Box>
              {_includes([11, 15], formik?.values?.activity?.id) && (
                <RadioGroupButtons
                  label='Frequency Based On'
                  list={myPlans?.frequencyBasedOn}
                  checked={formik?.values?.frequencyBasedOn}
                  onClick={(value: any) =>
                    formik.setFieldValue('frequencyBasedOn', value)
                  }
                  marginBottom={2}
                />
              )}
              {formik?.values?.frequencyBasedOn?.value !== 4 && (
                <Grid container columnSpacing={2.5}>
                  <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                    <Input
                      formik={formik}
                      type='number'
                      name='frequencyRange'
                      label='Range'
                      marginBottom={15}
                      required
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                    <SelectBox
                      list={frequencyTypeList}
                      formik={formik}
                      name='frequencyType'
                      label='Frequency Type'
                      placeHolder='-Select Frequency Type-'
                      optionKey='name'
                      marginBottom={15}
                      disableClearable
                    />
                  </Grid>
                </Grid>
              )}
            </Box>
          )}
          {formik?.values?.activity?.id === 4887 && (
            <SelectBox
              list={videosList}
              formik={formik}
              name='videoName'
              label='Video Name'
              placeHolder='Search for a videos...'
              inputOnChange={getVideosList}
              optionKey='name'
              loading={videosListLoading}
              marginBottom={15}
              reFetchSearchList={!isGlobalCoach}
            />
          )}
          {formik?.values?.activity?.id === 4 && (
            <RadioGroupButtons
              label='Requirement Based On'
              list={myPlans?.preventiveCareBasesOn}
              checked={formik?.values?.preventiveCareBasesOn}
              onClick={(value: any) =>
                formik.setFieldValue('preventiveCareBasesOn', value)
              }
              marginBottom={2}
            />
          )}
          {formik?.values?.activity?.id === 2 && (
            <RadioGroupButtons
              label='Requirement Based On'
              list={myPlans?.physicianBasedOn1}
              checked={formik?.values?.physicianBasedOn}
              onClick={(value: any) =>
                formik.setFieldValue('physicianBasedOn', value)
              }
              marginBottom={2}
            />
          )}
          {formik?.values?.activity?.id === 10 && (
            <Box>
              <RadioGroupButtons
                label='Base Type'
                list={myPlans?.baseType}
                checked={formik?.values?.baseType}
                onClick={(value: any) =>
                  formik.setFieldValue('baseType', value)
                }
                marginBottom={2}
              />
              {formik?.values?.baseType?.value === 0 && (
                <SelectBox
                  list={unitSizeList}
                  formik={formik}
                  name='unitSize'
                  label='Unit Size'
                  placeHolder='-Select Unit Size-'
                  optionKey='name'
                  marginBottom={15}
                  required
                />
              )}
            </Box>
          )}
          {_includes([5, 189], formik?.values?.activity?.id) && (
            <RadioGroupButtons
              label='Requirement Based On'
              list={myPlans?.optometristFormBasedOn}
              checked={formik?.values?.optometristFormBasedOn}
              onClick={(value: any) =>
                formik.setFieldValue('optometristFormBasedOn', value)
              }
              marginBottom={2}
            />
          )}
          {formik?.values?.activity?.id === 6 && (
            <RadioGroupButtons
              label='Base Type'
              list={myPlans?.foodTrackerBasedOn}
              checked={formik?.values?.foodTrackerBasedOn}
              onClick={(value: any) =>
                formik.setFieldValue('foodTrackerBasedOn', value)
              }
              marginBottom={2}
            />
          )}
          {formik?.values?.activity?.category?.id === 21 && (
            <Box>
              <RadioGroupButtons
                label='Requirement Based On'
                list={myPlans?.eventActivity}
                checked={formik?.values?.eventActivity}
                onClick={(value: any) =>
                  formik.setFieldValue('eventActivity', value)
                }
                marginBottom={2}
              />
              {_includes([0, 1], formik?.values?.eventActivity?.value) && (
                <Input
                  formik={formik}
                  type='number'
                  name='eventActivityGraterThan'
                  label='Grater Than'
                  marginBottom={15}
                />
              )}
            </Box>
          )}
          {formik?.values?.activity?.category?.id === 36 && quizSection}
          {formik?.values?.activity?.category?.id === 75 && (
            <SelectBox
              list={postsList}
              formik={formik}
              name='postVideoName'
              label='Post Video Name'
              placeHolder='Search for a post videos...'
              inputOnChange={getPostList}
              optionKey='title'
              groupBy='company_name'
              loading={postsListLoading}
              marginBottom={15}
              reFetchSearchList={!isGlobalCoach}
              required
            />
          )}
          {_includes(
            [43, 8, 20, 75],
            formik?.values?.activity?.category?.id
          ) && (
            <RadioGroupButtons
              label='Requirement Based On'
              list={myPlans?.commonActivity}
              checked={formik?.values?.commonActivity}
              onClick={(value: any) =>
                formik.setFieldValue('commonActivity', value)
              }
              marginBottom={2}
            />
          )}
          {formik?.values?.activity?.id === 0 && (
            <Input
              formik={formik}
              type='text'
              name='activityName'
              label='Activity Name'
              marginBottom={15}
              required
            />
          )}
          {!_includes(HIDE_ACTIVITY_FIELDS, formik?.values?.activity?.id) &&
            !_includes(
              HIDE_CATEGORY_FIELDS,
              formik?.values?.activity?.category?.id
            ) && (
              <Box>
                <RadioGroupButtons
                  label='Requirement Based On'
                  list={myPlans?.requirementBasedOn}
                  checked={formik?.values?.requirementBasedOn}
                  onClick={(value: any) =>
                    formik.setFieldValue('requirementBasedOn', value)
                  }
                  marginBottom={2}
                />
                {formik?.values?.requirementBasedOn?.value === 0 && (
                  <Grid container columnSpacing={2.5}>
                    <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                      <Input
                        formik={formik}
                        type='number'
                        name='startRange'
                        label='Start Range'
                        marginBottom={15}
                        required
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                      <Input
                        formik={formik}
                        type='number'
                        name='endRange'
                        label='End Range'
                        marginBottom={15}
                        required
                      />
                    </Grid>
                  </Grid>
                )}
                {_includes(
                  [1, 2],
                  formik?.values?.requirementBasedOn?.value
                ) && (
                  <Input
                    formik={formik}
                    type='number'
                    name='range'
                    label='Range'
                    marginBottom={15}
                    required
                  />
                )}
              </Box>
            )}
          {formik?.values?.activity?.id === -1 && (
            <Box>
              <SelectBox
                list={organizationsList}
                formik={formik}
                name='organization'
                label='Organization Name'
                placeHolder='-Select Organization-'
                optionKey='company_name'
                onDropdownOpen={() => {
                  if (isGlobalCoach) {
                    dispatch(
                      setGlobalCoachOrganizationsList(user?.id, getListQuery)
                    );
                  } else {
                    dispatch(setOrganizationsList(getListQuery));
                  }
                }}
                onChange={() => {
                  formik.setFieldValue('module', NULL);
                  resetMultipleSelectBoxValues();
                }}
                loading={
                  isLoading ===
                  (isGlobalCoach ? 'globalCoachOrganizations' : 'organizations')
                }
                marginBottom={15}
                required
              />
              {formik?.values?.organization?.id && (
                <SelectBox
                  list={_slice(modulesList, 1, 10)}
                  formik={formik}
                  name='module'
                  label='Module Name'
                  placeHolder='-Select Module-'
                  onChange={(value: any) => {
                    resetMultipleSelectBoxValues();
                    delayedQuery(formik?.values?.organization, value);
                  }}
                  optionKey='name'
                  marginBottom={15}
                  required
                />
              )}
              {formik?.values?.organization?.id &&
                formik?.values?.module?.id && (
                  <Box>
                    {formik?.values?.module?.id === modulesList[1]?.id ? (
                      <Box>
                        <SelectBox
                          list={eventsList}
                          formik={formik}
                          name='events'
                          label={`Select ${formik?.values?.module?.name}`}
                          placeHolder={`Select ${formik?.values?.module?.name}`}
                          groupBy={formik?.values?.module?.groupBy}
                          loading={moduleSelectLoading}
                          marginBottom={15}
                          multiple
                          required
                        />
                        {_size(formik?.values?.events) > 0 && (
                          <Box>
                            <RadioGroupButtons
                              label='Requirement Based On'
                              list={myPlans?.eventReBasedOn}
                              checked={formik?.values?.eventBasedOn}
                              onClick={(value: any) =>
                                formik.setFieldValue('eventBasedOn', value)
                              }
                              marginBottom={2}
                            />
                            {_includes(
                              [0, 1],
                              formik?.values?.eventBasedOn?.value
                            ) && (
                              <Input
                                formik={formik}
                                type='number'
                                name='graterThan'
                                label='Grater Than'
                                marginBottom={15}
                              />
                            )}
                          </Box>
                        )}
                      </Box>
                    ) : (
                      <Box>
                        <SelectBox
                          list={selectedModuleList}
                          formik={formik}
                          name='selectedModuleValue'
                          label={`Select ${formik?.values?.module?.name}`}
                          placeHolder={`Select ${formik?.values?.module?.name}`}
                          loading={moduleSelectLoading}
                          marginBottom={15}
                          required
                        />
                        {_includes([2, 7], formik?.values?.module?.id) &&
                          formik?.values?.selectedModuleValue?.id && (
                            <RadioGroupButtons
                              label='Requirement Based On'
                              list={myPlans?.commonHealthBasedOn}
                              checked={formik?.values?.commonHealthBasedOn}
                              onClick={(value: any) =>
                                formik.setFieldValue(
                                  'commonHealthBasedOn',
                                  value
                                )
                              }
                              marginBottom={2}
                            />
                          )}
                        {_includes([3, 4, 5, 8], formik?.values?.module?.id) &&
                          formik?.values?.selectedModuleValue?.id && (
                            <RadioGroupButtons
                              label='Requirement Based On'
                              list={myPlans?.commonBasedOn}
                              checked={formik?.values?.commonBasedOn}
                              onClick={(value: any) =>
                                formik.setFieldValue('commonBasedOn', value)
                              }
                              marginBottom={2}
                            />
                          )}
                        {formik?.values?.module?.id === modulesList[6]?.id &&
                          formik?.values?.selectedModuleValue?.id &&
                          quizSection}
                        {formik?.values?.module?.id === modulesList[9]?.id && (
                          <Box>
                            {formik?.values?.selectedModuleValue?.id === 0 ? (
                              <SelectBox
                                list={wellbeingCategoriesList}
                                formik={formik}
                                name='wellbeingCategory'
                                label='Wellbeing Category'
                                placeHolder='Select Wellbeing Category'
                                onDropdownOpen={() =>
                                  getWellbeingCategoriesList(
                                    formik?.values?.organization
                                  )
                                }
                                optionKey='title'
                                loading={wellbeingCategoriesListLoading}
                                marginBottom={15}
                                required
                              />
                            ) : (
                              <Box>
                                <RadioGroupButtons
                                  label='Display Type'
                                  list={myPlans?.displayType}
                                  checked={formik?.values?.displayType}
                                  onClick={(value: any) =>
                                    formik.setFieldValue('displayType', value)
                                  }
                                  marginBottom={2}
                                />
                                <Input
                                  formik={formik}
                                  type='number'
                                  name='howMuchSecond'
                                  label='How Much Second'
                                  marginBottom={15}
                                />
                              </Box>
                            )}
                            <RadioGroupButtons
                              label='Requirement Based On'
                              list={myPlans?.commonActivity}
                              checked={formik?.values?.commonActivity}
                              onClick={(value: any) =>
                                formik.setFieldValue('commonActivity', value)
                              }
                              marginBottom={2}
                            />
                          </Box>
                        )}
                      </Box>
                    )}
                  </Box>
                )}
            </Box>
          )}
          <RadioGroupButtons
            label='Based On Health Plan'
            list={myPlans?.basedOnHealthPlan}
            checked={formik?.values?.basedOnHealthPlan}
            onClick={(value: any) =>
              formik.setFieldValue('basedOnHealthPlan', value)
            }
            marginBottom={2}
          />
          {formik?.values?.basedOnHealthPlan?.value === 1 && (
            <Input
              formik={formik}
              type='text'
              name='healthPlanName'
              label='Health Plan Name'
              marginBottom={15}
              required
            />
          )}
          <Input
            formik={formik}
            type='number'
            name='days'
            label='Days'
            marginBottom={15}
            required
          />
          <File
            formik={formik}
            name='attachImage'
            label='Attach Image'
            acceptFile={SUPPORTED_IMAGE_EXTENSIONS}
            message='(Type : JPG, PNG, or JPEG only)'
            fileSize={2}
            marginBottom={15}
            required
          />
          <UploadedFileView
            show={
              formik?.values?.attachImage?.fileView ||
              formik?.values?.attachImage?.uploadedFileView
            }
            src={
              formik?.values?.attachImage?.fileView ||
              formik?.values?.attachImage?.uploadedFileView
            }
            alt='Image'
            loading={imageLoading}
            setLoading={setImageLoading}
            onClick={() => formik.setFieldValue('attachImage', NULL)}
            marginBottom={15}
          />
          <RadioGroupButtons
            label='Hide Default Button'
            list={myPlans?.basedOnHealthPlan}
            checked={formik?.values?.hideDefaultButton}
            onClick={(value: any) =>
              formik.setFieldValue('hideDefaultButton', value)
            }
            marginBottom={2}
          />
          <RadioGroupButtons
            label='Link Type'
            list={myPlans?.linkType}
            checked={formik?.values?.linkType}
            onClick={(value: any) => formik.setFieldValue('linkType', value)}
            marginBottom={2}
          />
          {formik?.values?.linkType?.value === 1 ? (
            <SelectBox
              list={interLinksList}
              formik={formik}
              name='internalLink'
              label='Link'
              placeHolder='-Select Link-'
              optionKey='linktitle'
              onDropdownOpen={() => dispatch(setInterLinksList(getListQuery))}
              loading={isLoading === 'interlinks'}
              marginBottom={15}
            />
          ) : (
            <Input
              formik={formik}
              type='textarea'
              name='link'
              label='Link'
              maxRows={5}
              height={150}
              marginBottom={15}
              multiline
            />
          )}
          <TextFormatter
            formik={formik}
            name='description'
            label='Description'
            marginBottom={2}
          />
          <Input
            formik={formik}
            type='text'
            name='buttonCustomText'
            label='Button Custom Text'
            marginBottom={15}
          />
          <RadioGroupButtons
            label='Gender'
            list={myPlans?.gender}
            checked={formik?.values?.gender}
            onClick={(value: any) => formik.setFieldValue('gender', value)}
            marginBottom={2}
          />
          <RadioGroupButtons
            label='Age'
            list={myPlans?.age}
            checked={formik?.values?.age}
            onClick={(value: any) => formik.setFieldValue('age', value)}
            marginBottom={2}
          />
          {formik?.values?.age?.value === 1 && (
            <Box>
              <RadioGroupButtons
                label='Age Options'
                list={myPlans?.ageOptions}
                checked={formik?.values?.ageOptions}
                onClick={(value: any) =>
                  formik.setFieldValue('ageOptions', value)
                }
                marginBottom={2}
              />
              {formik?.values?.ageOptions?.value === 5 ? (
                <Grid container columnSpacing={2.5}>
                  <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                    <Input
                      formik={formik}
                      type='number'
                      name='areOptionStartRange'
                      label='Start Range'
                      marginBottom={15}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                    <Input
                      formik={formik}
                      type='number'
                      name='areOptionEndRange'
                      label='End Range'
                      marginBottom={15}
                    />
                  </Grid>
                </Grid>
              ) : (
                <Input
                  formik={formik}
                  type='number'
                  name='areOptionRange'
                  label='Value'
                  marginBottom={15}
                />
              )}
            </Box>
          )}
          <RadioGroupButtons
            label='Upload Type'
            list={myPlans?.uploadType}
            checked={formik?.values?.uploadType}
            onClick={(value: any) => formik.setFieldValue('uploadType', value)}
            marginBottom={2}
          />
          {formik?.values?.activity?.id === 7717 && (
            <Input
              formik={formik}
              type='textarea'
              name='uploadText'
              label='File Selection Box Heading'
              maxRows={5}
              height={150}
              marginBottom={15}
              multiline
            />
          )}
          <SelectBox
            list={optionActivitiesList}
            formik={formik}
            name='optionActivities'
            label='Option Activities'
            placeHolder='-Select Alternative Activities-'
            onDropdownOpen={getOptionActivitiesList}
            loading={optionActivitiesListLoading}
            multiple
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AddBlock,
  modulesAccess?.myPlan?.plans?.plans?.blocks?.activities?.add
);
