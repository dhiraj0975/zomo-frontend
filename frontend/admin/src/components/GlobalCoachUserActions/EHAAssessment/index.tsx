// Libraries
import { useState, useEffect, Fragment } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Skeleton from '@mui/material/Skeleton';
import moment from 'moment';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _forEach from 'lodash/forEach';
import _filter from 'lodash/filter';
import _find from 'lodash/find';
import _findIndex from 'lodash/findIndex';

// Common Components
import Button from '@/components/Button';
import { StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';
import CongratulationsModal from './congratulationsModal';
import Content from './content';
import Filters from './filters';

// Utils
import {
  BUTTON_VARIANT_TYPE,
  PAGINATION_TYPE,
  EMPTY_ARRAY,
  DATE_FORMATE,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';

const EHRAssessment = ({ organizationId, userId }: any) => {
  const { getListQuery, addUpdateQuery, getOneQuery } = useApiQueries();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');

  const questionId: any = searchParams.get('questionId');
  const currentQuestionId = questionId === NULL ? 0 : parseInt(questionId);

  const isOrgSpecificUsers = pathname.includes('/organizations/');
  const redirectionPath = isOrgSpecificUsers
    ? `/administration/organizations/${organizationId}/users/${userId}/eha-assessment`
    : `/administration/users/${organizationId}/view/${userId}/eha-assessment`;
  const redirectionToResultsPath = isOrgSpecificUsers
    ? `/administration/organizations/${organizationId}/users/${userId}/eha-results`
    : `/administration/users/${organizationId}/view/${userId}/eha-results`;

  const [loading, setLoading] = useState(false);
  const [questionLoading, setQuestionLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [activeQuestion, setActiveQuestion] = useState<any>(currentQuestionId);
  const [userDetails, setUserDetails] = useState<any>(NULL);
  const [questionsList, setQuestionsList] = useState<any>(NULL);
  const [healthAssessmentInfo, setHealthAssessmentInfo] = useState<any>(NULL);
  const [tabsList, setTabsList] = useState<any>(EMPTY_ARRAY);
  const [requiredQuestionIds, setRequiredQuestionIds] =
    useState<any>(EMPTY_ARRAY);
  const [congratulationsModal, setCongratulationsModal] = useState(false);

  const getQuestionsList = async (questionId: number, userDetails?: any) => {
    setRequiredQuestionIds(EMPTY_ARRAY);
    if (questionsList?.[questionId]) return;
    setQuestionLoading(true);
    try {
      const response: any = await getListQuery(
        '/health-assessment/tabs/assessment-steps',
        {
          org_id: organizationId,
          user_id: userId,
          gender: userDetails?.gender,
          dob: moment(userDetails?.dob).format(DATE_FORMATE.YYYY_MM_DD),
          id: questionId,
        }
      );
      if (response?.data?.success) {
        setActiveQuestion(questionId);
        setQuestionsList((prevList: any) => ({
          ...prevList,
          [questionId]: response?.data?.data?.[0]?.aq,
        }));
        return setQuestionLoading(false);
      }
      setQuestionLoading;
      serverErrorToast(response);
    } catch (error) {
      setQuestionLoading;
      return serverErrorToast(error);
    }
  };

  const getTabsList = async (userDetails: any) => {
    try {
      const response: any = await getListQuery('/health-assessment/tabs/list', {
        org_id: organizationId,
      });
      if (response?.data?.success) {
        setTabsList(response?.data?.data);
        getQuestionsList(
          currentQuestionId || response?.data?.data?.[0]?.id,
          userDetails
        );
        return setLoading(false);
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const getUserDetails = async () => {
    try {
      const response: any = await getOneQuery('/user/get-one', {
        id: userId,
      });
      if (response?.data?.success) {
        getTabsList(response?.data?.data);
        return setUserDetails(response?.data?.data);
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const getHealthAssessmentInfo = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/health-assessment/settings/get-one',
        {
          organization_id: organizationId,
          flag: 1,
        }
      );
      if (response?.data?.success) {
        return setHealthAssessmentInfo(response?.data?.data);
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!userId) {
      setLoading(true);
      return errorToast('User id is required.');
    }
    getHealthAssessmentInfo();
    getUserDetails();
  }, []);

  const checkParentQuestionStatus: any = (
    parentId: number,
    parentOptionId: number
  ) => {
    if (parentId && parentOptionId) {
      const findQuestion = _find(
        questionsList?.[activeQuestion],
        (question: any) => question.id === parentId
      );
      if (findQuestion) {
        const findOption = _find(
          findQuestion?.submenu,
          (option: any) => option.id === parentOptionId
        );
        if (findOption) {
          if (!findOption.option_status) {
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
    _forEach(questionsList?.[activeQuestion], (question: any) => {
      if (
        question?.required === 1 &&
        (!question?.parent_option_id ||
          checkParentQuestionStatus(
            question?.parent_id,
            question?.parent_option_id
          ))
      ) {
        let allFalseOptionStatus = question?.submenu?.every(
          (option: any) => option?.option_status === false
        );
        if (question?.question_type === 4 && !question?.option_answer) {
          questionIdsWithAllFalseOptionStatus.push(question?.id);
        } else if (allFalseOptionStatus) {
          questionIdsWithAllFalseOptionStatus.push(question?.id);
          if (isScroll) {
            const moveOnSection: any = document.getElementById(
              `question-${question?.id}`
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

  const getCurrentTabIndex = () => {
    return _findIndex(tabsList, (tab: any) => tab?.id === activeQuestion);
  };

  const submitQuestionAnswers = async () => {
    setButtonLoading(true);
    try {
      let answerObjects: any[] = [];
      for (const question of questionsList?.[activeQuestion]) {
        if (question?.submenu) {
          let selectedOptions = [];
          for (const submenu of question?.submenu) {
            if (submenu?.option_status) {
              selectedOptions.push(submenu?.option_id.toString());
            }
          }
          if (question?.question_type === 1 || question?.question_type === 3) {
            answerObjects.push({
              question_id: question?.id.toString(),
              option_id: selectedOptions, // Now an array
              question_type: question?.question_type.toString(),
            });
          } else {
            for (const submenu of question?.submenu) {
              if (submenu?.option_status) {
                answerObjects.push({
                  ...(submenu?.option_answer_id && {
                    id: submenu?.option_answer_id.toString(),
                  }),
                  question_id: question?.id.toString(),
                  option_id: submenu?.option_id.toString(),
                  question_type: question?.question_type.toString(),
                });
              }
              if (submenu?.option_menu) {
                for (const subOption of submenu?.option_menu) {
                  if (subOption?.option_status) {
                    const answerObject = {
                      ...(subOption?.option_answer_id && {
                        id: subOption?.option_answer_id.toString(),
                      }),
                      question_id: question?.id.toString(),
                      option_id: subOption?.id.toString(),
                      question_type: question?.question_type.toString(),
                    };
                    answerObjects.push(answerObject);
                  }
                }
              }
            }
          }
        }
        if (question?.question_type === 4) {
          const answerObject = {
            question_id: question?.id.toString(),
            answer: question?.option_answer.toString(),
            question_type: question?.question_type.toString(),
          };
          answerObjects.push(answerObject);
        }
      }
      let requestBody = [
        {
          user_id: userId.toString(),
          org_id: organizationId.toString(),
          health_a_based_on:
            userDetails?.companysetting?.health_a_based_on.toString(),
          tab_id: activeQuestion.toString(),
          count: _size(tabsList).toString(),
          risk_rating: '5',
        },
        ...answerObjects,
      ];
      const response: any = await addUpdateQuery(
        '/health-assessment/emotional-assessment-answer/update',
        requestBody,
        'put'
      );
      if (response?.data?.success) {
        setButtonLoading(false);
        const currentTabIndex = getCurrentTabIndex();
        if (currentTabIndex === _size(tabsList) - 1) {
          setCongratulationsModal(!congratulationsModal);
        } else {
          let questionId = tabsList[currentTabIndex + 1]?.id;
          setActiveQuestion(questionId);
          getQuestionsList(questionId);
          router.push(`${redirectionPath}?questionId=${questionId}`);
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

  const handleAssessmentChange = (
    pagination: string,
    newQuestionId?: number
  ) => {
    if (newQuestionId) {
      setActiveQuestion(newQuestionId);
      getQuestionsList(newQuestionId);
      if (newQuestionId === 1) return router.push(`${redirectionPath}`);
      router.push(`${redirectionPath}?questionId=${newQuestionId}`);
      return;
    }
    if (pagination === PAGINATION_TYPE.NEXT) {
      if (_size(checkRequiredQuestionId()) > 0) return;
      submitQuestionAnswers();
    } else {
      const currentTabIndex = getCurrentTabIndex();
      let questionId = tabsList[currentTabIndex - 1]?.id;
      setActiveQuestion(questionId);
      getQuestionsList(questionId);
      if (currentTabIndex === 0) return router.push(`${redirectionPath}`);
      router.push(`${redirectionPath}?questionId=${questionId}`);
    }
  };

  const questionLoader = _map(Array(2), (_, index) => (
    <Box key={index} marginTop={3.75}>
      <Box display='flex' gap={2} marginBottom={2}>
        <Skeleton variant='circular' width={40} height={40} />
        <Skeleton variant='rounded' width='60%' height={40} />
      </Box>
      <Skeleton
        variant='rounded'
        width='30%'
        height={40}
        sx={{ marginBottom: 2 }}
      />
      <Skeleton
        variant='rounded'
        width='30%'
        height={40}
        sx={{ marginBottom: 2 }}
      />
      <Skeleton variant='rounded' width='30%' height={40} />
    </Box>
  ));

  if (loading)
    return (
      <Fragment>
        <Skeleton
          variant='rounded'
          width='100%'
          height={20}
          sx={{ marginBottom: 2 }}
        />
        <Skeleton
          variant='rounded'
          width='100%'
          height={150}
          sx={{ marginBottom: 4 }}
        />
        <Grid container spacing={3} marginBottom={2}>
          {_map(Array(2), (_, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }} key={index}>
              <Skeleton variant='rounded' width='100%' height={112} />
            </Grid>
          ))}
        </Grid>
        {questionLoader}
      </Fragment>
    );

  return (
    <Box>
      <CongratulationsModal
        openModal={congratulationsModal}
        toggle={() => setCongratulationsModal(!congratulationsModal)}
        confirm={() => {
          setCongratulationsModal(!congratulationsModal);
          router.push(redirectionToResultsPath);
        }}
      />
      <Filters
        healthAssessmentInfo={healthAssessmentInfo}
        tabsList={tabsList}
        activeQuestion={activeQuestion}
        getCurrentTabIndex={getCurrentTabIndex}
      />
      {questionLoading ? (
        questionLoader
      ) : (
        <Content
          questionsList={questionsList?.[activeQuestion]}
          setQuestionsList={(newList: any) =>
            setQuestionsList((prevList: any) => ({
              ...prevList,
              [activeQuestion]: newList,
            }))
          }
          requiredQuestionIds={requiredQuestionIds}
          checkParentQuestionStatus={checkParentQuestionStatus}
          removeRequiredQuestionId={(questionId: number) =>
            setRequiredQuestionIds((prevList: any) => {
              return _filter(prevList, (id) => id !== questionId);
            })
          }
        />
      )}
      <Grid container spacing={2} marginTop={2.5} className='flex-end-align'>
        <Grid
          size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
          gap={1.3}
          sx={StatusSectionStyled}
        >
          {getCurrentTabIndex() > 0 && (
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Previous'
                backgroundColor='var(--color-button-background-primary-opacity)'
                borderColor='var(--color-button-background-primary-opacity)'
                textColor='var(--color-icon-file-check)'
                onClick={() => handleAssessmentChange(PAGINATION_TYPE.PREVIOUS)}
                width={100}
              />
            </Box>
          )}
          <Box>
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text={
                getCurrentTabIndex() === _size(tabsList) - 1
                  ? 'Submit'
                  : 'Continue'
              }
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              onClick={() => handleAssessmentChange(PAGINATION_TYPE.NEXT)}
              loading={buttonLoading}
              width={100}
            />
          </Box>
          <Box>
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Cancel'
              backgroundColor='var(--color-button-background-secondary)'
              textColor='var(--color-button-text-secondary)'
              borderColor='var(--color-button-background-secondary)'
              onClick={() => router.push(redirectionPath)}
              width={85}
            />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default EHRAssessment;
