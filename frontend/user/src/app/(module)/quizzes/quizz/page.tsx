'use client';
import { Fragment } from 'react';
import { MutableRefObject, useEffect, useRef, useState } from 'react';
import Filters from './quizz_start/FilterButton';
import Content from './quizz_start/QuestionContant';
import InfoRoundedIcon from '@mui/icons-material/InfoRounded';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _filter from 'lodash/filter';
import _find from 'lodash/find';
import _forEach from 'lodash/forEach';
import _get from 'lodash/get';
import _uniqBy from 'lodash/uniqBy';
import _includes from 'lodash/includes';
import _join from 'lodash/join';
import _findIndex from 'lodash/findIndex';
import _some from 'lodash/some';
import _set from 'lodash/set';
import _isArray from 'lodash/isArray';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import Tabs from '@/components/Tabs';
import {
  PAGINATION_TYPE,
  EMPTY_ARRAY,
  UNDEFINED,
  NULL,
  EMPTY_STRING,
  BUTTON_VARIANT_TYPE,
  STATUS,
  EMPTY_OBJECT,
} from '@common/constants/defaults';
import CardStyled from '@/components/Card';
import useAuth from '@/contexts/useAuth';

// utils
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { questionTypeList } from '@common/mocks/defaults';

// Redux
import { useDispatch } from '@/redux/store';
import { setQuizzesListRefetch } from '@/redux/slices/quizzesSlice';

// API
import { useApiQueries } from '@/api';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import ZomoLoadingScreen from '@/components/Zomo_Loading';
import { QuestionLoader, ButtonLoader, NameLoader } from '../QuizLoader';
import Result from './result/page';
import Button from '@/components/Button';
import ModalStyled from '@/components/Modal';
import styled from '@emotion/styled';
import Typography from '@mui/material/Typography';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import IconButton from '@mui/material/IconButton';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useTranslation } from '@/contexts/LangContext';

const InfoBoxWrapper = styled(Box)`
  width: fit-content;
  padding: 0.625rem 1rem;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--theme-opacity-20);
  gap: 10px;

  .icon-button {
    padding: 0;
  }

  .info-icon {
    color: var(--theme-color);
  }

  .info-text {
    font-size: 1rem;
    font-weight: 400;
    color: var(--theme-color);
  }
`;

const Quizz = () => {
  const { addUpdateQuery, getListQuery, getOneQuery } = useApiQueries();
  useLangTranslation({
    menu: ['Quizzes'],
    sub_menu: {
      Quizzes: ['Quizzes', 'Categories'],
    },
  });

  const dispatch = useDispatch();
  const router = useRouter();
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');
  const successToast = useErrorToast('success');
  const { user } = useAuth();
  const quizId = searchParams.get('qid');
  const { matchedTitlesMap } = NavbarMenuFilter();

  const publishResult = searchParams.get('pr');
  const [loading, setLoading] = useState(false);
  const [open, setModalOpen] = useState(false);
  const [displayResult, setDisplayResult] = useState(false);
  const [queLoading, setQueLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [currentType, setCurrentType] = useState<any>(1);
  const [flagStatus, setFlagStatus] = useState<any>(0);
  const [storeAllQuestions, setStoreAllQuestions] = useState<any>({});
  const [sectionsList, setSectionList] = useState<any>(EMPTY_ARRAY);
  const [questionsList, setQuestionsList] = useState(EMPTY_ARRAY);
  const [answersList, setAnswersList] = useState<any>(EMPTY_ARRAY);
  const [resultLoading, setResultLoading] = useState(false);
  const [dataQuestions, setDataQuestions] = useState<any>(EMPTY_ARRAY);
  const [correctResultData, setCorrectresultData] = useState<any>(EMPTY_ARRAY);
  const [incorrectAnswers, setIncorrectAnswers] = useState<any>(EMPTY_ARRAY);
  const [quizDetails, setQuizDetails] = useState<any>(null);
  const [requiredQuestionIds, setRequiredQuestionIds] =
    useState<any>(EMPTY_ARRAY);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [skipQuestionsList, setSkipQuestionsList] = useState<any>(EMPTY_ARRAY);

  const [paginate, setPaginate] = useState({
    page: 1,
    pages: 0,
    limit: 0,
    total: 0,
  });

  type Status = (typeof STATUS)[keyof typeof STATUS];

  const timing = searchParams.get('time');
  const initialSeconds = timing === null ? null : parseInt(timing);
  const [secondsRemaining, setSecondsRemaining] = useState<number | null>(
    initialSeconds === null ? null : initialSeconds
  );
  const [status, setStatus] = useState<Status>(STATUS.STOPPED);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (initialSeconds !== null && !_isEmpty(questionsList)) {
      setStatus(STATUS.STARTED);
    }
  }, [questionsList]);

  useEffect(() => {
    setSecondsRemaining(initialSeconds === null ? null : initialSeconds);
  }, [initialSeconds, displayResult]);

  useEffect(() => {
    if (status === STATUS.STARTED && initialSeconds !== null) {
      intervalRef.current = setInterval(() => {
        setSecondsRemaining((prevSecondsRemaining) => {
          if (prevSecondsRemaining !== null && prevSecondsRemaining > 0) {
            return prevSecondsRemaining - 1;
          } else {
            if (intervalRef.current !== null) {
              clearInterval(intervalRef.current);
            }
            setStatus(STATUS.STOPPED);
            setModalOpen(true);

            return 0;
          }
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
      }
    };
  }, [status, displayResult]);

  const secondsToDisplay =
    secondsRemaining !== null ? secondsRemaining % 60 : 0;
  const minutesRemaining =
    secondsRemaining !== null ? (secondsRemaining - secondsToDisplay) / 60 : 0;
  const minutesToDisplay =
    minutesRemaining !== null ? minutesRemaining % 60 : 0;
  const hoursToDisplay =
    minutesRemaining !== null ? (minutesRemaining - minutesToDisplay) / 60 : 0;

  const twoDigits = (num: number) => String(num).padStart(2, '0');

  const getQuizDetails = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery('/quiz/quizzes/get-one', {
        id: quizId,
        user_id: user?.id,
        org_id: user?.org_id,
      });
      if (response?.data?.success === 1) {
        setQuizDetails(response?.data?.data);
        return setLoading(false);
      } else {
        setLoading(false);
        return errorToast(response?.data?.message);
      }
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
      page: page ?? 1,
      pages: pages ?? 0,
      limit: limit ?? 10,
      total: total ?? 0,
    });
  };

  const refreshQuestionsList = async (sectionId?: number, newPage?: number) => {
    if (_includes([0, 1], currentType)) {
      const questionList = _get(storeAllQuestions, newPage || 0);
      if (questionList) {
        setPaginationType2(
          newPage ?? 1,
          paginate?.pages ?? 0,
          paginate?.limit ?? 10,
          paginate?.total ?? 0
        );
        return setQuestionsList(questionList);
      }
    }

    if (currentType === 2) {
      const questionList = _get(storeAllQuestions, sectionId || 0);
      if (questionList) return setQuestionsList(questionList);
    }

    setQuestionsList(EMPTY_ARRAY);
    setQueLoading(true);

    try {
      const response: any = await getListQuery('/quiz/details/quiz-start', {
        quiz_id: quizId,
        page: newPage ?? 1,
        section_id: sectionId ?? UNDEFINED,
      });

      if (response?.data?.success === 1) {
        if (response.data?.flag === 1) {
          router.push('/quizzes');
          setFlagStatus(response.data?.flag || 0);
          errorToast(response?.data?.message);
          return;
        } else {
          if (initialSeconds !== null) {
            setStatus(STATUS.STARTED);
          }

          const paginationData = response?.data?.data || {};
          const { page, pages, limit, total } = paginationData;

          setCurrentType(paginationData?.type);
          if (_includes([0, 1], paginationData?.type)) {
            setPaginationType2(page, pages, limit, total);
          }

          if (_includes([0, 1], paginationData?.type)) {
            setStoreAllQuestions(
              _set(storeAllQuestions, newPage ?? 1, paginationData?.list)
            );
          }

          if (paginationData?.type === 2) {
            setStoreAllQuestions(
              _set(
                storeAllQuestions,
                sectionId ?? paginationData?.section?.[0]?.id,
                paginationData?.list
              )
            );
          }

          setSectionList(paginationData?.section || EMPTY_ARRAY);
          setQuestionsList(paginationData?.list || EMPTY_ARRAY);
          setQueLoading(false);

          return setPaginate({
            page: page ?? 1,
            pages: pages ?? 0,
            limit: limit ?? 10,
            total: total ?? 0,
          });
        }
      } else {
        setQueLoading(false);
        errorToast(response?.data?.message);
      }
    } catch (error) {
      setQueLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!quizId) {
      setLoading(true);
    }

    const isCompleted = searchParams.get('completed');
    if (isCompleted === '1') {
      fetchResult();
      setDisplayResult(true);
    } else {
      getQuizDetails();
      refreshQuestionsList();
    }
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
    if (!questionAnswersList.includes(question.id)) return true;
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
      case questionTypeList[1].id:
        let result: any = {};
        _forEach(list?.multipleQuestion, (item: any) => {
          result[item.optionId] = item.answer ? 1 : 0;
        });
        return {
          answer: result,
        };
      case questionTypeList[3].id:
        return {
          answer: _join(list?.optionId, ','),
        };
      case questionTypeList[2].id:
      case questionTypeList[4].id:
      case questionTypeList[5].id:
        return {
          answer: list?.optionId,
        };
      case questionTypeList[6].id:
        let answersFillInTheBlank = _map(
          list?.fillInTheBlank,
          (item: any) => item?.answer
        );
        return {
          answer: _join(answersFillInTheBlank, ','),
        };
      case questionTypeList[7].id:
        let answersDragDrop = _map(
          list?.matchingDragDrop,
          (item: any) => item?.key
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

  const saveAnswers = async (skipList?: any, isTimeout?: boolean) => {
    setButtonLoading(true);
    try {
      const skipQuestions = skipList || skipQuestionsList;
      const questionIds = _map(skipQuestions, 'question_id');
      const setQuestionAnswersList = _map(
        _filter(
          _filter(answersList, (list: any) => {
            const isNotSkipped = !_includes(questionIds, list?.questionId);
            // Check for invalid MatchingDragDrop data
            const isValidMatchingDragDrop =
              list?.quizType !== 'MatchingDragDrop' ||
              (_isArray(list?.matchingDragDrop) &&
                _some(list?.matchingDragDrop, (item: any) => item !== null));

            return isNotSkipped && isValidMatchingDragDrop;
          })
        ),
        (list: any) => ({
          qtype: list?.quizType,
          question_id: list?.questionId,
          ...setAnswerList(list?.quizType, list),
          user_id: user?.id,
          org_id: user?.org_id,
          quiz_id: quizId,
        })
      );
      const payload = [...setQuestionAnswersList, ...skipQuestions];

      if (isTimeout) {
        payload.push({ timeout: 1, user_id: user?.id, quiz_id: quizId });
      }

      const response: any = await addUpdateQuery(
        '/quiz/quiz-user-details/create',
        payload
      );
      if (response?.data?.success === 1) {
        dispatch(setQuizzesListRefetch(true));
        successToast(response?.data?.message);
        setButtonLoading(false);
        fetchResult();
        setStatus(STATUS.STOPPED);
        setDisplayResult(true);
        setAnswersList(EMPTY_ARRAY);
        setSkipQuestionsList(EMPTY_ARRAY);
        setRequiredQuestionIds(EMPTY_ARRAY);

        const currentUrl = new URL(window.location.href);
        currentUrl.searchParams.set('completed', '1');
        router.replace(currentUrl.pathname + currentUrl.search);
      } else {
        errorToast(response?.data?.message);
        setButtonLoading(false);
      }
    } catch (error) {
      setButtonLoading(false);
      serverErrorToast(error);
    }
  };
  const fetchResult = async () => {
    setResultLoading(true);
    try {
      const response = await getOneQuery('/quiz/details/quiz-score', {
        user_id: user?.id,
        org_id: user?.org_id,
        quiz_id: quizId,
        membership_code: user?.membership_code,
      });

      if (response.data?.success === 1) {
        setDataQuestions(response.data.data);
        setCorrectresultData(response.data.data?.correct);
        setIncorrectAnswers(response.data.data?.in_correct);
        setStoreAllQuestions(EMPTY_OBJECT);
        setResultLoading(false);
      } else {
        serverErrorToast(response?.data?.message);
        setStoreAllQuestions(EMPTY_OBJECT);
        setResultLoading(false);
      }
    } catch (error) {
      setResultLoading(false);
      serverErrorToast(error);
    }
  };

  const handleChangeQuestion = async (
    pagination: string,
    buttonName?: string
  ) => {
    if (pagination === PAGINATION_TYPE.NEXT) {
      if (buttonName !== 'Skip' && _size(checkRequiredQuestionId()) !== 0)
        return;
      if (buttonName === 'Skip') {
        const setSkipQuestionAnswersList = _map(questionsList, (list: any) => ({
          qtype: list?.quiz_type,
          question_id: list?.id,
          user_id: user?.id,
          quiz_id: quizId,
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
          saveAnswers(removeDuplication);
          return;
        }
      }
      if (buttonName === 'Finish') {
        saveAnswers();
        return;
      }
      setRequiredQuestionIds(EMPTY_ARRAY);
      if (_size(sectionsList) !== 0) {
        let currentTab = activeTab + 1;
        setActiveTab(currentTab);
        refreshQuestionsList(sectionsList[currentTab]?.id);
      } else {
        refreshQuestionsList(UNDEFINED, paginate.page + 1);
      }
    } else {
      if (_size(sectionsList) !== 0) {
        let currentTab = activeTab - 1;
        setActiveTab(currentTab);
        refreshQuestionsList(sectionsList[currentTab]?.id);
      } else {
        refreshQuestionsList(UNDEFINED, paginate.page - 1);
      }
    }
  };

  const InfoBox = ({ text, mb }: { text: string; mb: any }) => (
    <InfoBoxWrapper mb={mb}>
      <IconButton className='icon-button'>
        <InfoRoundedIcon className='info-icon' />
      </IconButton>
      <Typography className='info-text'>{text}</Typography>
    </InfoBoxWrapper>
  );

  const TimeBox = ({
    hours,
    minutes,
    seconds,
  }: {
    hours: number;
    minutes: number;
    seconds: number;
  }) => (
    <Box
      p='0.625rem 1rem'
      borderRadius='4px'
      display='flex'
      alignItems='center'
      justifyContent='center'
      bgcolor='var(--theme-opacity-20)'
      gap='10px'
    >
      <Typography fontSize='1rem' fontWeight={400} color='var(--theme-color)'>
        {t('Time Left')}
      </Typography>
      <Box borderRadius='4px' p='0.313rem 0.75rem' bgcolor='var(--theme-color)'>
        <Typography fontSize='1rem' fontWeight={400} color='#fff'>
          {twoDigits(hours)}:{twoDigits(minutes)}:{twoDigits(seconds)}
        </Typography>
      </Box>
    </Box>
  );

  return (
    <Fragment>
      {displayResult ? (
        <Result
          quizId={quizId}
          publishResult={publishResult}
          correctResultData={correctResultData}
          incorrectAnswers={incorrectAnswers}
          dataQuestions={dataQuestions}
          resultLoading={resultLoading}
          setDisplayResult={setDisplayResult}
          refreshQuestionsList={refreshQuestionsList}
          setStatus={setStatus}
          setActiveTab={setActiveTab}
        />
      ) : (
        <CardStyled
          ModelTitle={t(
            `Quizzes_${user?.org_id}`,
            matchedTitlesMap['Quizzes'] || 'Quizzes'
          )}
        >
          <Box>
            {loading ? (
              <NameLoader />
            ) : (
              <>
                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  justifyContent={{ xs: 'start', sm: 'space-between' }}
                  alignItems={{ xs: 'start', sm: 'center' }}
                  gap={{ xs: 1, sm: 0 }}
                  mb={
                    (quizDetails?.question_per_page === 1 ||
                      quizDetails?.question_per_page === 0) &&
                    timing !== null
                      ? 1
                      : 1.8
                  }
                >
                  {/* Quiz Name */}
                  <Typography fontSize='1.25rem' fontWeight={500}>
                    {quizDetails?.quiz_name}
                  </Typography>

                  {/* Timing / Page Info */}
                  {secondsRemaining !== null &&
                    flagStatus === 0 &&
                    questionsList !== EMPTY_ARRAY && (
                      <TimeBox
                        hours={hoursToDisplay}
                        minutes={minutesToDisplay}
                        seconds={secondsToDisplay}
                      />
                    )}
                </Stack>

                {/* Page Info for Timed Quizzes */}
                {(quizDetails?.question_per_page === 1 ||
                  quizDetails?.question_per_page === 0) &&
                  questionsList !== EMPTY_ARRAY &&
                  flagStatus === 0 && (
                    <InfoBox
                      text={
                        quizDetails?.question_per_page === 1
                          ? `${t('Page No')}. ${paginate?.page} ${t('of')} ${
                              paginate?.pages
                            }`
                          : `${t('Question No')}. ${paginate?.page} ${t(
                              'of'
                            )} ${paginate?.total}`
                      }
                      mb={'1.5rem'}
                    />
                  )}
              </>
            )}
            {queLoading ? (
              <Grid container>
                {_map(new Array(4), (_, index) => {
                  return <QuestionLoader key={index} />;
                })}
              </Grid>
            ) : !_isEmpty(questionsList) || !_isEmpty(sectionsList) ? (
              <Box>
                {_size(sectionsList) !== 0 && (
                  <Tabs
                    tabClassName='pointer-events'
                    indicator={true}
                    mt='0'
                    list={_map(sectionsList, 'name')}
                    activeTab={activeTab}
                    scrollButtons={true}
                    allowScrollButtonsMobile={true}
                    handleTabChange={handleTabChange}
                    fullBorderBottom='1px solid var(--border-color-light)'
                  />
                )}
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
            ) : (
              <Grid
                container
                flexDirection='column'
                alignContent='center'
                mt={10}
              >
                <NoDataFoundSvg line1='No Questions' line2='Available' />
              </Grid>
            )}
            {loading ? (
              <ButtonLoader />
            ) : !_isEmpty(questionsList) || !_isEmpty(sectionsList) ? (
              <Filters
                paginate={paginate}
                activeTab={activeTab}
                selectionsListSize={_size(sectionsList)}
                handleChangeQuestion={handleChangeQuestion}
              />
            ) : (
              NULL
            )}
          </Box>
        </CardStyled>
      )}

      <ModalStyled open={open} width={800} closeButton={false}>
        <Stack
          rowGap={3}
          alignItems={'center'}
          justifyContent='center'
          height={100}
        >
          <Typography variant='h3'>{t('Sorry! Your Time is Over')}</Typography>
          <Button
            variant={BUTTON_VARIANT_TYPE.OUTLINED}
            text='Okay'
            backgroundColor='transparent'
            textColor='var(--primary-button-background-color)'
            borderColor='var(--primary-button-background-color)'
            width={110}
            onClick={() => {
              saveAnswers(UNDEFINED, true);
              setModalOpen(false);
            }}
          />
        </Stack>
      </ModalStyled>
    </Fragment>
  );
};

export default Quizz;
