// Libraries
import { useEffect, useState, Fragment } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _includes from 'lodash/includes';
import _some from 'lodash/some';
import _get from 'lodash/get';

// Common Components
import SelectBox from '@/components/SelectBox';

// Utils
import {
  EMPTY_ARRAY,
  UNDEFINED,
  NULL,
  EMPTY_STRING,
} from '@common/constants/defaults';
import { useServerToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

export const translationVideosList = [
  { id: 'Video', title: 'Video' },
  { id: 'category', title: 'Category' },
  { id: 'focus', title: 'Focus' },
  { id: 'equipment', title: 'Equipment' },
  { id: 'series', title: 'Series' },
  { id: 'instruction', title: 'Instruction' },
  { id: 'difficulty', title: 'Difficulty' },
  { id: 'durationrange', title: 'Duration Range' },
];

const CommonDropDowns = ({
  excludedSubMenus,
  currentSidebarMenu,
  formik,
  refresh,
}: any) => {
  const serverErrorToast = useServerToast();

  const { getListQuery } = useApiQueries();

  const [listingsLoading, setListingLoading] = useState<any>(false);
  const [organizationsList, setOrganizationsList] = useState(EMPTY_ARRAY);
  const [departmentsList, setDepartmentsList] = useState(EMPTY_ARRAY);
  const [locationsList, setLocationsList] = useState(EMPTY_ARRAY);
  const [surveyPopupList, setSurveyPopupList] = useState(EMPTY_ARRAY);
  const [upcomingActivitiesList, setUpcomingActivitiesList] =
    useState(EMPTY_ARRAY);
  const [submitFormsList, setSubmitFormsList] = useState(EMPTY_ARRAY);
  const [submittedFormsList, setSubmittedFormsList] = useState(EMPTY_ARRAY);
  const [submittedFormUserList, setSubmittedFormUserList] =
    useState(EMPTY_ARRAY);
  const [activitiesList, setActivitiesList] = useState(EMPTY_ARRAY);
  const [assessmentsList, setAssessmentsList] = useState(EMPTY_ARRAY);
  const [ehaOrganizationsList, setEHAOrganizationsList] = useState(EMPTY_ARRAY);
  const [trackerFoodDataList, setTrackerFoodDataList] = useState(EMPTY_ARRAY);
  const [eventsList, setEventsList] = useState(EMPTY_ARRAY);
  const [eventCategoriesList, setEventCategoriesList] = useState(EMPTY_ARRAY);
  const [challengesList, setChallengesList] = useState(EMPTY_ARRAY);
  const [challengeActivitiesList, setChallengeActivitiesList] =
    useState(EMPTY_ARRAY);
  const [campaignsList, setCampaignsList] = useState(EMPTY_ARRAY);
  const [campaignCategoriesList, setCampaignCategoriesList] =
    useState(EMPTY_ARRAY);
  const [quizzesList, setQuizzesList] = useState(EMPTY_ARRAY);
  const [quizCategoriesList, setQuizCategoriesList] = useState(EMPTY_ARRAY);
  const [webinarQuizzesList, setWebinarQuizzesList] = useState(EMPTY_ARRAY);
  const [plansList, setPlansList] = useState(EMPTY_ARRAY);
  const [mediaList, setMediaList] = useState(EMPTY_ARRAY);
  const [subVideosList, setSubVideosList] = useState(EMPTY_ARRAY);
  const [emotionalWellbeingList, setEmotionalWellbeingList] =
    useState(EMPTY_ARRAY);

  const resetMultipleSelectBoxValues = async () => {
    const stateSetters = [
      setDepartmentsList,
      setLocationsList,
      setSurveyPopupList,
      setUpcomingActivitiesList,
      setSubmitFormsList,
      setSubmittedFormsList,
      setSubmittedFormUserList,
      setActivitiesList,
      setAssessmentsList,
      setEHAOrganizationsList,
      setTrackerFoodDataList,
      setEventsList,
      setEventCategoriesList,
      setChallengesList,
      setChallengeActivitiesList,
      setCampaignsList,
      setCampaignCategoriesList,
      setQuizzesList,
      setWebinarQuizzesList,
      setQuizCategoriesList,
      setPlansList,
      setMediaList,
      setSubVideosList,
      setEmotionalWellbeingList,
    ];
    const formikFields = [
      'surveyPopup',
      'upcomingActivities',
      'submitForm',
      'submittedForm',
      'submittedFormUser',
      'activity',
      'question',
      'ehaOrganization',
      'trackerFood',
      'event',
      'eventCategory',
      'challenge',
      'challengeActivity',
      'campaign',
      'campaignsCategory',
      'quiz',
      'quizCategory',
      'webinarQuiz',
      'plan',
      'media',
      'fitnessVideo',
      'video',
      'emotionalWellbeing',
      'department',
      'location',
    ];

    // Reset state values
    await Promise.all(_map(stateSetters, (setter) => setter(EMPTY_ARRAY)));

    // Reset Formik field values with different logic for specific fields
    await Promise.all(
      _map(formikFields, (field) => formik.setFieldValue(field, NULL))
    );
  };

  useEffect(() => {
    setOrganizationsList(EMPTY_ARRAY);
    formik.setFieldValue('organization', NULL);
    resetMultipleSelectBoxValues();
  }, [formik?.values?.subMenu]);

  const setDefaultOrganization: Record<string, { id: string; title: string }> =
    {
      CovidPopup: { id: '0', title: 'Global Vaccination Type' },
      Activities: { id: '0', title: 'Global Activity' },
      Events: { id: '0', title: 'Global Events' },
      MyChallenges: { id: '0', title: 'Global Challenge' },
      Quizzes: { id: '0', title: 'Global Quizzes' },
      QuizWebinar: { id: '0', title: 'Global Webinar' },
      Fitnessvideos: { id: '0', title: 'Global Media' },
      QuickLink: { id: '0', title: 'Global Folder & Quicklinks' },
    };

  const getOrganizationsList = async () => {
    setListingLoading('organizations');
    try {
      const response: any = await getListQuery(
        endpoints?.languages?.translation?.dynamicList,
        {
          menu: currentSidebarMenu,
          sub_menu: formik?.values?.subMenu?.value,
        }
      );
      if (response?.data?.success) {
        const currentSubMenu = formik?.values?.subMenu?.value;
        const defaultOrgItem = setDefaultOrganization[currentSubMenu];
        const orgList: any = defaultOrgItem
          ? [defaultOrgItem, ...response?.data?.data]
          : response?.data?.data;
        setOrganizationsList(orgList);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getSurveyPopupList = async (organizationId: number) => {
    setListingLoading('survey_popup');
    try {
      const response: any = await getListQuery(
        endpoints?.languages?.translation?.surveyList,
        {
          org_id: organizationId,
        }
      );
      if (response?.data?.success) {
        setSurveyPopupList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getUpcomingActivitiesList = async (organizationId: number) => {
    setListingLoading('upcoming_activities');
    try {
      const response: any = await getListQuery(
        endpoints?.languages?.translation?.upcomingActivitiesList,
        {
          org_id: organizationId,
        }
      );
      if (response?.data?.success) {
        setUpcomingActivitiesList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getSubmitFormsList = async (organizationId: number) => {
    setListingLoading('submit_forms');
    try {
      const response: any = await getListQuery(
        currentSidebarMenu === 'ActivityForms'
          ? endpoints?.activityTracker?.forms?.list
          : endpoints?.reimbursements?.forms?.list,
        {
          org_id: organizationId,
        }
      );
      if (response?.data?.success) {
        setSubmitFormsList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const endPointMapForSubmittedForms: Record<string, string> = {
    HealthForms:
      endpoints?.healthCheckupProgram?.formInstructions?.translationList,
    ActivityForms:
      endpoints?.activityTracker?.forms?.activityTrackerTranslationList,
    Reimbursements:
      endpoints?.reimbursements?.forms?.reimbursementTranslationList,
  };

  const getSubmittedFormsList = async (organizationId: number) => {
    setListingLoading('submitted_forms');
    try {
      const response: any = await getListQuery(
        endPointMapForSubmittedForms[currentSidebarMenu] ?? EMPTY_STRING,
        {
          org_id: organizationId,
        }
      );
      if (response?.data?.success) {
        setSubmittedFormsList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getSubmittedFormsUsersList = async (
    organizationId: number,
    formId: number
  ) => {
    setListingLoading('submitted_forms_users');
    try {
      const response: any = await getListQuery(
        endPointMapForSubmittedForms[currentSidebarMenu] ?? EMPTY_STRING,
        {
          org_id: organizationId,
          form_id: formId,
        }
      );
      if (response?.data?.success) {
        setSubmittedFormUserList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getActivitiesList = async (organizationId: number) => {
    setListingLoading('activities');
    try {
      const response: any = await getListQuery(
        endpoints?.languages?.translation?.activityList,
        {
          org_id: organizationId,
          flag: 1,
          enable_activity_tracker:
            currentSidebarMenu === 'ActivityForms' ? 1 : UNDEFINED,
          enable_reimbursement:
            currentSidebarMenu === 'Reimbursements' ? 1 : UNDEFINED,
        }
      );
      if (response?.data?.success) {
        setActivitiesList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getAssessmentsList = async () => {
    setListingLoading('question');
    try {
      const response: any = await getListQuery(
        endpoints?.languages?.translation?.dynamicList,
        {
          menu: currentSidebarMenu,
          sub_menu: formik?.values?.subMenu?.value,
          type: 'hra',
        }
      );
      if (response?.data?.success) {
        setAssessmentsList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getEHAOrganizationsList = async () => {
    setListingLoading('eha_organization');
    try {
      const response: any = await getListQuery(
        endpoints?.languages?.translation?.dynamicList,
        {
          menu: currentSidebarMenu,
          sub_menu: formik?.values?.subMenu?.value,
          type: 'eha',
        }
      );
      if (response?.data?.success) {
        setEHAOrganizationsList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getTrackerFoodData = async () => {
    setListingLoading('tracker_food');
    try {
      const response: any = await getListQuery(
        endpoints?.languages?.translation?.trackerFoodDataList
      );
      if (response?.data?.success) {
        setTrackerFoodDataList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getEventsList = async (organizationId: number) => {
    setListingLoading('events');
    try {
      const response: any = await getListQuery(
        endpoints?.events?.eventList?.list,
        {
          org_id: organizationId,
        }
      );
      if (response?.data?.success) {
        setEventsList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getEventCategoriesList = async (organizationId: number) => {
    setListingLoading('event_categories');
    try {
      const response: any = await getListQuery(
        endpoints?.events?.eventCategory?.list,
        {
          c_companies_id: organizationId,
        }
      );
      if (response?.data?.success) {
        setEventCategoriesList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getChallengesList = async (organizationId: number | string) => {
    setListingLoading('challenges');
    try {
      const response: any = await getListQuery(
        endpoints?.challenges?.challengeCategories?.list,
        {
          org_id: organizationId !== '0' ? organizationId : UNDEFINED,
        }
      );
      if (response?.data?.success) {
        setChallengesList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getChallengeActivitiesList = async () => {
    setListingLoading('challenge_activities');
    try {
      const response: any = await getListQuery(
        endpoints?.challenges?.activities?.list
      );
      if (response?.data?.success) {
        setChallengeActivitiesList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getCampaignsList = async (organizationId: number) => {
    setListingLoading('campaigns');
    try {
      const response: any = await getListQuery(
        endpoints?.languages?.translation?.campaignList,
        {
          org_id: organizationId,
        }
      );
      if (response?.data?.success) {
        setCampaignsList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getCampaignCategoriesList = async () => {
    setListingLoading('campaign_categories');
    try {
      const response: any = await getListQuery(
        endpoints?.activities?.category?.list,
        {
          status: 1,
          order: 'ASC',
          order_by: 'id',
        }
      );
      if (response?.data?.success) {
        setCampaignCategoriesList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getQuizzesList = async (organizationId: number) => {
    setListingLoading('quizzes');
    try {
      const response: any = await getListQuery(
        endpoints?.learning?.quiz?.list,
        {
          organization_id: organizationId,
          order: 'ASC',
          order_by: 'id',
        }
      );
      if (response?.data?.success) {
        setQuizzesList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getQuizCategoriesList = async () => {
    setListingLoading('quiz_categories');
    try {
      const response: any = await getListQuery(
        endpoints?.learning?.categories?.list,
        {
          order: 'ASC',
          order_by: 'id',
        }
      );
      if (response?.data?.success) {
        setQuizCategoriesList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getWebinarQuizzesList = async (organizationId: number) => {
    setListingLoading('webinarQuizzes');
    try {
      const response: any = await getListQuery(
        endpoints?.learning?.webinars?.list,
        {
          organization_id: organizationId,
          order: 'ASC',
          order_by: 'id',
        }
      );
      if (response?.data?.success) {
        setWebinarQuizzesList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getPlansList = async (organizationId: number) => {
    setListingLoading('plans');
    try {
      const response: any = await getListQuery(endpoints?.myPlan?.plans?.list, {
        org_id: organizationId,
        type: 1,
      });
      if (response?.data?.success) {
        setPlansList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getMediaList = async (organizationId: number) => {
    setListingLoading('media');
    try {
      const response: any = await getListQuery(
        endpoints?.languages?.translation?.mediaList,
        {
          org_id: organizationId,
        }
      );
      if (response?.data?.success) {
        setMediaList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getSubVideosList = async (
    organizationId: number,
    searchValue?: string
  ) => {
    if (!searchValue) return;
    setListingLoading('videos');
    try {
      const response: any = await getListQuery(
        endpoints?.languages?.translation?.subVideosList,
        {
          org_id: organizationId,
          search_str: searchValue,
          translation: 1,
        }
      );
      if (response?.data?.success) {
        setSubVideosList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getEmotionalWellbeingList = async (organizationId: number) => {
    setListingLoading('emotional_wellbeing');
    try {
      const response: any = await getListQuery(
        endpoints?.languages?.translation?.emotionalWellbeingList,
        {
          org_id: organizationId,
        }
      );
      if (response?.data?.success) {
        setEmotionalWellbeingList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getDepartmentList = async (organizationId: number) => {
    setListingLoading('departments');
    try {
      const response: any = await getListQuery(
        endpoints?.organizations?.departments?.list,
        {
          company_id: organizationId,
        }
      );
      if (response?.data?.success) {
        setDepartmentsList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getLocationList = async (organizationId: number) => {
    setListingLoading('locations');
    try {
      const response: any = await getListQuery(
        endpoints?.organizations?.locations?.list,
        {
          company_id: organizationId,
        }
      );
      if (response?.data?.success) {
        setLocationsList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const selectBoxConfigs = [
    {
      subMenus: ['SurveyPopup'],
      name: 'surveyPopup',
      placeHolder: '-Select Survey-',
      list: surveyPopupList,
      optionKey: 'title',
      loadingKey: 'survey_popup',
      requestKey: 'id',
      fetch: getSurveyPopupList,
    },
    {
      subMenus: ['UpcomingActivities'],
      name: 'upcomingActivities',
      placeHolder: '-Select Upcoming Activity-',
      list: upcomingActivitiesList,
      optionKey: 'title',
      loadingKey: 'upcoming_activities',
      requestKey: 'id',
      fetch: getUpcomingActivitiesList,
    },
    {
      subMenus: ['SubmitForm'],
      name: 'submitForm',
      placeHolder: '-Select Submit Form-',
      list: submitFormsList,
      optionKey: 'title',
      loadingKey: 'submit_forms',
      requestKey: 'id',
      fetch: getSubmitFormsList,
      condition: _includes(
        ['ActivityForms', 'Reimbursements'],
        currentSidebarMenu
      ),
    },
    {
      subMenus: ['SubmittedForms'],
      name: 'submittedForm',
      placeHolder: '-Select Submitted Form-',
      list: submittedFormsList,
      optionKey: 'form_name',
      loadingKey: 'submitted_forms',
      requestKey: 'id',
      fetch: getSubmittedFormsList,
      condition: _includes(
        ['HealthForms', 'ActivityForms', 'Reimbursements'],
        currentSidebarMenu
      ),
    },
    {
      subMenus: ['Activities'],
      name: 'activity',
      placeHolder: '-Select Activity-',
      list: activitiesList,
      optionKey: 'activity_name',
      loadingKey: 'activities',
      requestKey: 'id',
      fetch: getActivitiesList,
      condition: _includes(
        ['ActivityForms', 'Reimbursements'],
        currentSidebarMenu
      ),
    },
    {
      subMenus: ['Nutrition'],
      name: 'trackerFood',
      placeHolder: '-Select Food Tracker-',
      list: trackerFoodDataList,
      optionKey: 'Long_Desc',
      loadingKey: 'tracker_food',
      valueKey: 'NDB_No',
      requestKey: 'id',
      fetch: getTrackerFoodData,
      individualCall: true,
    },
    {
      subMenus: ['Events'],
      name: 'event',
      placeHolder: '-Select Event-',
      list: eventsList,
      optionKey: 'event_name',
      loadingKey: 'events',
      requestKey: 'id',
      fetch: getEventsList,
    },
    {
      subMenus: ['Category'],
      name: 'eventCategory',
      placeHolder: '-Select Event Category-',
      list: eventCategoriesList,
      optionKey: 'category_name',
      loadingKey: 'event_categories',
      requestKey: 'id',
      fetch: getEventCategoriesList,
      condition: currentSidebarMenu === 'Events',
    },
    {
      subMenus: ['MyChallenges'],
      name: 'challenge',
      placeHolder: '-Select Challenge-',
      list: challengesList,
      optionKey:
        formik?.values?.organization?.id === '0'
          ? 'challenge_name'
          : 'custom_cname',
      loadingKey: 'challenges',
      requestKey: 'id',
      fetch: getChallengesList,
    },
    {
      subMenus: ['Activity'],
      name: 'challengeActivity',
      placeHolder: '-Select Activity-',
      list: challengeActivitiesList,
      optionKey: 'activity_name',
      loadingKey: 'challenge_activities',
      requestKey: 'id',
      fetch: getChallengeActivitiesList,
      individualCall: true,
      condition: currentSidebarMenu === 'Challenge',
    },
    {
      subMenus: ['Campaigns'],
      name: 'campaign',
      placeHolder: '-Select Campaign-',
      list: campaignsList,
      optionKey: 'campaign_name',
      loadingKey: 'campaigns',
      requestKey: 'id',
      fetch: getCampaignsList,
    },
    {
      subMenus: ['Category'],
      name: 'campaignsCategory',
      placeHolder: '-Select Category-',
      list: campaignCategoriesList,
      optionKey: 'category_name',
      loadingKey: 'campaign_categories',
      requestKey: 'id',
      fetch: getCampaignCategoriesList,
      individualCall: true,
      condition: currentSidebarMenu === 'Campaign',
    },
    {
      subMenus: ['Quizzes'],
      name: 'quiz',
      placeHolder: '-Select Quiz-',
      list: quizzesList,
      optionKey: 'quiz_name',
      loadingKey: 'quizzes',
      requestKey: 'id',
      fetch: getQuizzesList,
    },
    {
      subMenus: ['Categories'],
      name: 'quizCategory',
      placeHolder: '-Select Category-',
      list: quizCategoriesList,
      optionKey: 'name',
      loadingKey: 'quiz_categories',
      requestKey: 'id',
      fetch: getQuizCategoriesList,
      individualCall: true,
      condition: currentSidebarMenu === 'Quizzes',
    },
    {
      subMenus: ['QuizWebinar'],
      name: 'webinarQuiz',
      placeHolder: '-Select Webinar Quiz-',
      list: webinarQuizzesList,
      optionKey: 'title',
      loadingKey: 'webinarQuizzes',
      requestKey: 'id',
      fetch: getWebinarQuizzesList,
    },
    {
      subMenus: ['MyPlan'],
      name: 'plan',
      placeHolder: '-Select Plan-',
      list: plansList,
      optionKey: 'name',
      loadingKey: 'plans',
      requestKey: 'assign_plan.id',
      fetch: getPlansList,
    },
    {
      subMenus: ['Media'],
      name: 'media',
      placeHolder: '-Select Media-',
      list: mediaList,
      optionKey: 'name',
      loadingKey: 'media',
      requestKey: 'id',
      fetch: getMediaList,
    },
    {
      subMenus: ['Fitnessvideos'],
      name: 'fitnessVideo',
      placeHolder: '-Select Fitness Video-',
      list: translationVideosList,
      optionKey: 'title',
      requestKey: 'id',
    },
    {
      subMenus: ['Emotionalwellbeing'],
      name: 'emotionalWellbeing',
      placeHolder: '-Select Emotional Wellbeing-',
      list: emotionalWellbeingList,
      optionKey: 'name',
      loadingKey: 'emotional_wellbeing',
      requestKey: 'id',
      fetch: getEmotionalWellbeingList,
    },
    {
      subMenus: ['Department'],
      name: 'department',
      placeHolder: '-Select Department-',
      list: departmentsList,
      optionKey: 'dept_name',
      loadingKey: 'departments',
      requestKey: 'id',
      fetch: getDepartmentList,
    },
    {
      subMenus: ['Location'],
      name: 'location',
      placeHolder: '-Select Location-',
      list: locationsList,
      optionKey: 'location_name',
      loadingKey: 'locations',
      requestKey: 'id',
      fetch: getLocationList,
    },
  ];

  const hideOrganizationDropdown = _includes(
    excludedSubMenus,
    formik?.values?.subMenu?.value
  );

  const hasExitConfig = _some(
    selectBoxConfigs,
    (config) =>
      _includes(config.subMenus, formik?.values?.subMenu?.value) &&
      (config.condition === UNDEFINED || config.condition)
  );

  return (
    <Fragment>
      {(!hideOrganizationDropdown ||
        _includes(['Events'], currentSidebarMenu)) && (
        <SelectBox
          list={organizationsList}
          formik={formik}
          name='organization'
          placeHolder={`-Select ${
            formik?.values?.subMenu?.value === 'Assessment'
              ? 'Assessment'
              : 'Organization'
          }-`}
          onDropdownOpen={getOrganizationsList}
          optionKey='company_name'
          onChange={(value: any) => {
            resetMultipleSelectBoxValues();
            if (
              !value ||
              hasExitConfig ||
              formik?.values?.subMenu?.value === 'Assessment'
            )
              return formik.setFieldValue('translate', EMPTY_ARRAY);
            refresh(
              formik?.values?.subMenu?.value,
              formik?.values?.text?.id,
              formik?.values?.language?.title,
              value?.id,
              UNDEFINED
            );
          }}
          loading={listingsLoading === 'organizations'}
        />
      )}
      {_map(selectBoxConfigs, (config, idx) => {
        if (
          _includes(config.subMenus, formik?.values?.subMenu?.value) &&
          (config.condition === UNDEFINED || config.condition)
        ) {
          return (
            <SelectBox
              key={idx}
              list={config?.list}
              formik={formik}
              name={config?.name}
              placeHolder={config?.placeHolder}
              valueKey={config?.valueKey}
              optionKey={config?.optionKey}
              onDropdownOpen={() => {
                if (config?.fetch) {
                  if (config?.individualCall) {
                    config?.fetch();
                  } else if (formik?.values?.organization) {
                    config?.fetch(formik.values.organization.id);
                  }
                }
              }}
              onChange={(value: any) => {
                if (formik?.values?.subMenu?.value === 'SubmittedForms') {
                  setSubmittedFormUserList(EMPTY_ARRAY);
                  return formik.setFieldValue('submittedFormUser', NULL);
                }
                if (!value || value?.id === 'Video')
                  return formik.setFieldValue('translate', EMPTY_ARRAY);
                refresh(
                  formik?.values?.subMenu?.value,
                  formik?.values?.text?.id,
                  formik?.values?.language?.title,
                  hideOrganizationDropdown &&
                    !_includes(['Events'], currentSidebarMenu)
                    ? config?.valueKey
                      ? `${Number(value?.[config.valueKey])}`
                      : value?.id
                    : formik?.values?.organization?.id,
                  hideOrganizationDropdown &&
                    !_includes(['Events'], currentSidebarMenu)
                    ? UNDEFINED
                    : _get(value, config?.requestKey, UNDEFINED)
                );
              }}
              loading={listingsLoading === config?.loadingKey}
            />
          );
        }
        return NULL;
      })}
      {_includes(['Assessment'], formik?.values?.subMenu?.value) &&
        formik?.values?.organization?.company_name && (
          <Fragment>
            {formik?.values?.organization?.company_name === 'HRA' ? (
              <SelectBox
                list={assessmentsList}
                formik={formik}
                name='question'
                placeHolder='-Select Question-'
                optionKey='company_name'
                onDropdownOpen={getAssessmentsList}
                onChange={(value: any) => {
                  if (!value)
                    return formik.setFieldValue('translate', EMPTY_ARRAY);
                  refresh(
                    formik?.values?.subMenu?.value,
                    formik?.values?.text?.id,
                    formik?.values?.language?.title,
                    formik?.values?.organization?.id,
                    value?.id
                  );
                }}
                loading={listingsLoading === 'question'}
              />
            ) : (
              <SelectBox
                list={ehaOrganizationsList}
                formik={formik}
                name='ehaOrganization'
                placeHolder='-Select Organization-'
                optionKey='company_name'
                onDropdownOpen={getEHAOrganizationsList}
                onChange={(value: any) => {
                  if (!value)
                    return formik.setFieldValue('translate', EMPTY_ARRAY);
                  refresh(
                    formik?.values?.subMenu?.value,
                    formik?.values?.text?.id,
                    formik?.values?.language?.title,
                    formik?.values?.organization?.id,
                    value?.id
                  );
                }}
                loading={listingsLoading === 'eha_organization'}
              />
            )}
          </Fragment>
        )}
      {_includes(['Fitnessvideos'], formik?.values?.subMenu?.value) &&
        formik?.values?.fitnessVideo?.id === 'Video' && (
          <SelectBox
            list={subVideosList}
            formik={formik}
            name='video'
            placeHolder='Search for a videos...'
            optionKey='name'
            inputOnChange={(value: string) =>
              getSubVideosList(formik?.values?.organization?.id, value)
            }
            onChange={(value: any) => {
              if (!value) return formik.setFieldValue('translate', EMPTY_ARRAY);
              refresh(
                formik?.values?.subMenu?.value,
                formik?.values?.text?.id,
                formik?.values?.language?.title,
                formik?.values?.organization?.id,
                formik?.values?.fitnessVideo?.id,
                value?.id ? String(value?.id) : UNDEFINED
              );
            }}
            loading={listingsLoading === 'videos'}
            reFetchSearchList
          />
        )}
      {_includes(['SubmittedForms'], formik?.values?.subMenu?.value) && (
        <SelectBox
          list={submittedFormUserList}
          formik={formik}
          name='submittedFormUser'
          placeHolder='-Select User-'
          optionKey='full_name'
          onDropdownOpen={() => {
            if (formik?.values?.submittedForm?.id) {
              getSubmittedFormsUsersList(
                formik?.values?.organization?.id,
                formik?.values?.submittedForm?.id
              );
            }
          }}
          onChange={(value: any) => {
            if (!value) return formik.setFieldValue('translate', EMPTY_ARRAY);
            refresh(
              formik?.values?.subMenu?.value,
              formik?.values?.text?.id,
              formik?.values?.language?.title,
              formik?.values?.organization?.id,
              formik?.values?.submittedForm?.id,
              value?.id
            );
          }}
          loading={listingsLoading === 'submitted_forms_users'}
        />
      )}
    </Fragment>
  );
};

export default CommonDropDowns;
