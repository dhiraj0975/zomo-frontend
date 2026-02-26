'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useRouter, useSearchParams, useParams } from 'next/navigation';
import Box from '@mui/material/Box';
import moment from 'moment';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _forEach from 'lodash/forEach';
import _filter from 'lodash/filter';
import _flatMap from 'lodash/flatMap';
import _join from 'lodash/join';
import _find from 'lodash/find';
import _has from 'lodash/has';
import _get from 'lodash/get';
import _set from 'lodash/set';

// Common Components
import Content from './content';
import LoadingScreen from '@/components/Loader';
import Biometric from '../../biometric';
import Filters from './filters';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import Meta from '@/utils/meta';
import {
  PAGINATION_TYPE,
  DATE_FORMATE,
  EMPTY_ARRAY,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { userAssessment } from '@/utils/breadcrumbList';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { setDateFormat } from '@common/helpers/date';

// API
import { useApiQueries } from '@/api';

const UserAssessment = () => {
  const params = useParams<{ id: string[] }>();
  const organizationId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;
  const userId = params?.id?.[1] ? parseInt(params.id[1]) : NULL;

  const { getListQuery, addUpdateQuery } = useApiQueries();

  useBreadcrumb('Assessments', userAssessment);
  const router = useRouter();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');

  const questionId: any = searchParams.get('questionId');
  const currentQuestionId = questionId === NULL ? 1 : parseInt(questionId);

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [activeQuestion, setActiveQuestion] = useState(currentQuestionId);
  const [userDetails, setUserDetails] = useState<any>(NULL);
  const [reportDatesListLoading, setReportDatesListLoading] = useState(false);
  const [reportDatesList, setReportDatesList] = useState<any>(EMPTY_ARRAY);
  const [storeAllQuestions, setStoreAllQuestions] = useState<any>({});
  const [questionsList, setQuestionsList] = useState(EMPTY_ARRAY);
  const [requiredQuestionIds, setRequiredQuestionIds] =
    useState<any>(EMPTY_ARRAY);
  const [selectedDate, setSelectedDate] = useState<any>(NULL);

  const getDatesList = async () => {
    setReportDatesListLoading(true);
    try {
      const response: any = await getListQuery(
        '/health-assessment/assessments/list',
        {
          user_id: userId,
        }
      );
      if (response?.data?.success) {
        setReportDatesListLoading(false);
        return setReportDatesList(
          _map(response?.data?.data, (list: any, index: number) => {
            return {
              id: index + 1,
              title: setDateFormat(list.date),
            };
          })
        );
      }
      setReportDatesListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setReportDatesListLoading(false);
      return serverErrorToast(error);
    }
  };

  const getQuestionsList = async (questionId?: number, date?: any) => {
    const getQuestionId = questionId || currentQuestionId;
    const questionKey = getQuestionId.toString();
    const questionList = _get(storeAllQuestions, questionKey);
    const setDateFormat =
      moment(date || selectedDate?.title)?.format(DATE_FORMATE.YYYY_MM_DD) ||
      UNDEFINED;
    if (getQuestionId === 6 && !date && !_has(storeAllQuestions, questionKey))
      return;
    if (!date && questionList) {
      return setQuestionsList(questionList);
    }
    if (date) setStoreAllQuestions({});
    setQuestionsList(EMPTY_ARRAY);
    setRequiredQuestionIds(EMPTY_ARRAY);
    try {
      const response: any = await getListQuery(
        '/health-assessment/questions/list',
        {
          org_id: organizationId,
          questioncat_id: questionKey,
          user_id: userId,
          date: setDateFormat,
        }
      );
      if (response?.data?.success) {
        if (!userDetails) setUserDetails(response?.data?.data?.user);
        const setQuestions = _set(
          date ? {} : storeAllQuestions,
          questionKey,
          response?.data?.data?.list
        );
        setStoreAllQuestions(setQuestions);
        return setQuestionsList(response?.data?.data?.list);
      }
      serverErrorToast(response);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!organizationId || !userId) {
      setLoading(true);
      return errorToast('OrganizationId and User id is required.');
    }
    getQuestionsList();
    getDatesList();
  }, []);

  const checkParentQuestionStatus: any = (
    parentId: number,
    parentOptionId: number
  ) => {
    if (parentId && parentOptionId) {
      const findQuestion = _find(
        questionsList,
        (question: any) => question.id === parentId
      );
      if (findQuestion) {
        const findOption = _find(
          findQuestion?.option,
          (option: any) => option.id === parentOptionId
        );
        if (findOption) {
          if (!findOption.optionStatus) {
            return false;
          }
          return checkParentQuestionStatus(
            findQuestion.parent_id,
            findQuestion.parent_option_id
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
        let allFalseOptionStatus = question.option.every(
          (option: any) => option.optionStatus === false
        );
        if (allFalseOptionStatus) {
          questionIdsWithAllFalseOptionStatus.push(question.id);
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

  const submitQuestionAnswers = async () => {
    setButtonLoading(true);
    try {
      let answerIds = _flatMap(questionsList, (question: any) => {
        return question.option
          .filter(
            (opt: any) =>
              opt.optionStatus ||
              (opt.optionMenu &&
                opt.optionMenu.some((menu: any) => menu.optionStatus))
          )
          .flatMap((opt: any) => {
            let optionIds = [opt.id];
            if (opt.optionMenu) {
              let menuIds = opt.optionMenu
                .filter((menu: any) => menu.optionStatus)
                .map((menu: any) => menu.id);
              optionIds.push(...menuIds);
            }
            return optionIds;
          });
      });
      let requestBody = {
        user_id: userId,
        [`${currentQuestionId}`]: _join(answerIds, ','),
      };
      const response: any = await addUpdateQuery(
        '/health-assessment/assessments/update',
        requestBody,
        'put'
      );
      if (response?.data?.success) {
        setButtonLoading(false);
        let questionId = activeQuestion + 1;
        setActiveQuestion(questionId);
        getQuestionsList(questionId);
        router.push(
          `/hra/assessment/user-assessment/${organizationId}/${userId}?questionId=${questionId}`
        );
        return;
      }
      setButtonLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  const handleAssessmentChange = (
    pagination: string,
    newQuestionId: number
  ) => {
    if (newQuestionId) {
      setActiveQuestion(newQuestionId);
      getQuestionsList(newQuestionId);
      if (newQuestionId === 1)
        return router.push(
          `/hra/assessment/user-assessment/${organizationId}/${userId}`
        );
      router.push(
        `/hra/assessment/user-assessment/${organizationId}/${userId}?questionId=${newQuestionId}`
      );
      return;
    }
    if (pagination === PAGINATION_TYPE.NEXT) {
      if (_size(checkRequiredQuestionId()) > 0) return;
      submitQuestionAnswers();
    } else {
      let questionId = activeQuestion - 1;
      setActiveQuestion(questionId);
      getQuestionsList(questionId);
      if (questionId === 1)
        return router.push(
          `/hra/assessment/user-assessment/${organizationId}/${userId}`
        );
      router.push(
        `/hra/assessment/user-assessment/${organizationId}/${userId}?questionId=${questionId}`
      );
    }
  };

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title='User Assessment' description='' />
      <Filters
        userDetails={userDetails}
        activeQuestion={activeQuestion}
        handleAssessmentChange={handleAssessmentChange}
        buttonLoading={buttonLoading}
        reportDatesListLoading={reportDatesListLoading}
        reportDatesList={reportDatesList}
        setSelectedDate={setSelectedDate}
        refresh={(date: any) => getQuestionsList(questionId, date)}
      />
      {currentQuestionId !== 6 ? (
        <Content
          questionsList={questionsList}
          setQuestionsList={setQuestionsList}
          requiredQuestionIds={requiredQuestionIds}
          checkParentQuestionStatus={checkParentQuestionStatus}
          removeRequiredQuestionId={(questionId: number) =>
            setRequiredQuestionIds((prevList: any) => {
              return _filter(prevList, (id) => id !== questionId);
            })
          }
        />
      ) : (
        <Biometric userId={userId} type={1} selectedDate={selectedDate} />
      )}
    </Box>
  );
};

export default withRole(
  UserAssessment,
  modulesAccess?.hra?.assessment?.userAssessment
);
