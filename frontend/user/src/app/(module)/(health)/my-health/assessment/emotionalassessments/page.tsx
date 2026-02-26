'use client';

// React & Next.js
import React, { Fragment, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

// Redux
import { dispatch, RootState, useSelector } from '@/redux/store';

// Contexts & Hooks
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';

// Third-party Libraries
import { useFormik } from 'formik';
import _map from 'lodash/map';
import _find from 'lodash/find';
import _join from 'lodash/join';
import _size from 'lodash/size';
import _forEach from 'lodash/forEach';
import _flatMap from 'lodash/flatMap';
import _filter from 'lodash/filter';
import _isEmpty from 'lodash/isEmpty';
import _replace from 'lodash/replace';
import _reduce from 'lodash/reduce';

// Material-UI Components
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

// Components
import Button from '@/components/Button';
import CardStyled from '@/components/Card';
import ControlledAccordions from '@/components/Accordion';
import RenderHTMLText from '@/components/HTMLText';
import TabsComponent from '@/components/Tabs/EhaHraTabs/StyledTabs';
import ModuleNameTitle from '@/components/ModuleNameTitle';
import { SuccessModel, QuestionLoader } from '../Tabs/common';

// Constants
import {
  BUTTON_VARIANT_TYPE,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import Contant from './contant';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import { Stack } from '@mui/material';

const EmotionalAssessmentModule = ({
  selectedTabQuestions,
  setSelectedTabQuestions,
  requiredQuestionIds,
  setRequiredQuestionIds,
  loading,
}: any) => {
  const { addUpdateQuery } = useApiQueries();
  const { user } = useAuth();
  const router = useRouter();
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');
  const successToast = useErrorToast('success');
  const { matchedTitlesMap } = NavbarMenuFilter();
  const questionId: any = searchParams.get('questionId');
  const [tabId, setTabId] = useState<string>(questionId);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [selectedTab, setSelectedTab] = useState<number>(0);
  const [expanded, setExpanded] = useState<string | false>(false);
  const [modalopen, setmodalopen] = useState(false);
  const [formValues, setFormValues] = useState({});
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  const {
    assSettingListLoading,
    assSettingListError,
    assSettingListData,
    ehatabListData,
    ehatabListLoading,
    ehatabListError,
  } = useSelector((state: RootState) => state.healthData);

  useEffect(() => {
    setTabId(questionId || ehatabListData[0]?.id);
    setIsInitialLoad(true);
  }, [questionId]);

  useEffect(() => {
    if (assSettingListError) serverErrorToast(assSettingListError);
    if (ehatabListError) serverErrorToast(ehatabListError);
  }, [assSettingListError, ehatabListError]);

  const removeRequiredQuestionId = (questionId: number) => {
    setRequiredQuestionIds((prevList: number[]) => {
      return _filter(prevList, (id) => id !== questionId);
    });
  };

  const currentTabIndex = ehatabListData.findIndex((tab: { id: number }) => {
    return tab.id === Number(tabId);
  });
  const handleBack = () => {
    if (!tabId || !ehatabListData.length) {
      return;
    }

    if (currentTabIndex === -1) {
      return;
    }

    const backTabIndex = currentTabIndex - 1;

    if (backTabIndex >= 0 && backTabIndex < ehatabListData.length) {
      const backTabId = ehatabListData[backTabIndex].id;
      setSelectedTab(backTabIndex);
      router.push(`/my-health/assessment?questionId=${backTabId}`);
    } else {
    }
  };
  const formik = useFormik({
    initialValues: formValues,
    onSubmit: (values: any) => {
      handleContinue(values);
    },
    enableReinitialize: true,
  });

  useEffect(() => {
    setFormValues(formik.values);
  }, [formik.values]);
  useEffect(() => {
    if (!isInitialLoad) return;
    const initialValues = _reduce(
      selectedTabQuestions,
      (acc: any, question) => {
        if (question?.question_type === 4) {
          const placeholders = question?.question_title.split('___').length - 1;

          for (let i = 0; i < placeholders; i++) {
            acc[`${question?.id}_answer_${i}`] =
              formik.values[`${question?.id}_answer_${i}`] ||
              question?.option_answer ||
              UNDEFINED;
          }
        }
        return acc;
      },
      {}
    );

    setFormValues((prevValues) => ({
      ...prevValues,
      ...initialValues,
    }));
    setIsInitialLoad(false);
  }, [selectedTabQuestions]);

  const handleContinue = async (formValues: any) => {
    let answerObjects: any[] = [];
    let answeredValues: any[] = [
      {
        user_id: user?.id.toString(),
        org_id: user?.org_id.toString(),
        health_a_based_on: user?.company?.setting?.health_a_based_on.toString(),

        tab_id: tabId ? tabId.toString() : 0,
        count: ehatabListData.length.toString(),
        risk_rating: '5',
      },
      ...answerObjects,
    ];
    let isScroll = true;

    // Collect answers
    for (const question of selectedTabQuestions) {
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
        let answer_1 = formValues[`${question?.id}_answer_1`];
        let answer_0 = formValues[`${question?.id}_answer_0`];

        if (answer_0 == UNDEFINED || answer_0 == '') {
          setRequiredQuestionIds((prevList: number[]) => {
            return [...prevList, question?.id];
          });
        } else {
          const answerObject = {
            question_id: question?.id.toString(),
            answer: answer_1 ?? answer_0,
            question_type: question?.question_type.toString(),
          };

          answerObjects.push(answerObject);
        }
      }
    }
    const requiredQuestionIds: number[] = [];
    let questionIdsWithAllFalseOptionStatus: any = [];
    _forEach(selectedTabQuestions, (question: any) => {
      if (
        question?.required === 1 &&
        (!question?.parent_option_id ||
          checkParentQuestionStatus(
            question?.parent_id,
            question?.parent_option_id
          ))
      ) {
        let allFalseOptionStatus = question.submenu.every(
          (option: any) => option.option_status === false
        );
        if (question?.question_type === 4) {
          let answer_0 = formValues[`${question?.id}_answer_0`];

          if (answer_0 == UNDEFINED || answer_0 == '') {
            requiredQuestionIds.push(question?.id);
          }
        } else if (allFalseOptionStatus) {
          questionIdsWithAllFalseOptionStatus.push(question.id);
          if (isScroll) {
            const moveOnSection: any = document.getElementById(
              `question_${question.id}`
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
    setRequiredQuestionIds((prevList: number[]) => {
      return [...prevList, ...questionIdsWithAllFalseOptionStatus];
    });

    const ReqList = [
      ...requiredQuestionIds,
      ...questionIdsWithAllFalseOptionStatus,
    ];
    if (_size(ReqList) > 0) {
      errorToast('Please answer all required questions before continuing.');
      for (const question of selectedTabQuestions) {
        const moveOnSection: any = document.getElementById(
          `question_${question?.id}`
        );
        if (moveOnSection && isScroll) {
          moveOnSection.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
          });
          isScroll = false;
        }
      }
      return;
    } else {
      try {
        setButtonLoading(true);
        const response = await addUpdateQuery(
          '/health-assessment/emotional-assessment-answer/update',
          [...answeredValues, ...answerObjects],
          'put'
        );
        if (response?.data?.success === 1) {
          setButtonLoading(false);
          answerObjects = [];
          answeredValues = [];
          if (tabId !== undefined) {
            let prevTabIds: any = sessionStorage.getItem('prevTabId');
            let prevTabIdsArray = prevTabIds ? JSON.parse(prevTabIds) : [];
            if (!prevTabIdsArray.includes(tabId)) {
              prevTabIdsArray.push(tabId);
            }
            sessionStorage.setItem(
              'prevTabId',
              JSON.stringify(prevTabIdsArray)
            );
          } else {
            // If tabId is undefined, handle it accordingly
          }

          // Ensure tabId and tab.id are of the same type

          if (currentTabIndex === -1) return;

          const nextTabIndex = currentTabIndex + 1;

          if (nextTabIndex < ehatabListData.length) {
            const nextTabId = ehatabListData[nextTabIndex].id;

            setSelectedTab(nextTabIndex);
            router.push(`/my-health/assessment?questionId=${nextTabId}`);
          } else {
            setmodalopen(true);
          }
          return;
        } else {
          errorToast(response?.data?.message);
        }
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    }
  };

  const checkParentQuestionStatus: any = (
    parentId: number,
    parentOptionId: number
  ) => {
    if (parentId && parentOptionId) {
      const findQuestion = _find(
        selectedTabQuestions,
        (question: any) => question?.question_id === parentId
      );
      if (findQuestion) {
        const findOption = _find(
          findQuestion?.submenu,
          (option: any) => option.option_id === parentOptionId
        );

        if (findOption) {
          if (!findOption.option_status) {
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

  return (
    <Fragment>
      {loading ? (
        <Grid container>
          {_map(new Array(3), (_, index) => {
            return <QuestionLoader key={index} />;
          })}
        </Grid>
      ) : (
        !loading &&
        !_isEmpty(selectedTabQuestions) && (
          <>
            <Box>
              <Contant
                selectedTabQuestions={selectedTabQuestions}
                setSelectedTabQuestions={setSelectedTabQuestions}
                removeRequiredQuestionId={removeRequiredQuestionId}
                setRequiredQuestionIds={setRequiredQuestionIds}
                formik={formik}
                requiredQuestionIds={requiredQuestionIds}
                checkParentQuestionStatus={checkParentQuestionStatus}
              />
            </Box>

            <Grid container spacing={2} marginTop={2.5}>
              <Grid
                size={{ xs: 12 }}
                gap={1.3}
                display='flex'
                justifyContent={{ xs: 'center', sm: 'flex-end' }}
                alignItems='center'
                flexWrap='wrap'
              >
                {currentTabIndex + 1 !== 1 && (
                  <Box>
                    <Button
                      text='Previous Step'
                      variant={BUTTON_VARIANT_TYPE.OUTLINED}
                      className='outline-primary'
                      onClick={() => handleBack()}
                      width={100}
                    />
                  </Box>
                )}
                {currentTabIndex + 1 >= ehatabListData.length ? (
                  <Box>
                    <Button
                      variant={BUTTON_VARIANT_TYPE.CONTAINED}
                      text='Submit'
                      formik={formik}
                      effect='progress'
                      backgroundColor='var(--primary-button-background-color)'
                      borderColor='var(--primary-button-background-color)'
                      onClick={() => formik.handleSubmit()}
                      loading={buttonLoading}
                      width={100}
                    />
                  </Box>
                ) : (
                  <Box>
                    <Button
                      variant={BUTTON_VARIANT_TYPE.CONTAINED}
                      text='Next Step'
                      formik={formik}
                      effect='progress'
                      backgroundColor='var(--primary-button-background-color)'
                      borderColor='var(--primary-button-background-color)'
                      onClick={() => formik.handleSubmit()}
                      loading={buttonLoading}
                      width={100}
                    />
                  </Box>
                )}
              </Grid>
            </Grid>
          </>
        )
      )}

      <SuccessModel modalopen={modalopen} setmodalopen={setmodalopen} />
    </Fragment>
  );
};

export default EmotionalAssessmentModule;
