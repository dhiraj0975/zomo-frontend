'use client';

// React & Next
import { Fragment, useRef, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

// Third-party libraries
import _map from 'lodash/map';
import _find from 'lodash/find';
import _join from 'lodash/join';
import _size from 'lodash/size';
import _forEach from 'lodash/forEach';
import _flatMap from 'lodash/flatMap';
import _filter from 'lodash/filter';
import _isEmpty from 'lodash/isEmpty';
import _some from 'lodash/some';
import _includes from 'lodash/includes';
import _has from 'lodash/has';
import _get from 'lodash/get';
import _set from 'lodash/set';
import _every from 'lodash/every';
import _toNumber from 'lodash/toNumber';

// Contexts & Hooks
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useTranslation } from '@/contexts/LangContext';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';

// Redux
import { dispatch, RootState, useSelector } from '@/redux/store';
import {
  fetchHraList,
  getAssesmentSettings,
  getEhaTabsList,
} from '@/redux/slices/healthDataSlice';

// Components
import UserContainer from '@/components/Container/userContainer';
import ModuleNameTitle from '@/components/ModuleNameTitle';

// Constants & Images
import {
  EMPTY_ARRAY,
  NULL,
  PAGINATION_TYPE,
  SCREEN_SOLUTION,
  UNDEFINED,
} from '@common/constants/defaults';
import AssessmentCommon from './Tabs/AssessmentCommon';
import useMediaQuery from '@mui/material/useMediaQuery';
import Stack from '@mui/material/Stack';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';

const AssessmentModule = () => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['MyHealth'],
    sub_menu: {
      MyHealth: ['Assessment'],
    },
  });
  const { user, companySettings } = useAuth();
  const { t } = useTranslation();
  const router = useRouter();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');
  const successToast = useErrorToast('success');
  const questionId: any = searchParams.get('questionId');
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const isTablet = useMediaQuery(SCREEN_SOLUTION.TABLET);
  const currentQuestionId = questionId === NULL ? 1 : parseInt(questionId);
  const { matchedTitlesMap } = NavbarMenuFilter();
  const [loading, setLoading] = useState(false);
  const [hraListLoadings, sethraListLoading] = useState(false);
  const [questionLoading, setQuestionLoading] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [modalopen, setmodalopen] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [storeAllQuestions, setStoreAllQuestions] = useState<any>({});
  const [storedEhaQuestions, setStoredEhaQuestions] = useState<any>({});
  const [selectedTab, setSelectedTab] = useState<number>(currentQuestionId);
  const [questionsList, setQuestionsList] = useState<any[]>(EMPTY_ARRAY);
  const [selectedTabQuestions, setSelectedTabQuestions] =
    useState<any[]>(EMPTY_ARRAY);
  const [apiData, setapiData] = useState<any[]>(EMPTY_ARRAY);
  const [requiredQuestionIds, setRequiredQuestionIds] =
    useState<any>(EMPTY_ARRAY);
  const [requiredEhaQuestionIds, setRequiredEhaQuestionIds] =
    useState<any>(EMPTY_ARRAY);
  const [selectedTabId, setSelectedTabId] = useState<any>(null);
  const [showTabsOnMobile, setShowTabsOnMobile] = useState<boolean>(true);
  const previousCQID = useRef(null); // Store previous value

  const {
    hraListData,
    hraListLoading,
    hraListError,
    assSettingListLoading,
    assSettingListError,
    assSettingListData,
    ehatabListLoading,
    ehatabListError,
    ehatabListData,
  } = useSelector((state: RootState) => state.healthData);

  const fetchTabData = async (tabId?: any) => {
    const questionKey = tabId || CQID;
    const questionList = _get(storedEhaQuestions, questionKey);
    if (questionList) {
      return setSelectedTabQuestions(questionList);
    }
    setLoading(true);
    if (questionKey === UNDEFINED) {
      return;
    }
    try {
      const response = await getListQuery(
        '/health-assessment/tabs/assessment-steps',
        {
          org_id: user?.org_id,
          gender: user?.gender,
          id: questionKey,
        }
      );
      if (response?.data?.success === 1) {
        setapiData(response?.data?.data);
        const requiredQuestions = _filter(
          response?.data?.data.list,
          (question: any) => question?.required === 1
        );

        setRequiredEhaQuestionIds(requiredQuestions);
        const selectedTabData = _find(
          response?.data?.data,
          (tab: { id: any }) => tab?.id === questionKey
        );
        if (selectedTabData && selectedTabData?.aq) {
          const formattedQuestions = _map(
            selectedTabData.aq,
            (question: any) => ({
              ...question,
              submenu: _map(question?.submenu, (option: any) => ({
                ...option,
                id: option?.option_id,
                label: option?.option_title,
              })),
            })
          );
          const setQuestions = _set(
            storedEhaQuestions,
            questionKey,
            formattedQuestions
          );
          setStoredEhaQuestions(setQuestions);
          setSelectedTabQuestions(formattedQuestions);
        }
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
      serverErrorToast(error);
    }
  };

  const getQuestionsList = async (questionId?: number) => {
    if (questionId !== 7 || 6) {
      const getQuestionId = questionId || currentQuestionId;
      const questionKey = getQuestionId.toString();
      const questionList = _get(storeAllQuestions, questionKey);
      if (questionList) {
        return setQuestionsList(questionList);
      }
      setQuestionLoading(true);
      setQuestionsList(EMPTY_ARRAY);
      setRequiredQuestionIds(EMPTY_ARRAY);
      try {
        const checkGender = user?.gender === 'male' ? '0,1' : '0,2';
        const response: any = await getListQuery(
          '/health-assessment/questions/list',
          {
            org_id: user?.org_id,
            show: checkGender,
            questioncat_id: questionKey,
            user_id: user?.id,
          }
        );

        if (response?.data?.success === 1) {
          const setQuestions = _set(
            storeAllQuestions,
            questionKey,
            response?.data?.data?.list
          );
          setStoreAllQuestions(setQuestions);
          setQuestionsList(response?.data?.data?.list);
          setQuestionLoading(false);
        }
      } catch (error) {
        setQuestionLoading(false);
        return serverErrorToast(error);
      }
    }
  };

  useEffect(() => {
    if (_isEmpty(assSettingListData) && user?.org_id) {
      dispatch(getAssesmentSettings(getListQuery, user?.org_id));
    }
  }, []);

  useEffect(() => {
    if (!_isEmpty(assSettingListData)) {
      const { status } = assSettingListData;

      if (status === 0 && _isEmpty(hraListData)) {
        dispatch(fetchHraList(getListQuery, user.id));
      }

      if (status === 1 && _isEmpty(ehatabListData)) {
        dispatch(getEhaTabsList(getListQuery, user.org_id));
      }

      if (status === 1 && _isEmpty(apiData)) {
        fetchTabData();
      }

      if (status === 0 && _isEmpty(questionsList)) {
        getQuestionsList();
      }
      return;
    } else if (_isEmpty(assSettingListData)) {
      if (_isEmpty(hraListData)) {
        sethraListLoading(true);
        dispatch(fetchHraList(getListQuery, user.id));
      }
      if (_isEmpty(questionsList)) {
        getQuestionsList();
      }
      sethraListLoading(false);
      return;
    }
  }, [assSettingListData]);

  const CQID =
    questionId === NULL
      ? ehatabListData && ehatabListData[0]?.id
      : parseInt(questionId);

  useEffect(() => {
    if (previousCQID.current !== null && previousCQID.current !== CQID) {
      fetchTabData();
    }
    previousCQID.current = CQID;
  }, [CQID]);

  useEffect(() => {
    if (!_isEmpty(assSettingListData)) {
      const { status } = assSettingListData;
      if (status === 1 && !_isEmpty(ehatabListData)) {
        router.push(`/my-health/assessment?questionId=${CQID}`);
      }
    }
  }, [CQID]);

  useEffect(() => {
    if (_isEmpty(hraListData) && hraListError) serverErrorToast(hraListError);
    if (_isEmpty(assSettingListData) && assSettingListError)
      serverErrorToast(assSettingListError);
    if (_isEmpty(ehatabListData) && ehatabListError)
      serverErrorToast(ehatabListError);
  }, [
    hraListData,
    hraListError,
    assSettingListData,
    assSettingListError,
    ehatabListData,
    ehatabListError,
  ]);

  const handleSubmit = async () => {
    setButtonLoading(true);
    try {
      let answerIds = _flatMap(questionsList, (question: any) => {
        return question?.option
          ?.filter(
            (opt: any) =>
              opt?.optionStatus ||
              (opt?.optionMenu &&
                opt?.optionMenu?.some((menu: any) => menu?.optionStatus))
          )
          ?.flatMap((opt: any) => {
            let optionIds = [opt?.id];
            if (opt?.optionMenu) {
              let menuIds = opt?.optionMenu
                ?.filter((menu: any) => menu?.optionStatus)
                ?.map((menu: any) => menu?.id);
              optionIds.push(...menuIds);
            }
            return optionIds;
          });
      });

      if (_isEmpty(answerIds)) {
        setButtonLoading(false);
        let questionId = selectedTab + 1;
        setSelectedTab(questionId);
        dispatch(fetchHraList(getListQuery, user.id));
        getQuestionsList(questionId);

        const totalTabs = _size(hraListData);

        const hasTabId6 = _some(
          hraListData,
          (tab: { id: number }) => tab?.id === 6
        );
        if (!hasTabId6) {
          if (selectedTab === totalTabs - 1) {
            setmodalopen(true);
          }
          router.push(`/my-health/assessment?questionId=${questionId}`);
        }

        return;
      }

      let requestBody = {
        user_id: user?.id,
        org_id: user?.org_id,

        [`${currentQuestionId}`]: _join(answerIds, ','),
      };

      const response: any = await addUpdateQuery(
        '/health-assessment/assessments/update',
        requestBody,
        'put'
      );
      if (response?.data?.success === 1) {
        setButtonLoading(false);
        let questionId = selectedTab + 1;
        setSelectedTab(questionId);
        dispatch(fetchHraList(getListQuery, user?.id));
        getQuestionsList(questionId);

        const totalTabs = _size(hraListData);

        const hasTabId6 = _some(
          hraListData,
          (tab: { id: number }) => tab?.id === 6
        );
        if (!hasTabId6) {
          if (selectedTab === totalTabs - 1) {
            setmodalopen(true);
          }
        } else {
          router.push(`/my-health/assessment?questionId=${questionId}`);
        }
        return;
      }
      setButtonLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };
  const BIOMETRICS_TAB_INDEX = 6; // Define index for Biometrics tab
  const handleAssessmentChange = (pagination: string, newQuestionId?: any) => {
    if (newQuestionId?.id) {
      setSelectedTab(newQuestionId?.id);
      getQuestionsList(newQuestionId?.id);
      if (newQuestionId?.id === 1) return router.push(`/my-health/assessment`);
      router.push(`/my-health/assessment?questionId=${newQuestionId?.id}`);
      return;
    }

    if (pagination === PAGINATION_TYPE.NEXT) {
      if (selectedTab === BIOMETRICS_TAB_INDEX) return;
      if (_size(checkRequiredQuestionId()) > 0) return;
      handleSubmit(); // For other tabs
    } else {
      let questionId = selectedTab - 1;
      setSelectedTab(questionId);
      getQuestionsList(questionId);
      if (questionId === 1) return router.push(`/my-health/assessment`);
      router.push(`/my-health/assessment?questionId=${questionId}`);
    }
  };

  const checkParentQuestionStatus: any = (
    parentId: number,
    parentOptionId: number
  ) => {
    if (parentId && parentOptionId) {
      const findQuestion = _find(
        questionsList,
        (question: any) => question?.id === parentId
      );
      if (findQuestion) {
        const findOption = _find(
          findQuestion?.option,
          (option: any) => option?.id === parentOptionId
        );
        if (findOption) {
          if (!findOption.optionStatus) {
            return false;
          }
          return checkParentQuestionStatus(
            findQuestion?.parent_id,
            findQuestion?.parent_option_id
          );
        }
      }
    }
    return true;
  };

  const checkRequiredQuestionId = () => {
    let questionIdsWithAllFalseOptionStatus: any = [];
    let isScroll = true;
    _forEach(questionsList, (question: any) => {
      if (
        question?.required === 1 &&
        (!question?.parent_option_id ||
          checkParentQuestionStatus(
            question?.parent_id,
            question?.parent_option_id
          ))
      ) {
        let allFalseOptionStatus = _every(
          question?.option,
          (option: any) => option?.optionStatus === false
        );
        if (allFalseOptionStatus) {
          questionIdsWithAllFalseOptionStatus.push(question?.id);
          if (isScroll) {
            const moveOnSection: any = document.getElementById(
              `question-${question.id}`
            );
            if (moveOnSection)
              moveOnSection.scrollIntoView({
                behavior: 'smooth',
                block: 'center',
              });
            isScroll = false;
          }
        }
      }
    });
    setRequiredQuestionIds(questionIdsWithAllFalseOptionStatus);
    return questionIdsWithAllFalseOptionStatus;
  };

  const currentTabQuestion = _find(
    ehatabListData,
    (item) => _toNumber(item?.id) === _toNumber(questionId)
  );

  const handleEHAAssessmentChange = (newQuestionId: any) => {
    if (newQuestionId?.id) {
      setSelectedTab(newQuestionId?.id);
      router.push(`/my-health/assessment?questionId=${newQuestionId?.id}`);
      return;
    }
  };

  // Handler for tab selection on mobile
  const handleMobileTabChange = () => {
    if (isMobile || isTablet) {
      setShowTabsOnMobile(false);
    }
  };

  // Handler for back button
  const handleBackToTabs = () => {
    setShowTabsOnMobile(true);
  };

  return (
    <>
      <UserContainer pageTitle='Assessment' plugin='Hra'>
        <Stack
          spacing={1}
          direction='row'
          alignItems='center'
          justifyContent={'flex-start'}
          mt={2}
          mb={2.5}
        >
          {(isMobile || isTablet ? !showTabsOnMobile : false) && (
            <IconButtonStyled onClick={handleBackToTabs}>
              <BackSvg fillColor='var(--icon-opacity)' />
            </IconButtonStyled>
          )}
          <ModuleNameTitle
            title={t(
              `Assessment_${user?.org_id}`,
              matchedTitlesMap['Assessment'] || 'Assessment'
            )}
          />
        </Stack>

        <AssessmentCommon
          selectedTab={selectedTab}
          handleAssessmentChange={handleAssessmentChange}
          questionsList={questionsList}
          setQuestionsList={setQuestionsList}
          requiredQuestionIds={requiredQuestionIds}
          checkParentQuestionStatus={checkParentQuestionStatus}
          setRequiredQuestionIds={setRequiredQuestionIds}
          buttonLoading={buttonLoading}
          loading={loading}
          currentTabQuestion={currentTabQuestion}
          selectedTabQuestions={selectedTabQuestions}
          setSelectedTabQuestions={setSelectedTabQuestions}
          requiredEhaQuestionIds={requiredEhaQuestionIds}
          setRequiredEhaQuestionIds={setRequiredEhaQuestionIds}
          handleEHAAssessmentChange={handleEHAAssessmentChange}
          questionLoading={questionLoading}
          modalopen={modalopen}
          setmodalopen={setmodalopen}
          showTabsOnMobile={showTabsOnMobile}
          handleMobileTabChange={handleMobileTabChange}
          handleBackToTabs={handleBackToTabs}
          setShowTabsOnMobile={setShowTabsOnMobile}
        />
      </UserContainer>
    </>
  );
};

export default AssessmentModule;
