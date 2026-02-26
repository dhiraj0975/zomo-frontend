'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Box from '@mui/material/Box';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _forEach from 'lodash/forEach';
import _filter from 'lodash/filter';
import _find from 'lodash/find';
import _join from 'lodash/join';
import _findIndex from 'lodash/findIndex';
import _includes from 'lodash/includes';
import _uniqBy from 'lodash/uniqBy';
import _some from 'lodash/some';
import _get from 'lodash/get';
import _set from 'lodash/set';
import _noop from 'lodash/noop';

// Common Components
import Tabs from '@/components/Tabs';
import Content from './content';
import LoadingScreen from '@/components/Loader';
import Filters from './filters';
import ScoreBoard from './scoreBoard';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import Meta from '@/utils/meta';
import {
  PAGINATION_TYPE,
  EMPTY_ARRAY,
  UNDEFINED,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { quizPreview } from '@/utils/breadcrumbList';
import { questionTypeList } from '@common/mocks/quiz';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// API
import { useApiQueries } from '@/api';

const Preview = () => {
  const params = useParams<{
    quizId: string;
  }>();
  const quizId = params?.quizId ? parseInt(params?.quizId) : NULL;

  const { getOneQuery, getListQuery, addUpdateQuery } = useApiQueries();

  useBreadcrumb('Questions', quizPreview);
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');

  const [currentType, setCurrentType] = useState<any>(1);
  const [storeAllQuestions, setStoreAllQuestions] = useState<any>({});

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState<boolean | string>(false);
  const [activeTab, setActiveTab] = useState(0);
  const [sectionsList, setSectionList] = useState<any>(EMPTY_ARRAY);
  const [questionsList, setQuestionsList] = useState(EMPTY_ARRAY);
  const [quizDetails, setQuizDetails] = useState(false);
  const [answersList, setAnswersList] = useState<any>(EMPTY_ARRAY);
  const [skipQuestionsList, setSkipQuestionsList] = useState<any>(EMPTY_ARRAY);
  const [requiredQuestionIds, setRequiredQuestionIds] =
    useState<any>(EMPTY_ARRAY);
  const [quizScore, setQuizScore] = useState(NULL);
  const [paginate, setPaginate] = useState({
    page: 1,
    pages: 0,
    limit: 0,
    total: 0,
  });

  const getQuizDetails = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery('/quiz/quizzes/get-one', {
        id: quizId,
        selected_org: 1,
      });
      if (response?.data?.success) {
        setQuizDetails(response?.data?.data);
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const setPaginationType2 = (
    page: number,
    pages: number,
    limit: number,
    total: number
  ) => {
    setPaginate({
      page: page || 1,
      pages: pages || 0,
      limit: limit || 0,
      total: total || 0,
    });
  };

  const refreshQuestionsList = async (sectionId?: number, newPage?: number) => {
    if (_includes([0, 1], currentType)) {
      const questionList = _get(storeAllQuestions, newPage || 0);
      if (questionList) {
        setPaginationType2(
          newPage || 1,
          paginate?.pages,
          paginate?.limit,
          paginate?.total
        );
        return setQuestionsList(questionList);
      }
    }
    if (currentType === 2) {
      const questionList = _get(storeAllQuestions, sectionId || 0);
      if (questionList) return setQuestionsList(questionList);
    }
    setQuestionsList(EMPTY_ARRAY);
    try {
      const response: any = await getListQuery('/quiz/details/quiz-start', {
        quiz_id: quizId,
        page: newPage || 1,
        section_id: sectionId || UNDEFINED,
      });
      if (response?.data?.success) {
        const { page, pages, limit, total } = response?.data?.data;
        setCurrentType(response?.data?.data?.type);
        if (_includes([0, 1], response?.data?.data?.type))
          setPaginationType2(page, pages, limit, total);
        if (_includes([0, 1], response?.data?.data?.type)) {
          const setQuestions = _set(
            storeAllQuestions,
            newPage || 1,
            response?.data?.data?.list
          );
          setStoreAllQuestions(setQuestions);
        }
        if (response?.data?.data?.type === 2) {
          const setQuestions = _set(
            storeAllQuestions,
            sectionId ? sectionId : response?.data?.data?.section[0]?.id,
            response?.data?.data?.list
          );
          setStoreAllQuestions(setQuestions);
        }
        setSectionList(response?.data?.data?.section || EMPTY_ARRAY);
        setQuestionsList(response?.data?.data?.list || EMPTY_ARRAY);
        return;
      }
      serverErrorToast(response);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!quizId) {
      setLoading(true);
      return errorToast('Quiz id is required.');
    }
    getQuizDetails();
    refreshQuestionsList();
  }, []);

  const handleTabChange = (value: number) => {
    setActiveTab(value);
    refreshQuestionsList(sectionsList[value]?.id);
  };

  const checkValidation = (question: any) => {
    let questionAnswersList = _map(answersList, 'questionId');
    let findQuestionAnswer = _find(
      answersList,
      (list: any) => list?.questionId === question?.id
    );
    if (
      questionTypeList[1]?.id === findQuestionAnswer?.quizType &&
      _size(findQuestionAnswer?.multipleQuestion) !== _size(question?.mq)
    )
      return true;
    if (
      questionTypeList[3]?.id === findQuestionAnswer?.quizType &&
      _size(findQuestionAnswer?.optionId) === 0
    )
      return true;
    if (
      questionTypeList[6]?.id === findQuestionAnswer?.quizType &&
      _size(findQuestionAnswer?.fillInTheBlank) !== _size(question?.fib)
    )
      return true;
    if (
      questionTypeList[6]?.id === findQuestionAnswer?.quizType &&
      _find(
        findQuestionAnswer?.fillInTheBlank,
        (list) => list?.answer === EMPTY_STRING
      )
    )
      return true;
    if (
      questionTypeList[7]?.id === findQuestionAnswer?.quizType &&
      _some(findQuestionAnswer?.matchingDragDrop, (item) => item === NULL)
    )
      return true;
    if (!_includes(questionAnswersList, question.id)) return true;
  };

  const checkRequiredQuestionId = () => {
    let questionIds: any = [];
    let isScroll = true;
    _forEach(questionsList, (question: any) => {
      if (checkValidation(question)) {
        questionIds.push(question.id);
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
    });
    setRequiredQuestionIds(questionIds);
    return questionIds;
  };

  const setAnswerList = (quiz_type: string, list: any) => {
    switch (quiz_type) {
      case questionTypeList[1]?.id:
        let result: any = {};
        _forEach(list?.multipleQuestion, (item: any) => {
          result[item.optionId] = item.answer ? 1 : 0;
        });
        return {
          answer: result,
        };
      case questionTypeList[3]?.id:
        return {
          answer: _join(list?.optionId, ','),
        };
      case questionTypeList[2]?.id:
      case questionTypeList[4]?.id:
      case questionTypeList[5]?.id:
        return {
          answer: list?.optionId,
        };
      case questionTypeList[6]?.id:
        let answersFillInTheBlank = _map(
          list?.fillInTheBlank,
          (item: any) => item.answer
        );
        return {
          answer: _join(answersFillInTheBlank, ','),
        };
      case questionTypeList[7]?.id:
        let answersDragDrop = _map(
          list?.matchingDragDrop,
          (item: any) => item.key
        );
        return {
          answer: _join(answersDragDrop, ','),
        };
      default:
        return {
          answer: list?.answer ? 1 : 0,
        };
    }
  };

  const saveAnswers = async (skipList: any, buttonName: string) => {
    setButtonLoading(buttonName);
    try {
      const skipQuestions = skipList || skipQuestionsList;
      const questionIds = _map(skipQuestions, 'question_id');
      const setQuestionAnswersList = _map(
        _filter(
          answersList,
          (list: any) => !_includes(questionIds, list?.questionId)
        ),
        (list: any) => ({
          qtype: list?.quizType,
          question_id: list?.questionId,
          ...setAnswerList(list?.quizType, list),
        })
      );
      const response: any = await addUpdateQuery('/quiz/details/quiz-score', {
        quiz_id: quizId,
        answers: JSON.stringify([...setQuestionAnswersList, ...skipQuestions]),
      });
      if (response?.data?.success) {
        setQuizScore(response?.data?.data);
        return setButtonLoading(false);
      }
      setButtonLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  const handleChangeQuestion = async (
    pagination: string,
    buttonName?: string
  ) => {
    if (pagination === PAGINATION_TYPE.NEXT) {
      if (buttonName !== 'Skip' && _size(checkRequiredQuestionId()) > 0) return;
      if (buttonName === 'Skip') {
        const setSkipQuestionAnswersList = _map(questionsList, (list: any) => ({
          qtype: list?.quiz_type,
          question_id: list?.id,
          answer: EMPTY_STRING,
          skip: 1,
        }));
        const removeDuplication = _uniqBy(
          [...skipQuestionsList, ...setSkipQuestionAnswersList],
          'question_id'
        );
        setSkipQuestionsList(
          _uniqBy(
            [...skipQuestionsList, ...setSkipQuestionAnswersList],
            'question_id'
          )
        );
        if (
          _size(sectionsList) - 1 === activeTab ||
          paginate?.page === paginate?.pages
        ) {
          saveAnswers(removeDuplication, buttonName);
          return;
        }
      }
      if (buttonName === 'Finish') {
        saveAnswers(UNDEFINED, buttonName);
        return;
      }
      setRequiredQuestionIds(EMPTY_ARRAY);
      if (_size(sectionsList) > 0) {
        let currentTab = activeTab + 1;
        setActiveTab(currentTab);
        refreshQuestionsList(sectionsList[currentTab]?.id);
      } else {
        refreshQuestionsList(UNDEFINED, paginate.page + 1);
      }
    } else {
      if (_size(sectionsList) > 0) {
        let currentTab = activeTab - 1;
        setActiveTab(currentTab);
        refreshQuestionsList(sectionsList[currentTab]?.id);
      } else {
        refreshQuestionsList(UNDEFINED, paginate.page - 1);
      }
    }
  };

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title='Questions' description='' />
      {quizScore ? (
        <ScoreBoard quizScore={quizScore} />
      ) : (
        <Box>
          {_size(sectionsList) > 0 && (
            <Tabs
              list={_map(sectionsList, 'name')}
              activeTab={activeTab}
              handleTabChange={_noop}
              marginBottom={30}
            />
          )}
          <Filters
            quizDetails={quizDetails}
            questionsList={questionsList}
            paginate={paginate}
            activeTab={activeTab}
            sectionsListSize={_size(sectionsList)}
            handleChangeQuestion={handleChangeQuestion}
            buttonLoading={buttonLoading}
          />
          <Content
            questionsList={questionsList}
            answersList={answersList}
            setAnswersList={setAnswersList}
            requiredQuestionIds={requiredQuestionIds}
            removeRequiredQuestionId={(questionId: number) => {
              // Remove question id from skipQuestionsList
              setSkipQuestionsList((prevList: any) => {
                return _filter(
                  prevList,
                  (list) => list?.question_id !== questionId
                );
              });
              setRequiredQuestionIds((prevList: any) => {
                return _filter(prevList, (id) => id !== questionId);
              });
            }}
          />
        </Box>
      )}
    </Box>
  );
};

export default withRole(
  Preview,
  modulesAccess?.questions?.quizzes?.quizes?.preview
);
