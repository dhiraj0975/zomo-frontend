'use client';

// React & Next
import { Fragment, useRef, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

// MUI
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import useMediaQuery from '@mui/material/useMediaQuery';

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
import _findIndex from 'lodash/findIndex';

// Contexts & Hooks
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';

// Redux
import { dispatch, RootState, useSelector } from '@/redux/store';

// Components
import CardStyled from '@/components/Card';
import {
  InfoModalCard,
  QuestionLoader,
  RenderError,
  RenderLoading,
  SuccessModel,
} from './common';
import Button from '@/components/Button';
import TabsComponent from '@/components/Tabs/EhaHraTabs/StyledTabs';
import Content from './contant';
import EmotionalAssessmentModule from '../emotionalassessments/page';
import Biometrics from '../biometrics/page';

// Constants & Images
import {
  BUTTON_VARIANT_TYPE,
  EMPTY_ARRAY,
  NULL,
  PAGINATION_TYPE,
  SCREEN_SOLUTION,
  UNDEFINED,
} from '@common/constants/defaults';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import { BackIconSVG } from '@/images/module';

const AssessmentCommon = ({
  selectedTab,
  handleAssessmentChange,
  questionsList,
  setQuestionsList,
  requiredQuestionIds,
  checkParentQuestionStatus,
  setRequiredQuestionIds,
  buttonLoading,
  loading,
  currentTabQuestion,
  selectedTabQuestions,
  setSelectedTabQuestions,
  requiredEhaQuestionIds,
  setRequiredEhaQuestionIds,
  handleEHAAssessmentChange,
  questionLoading,
  modalopen,
  setmodalopen,
  showTabsOnMobile,
  setShowTabsOnMobile,
  handleMobileTabChange,
  handleBackToTabs,
}: {
  selectedTab: number;
  handleAssessmentChange: (pagination: string, newQuestionId?: any) => void;
  questionsList: any[];
  setQuestionsList: any;
  requiredQuestionIds: number[];
  checkParentQuestionStatus: (
    parentId: number,
    parentOptionId: number
  ) => boolean;
  setRequiredQuestionIds: any;
  buttonLoading: boolean;
  loading: boolean;
  currentTabQuestion: any;
  selectedTabQuestions: any[];
  setSelectedTabQuestions: any;
  requiredEhaQuestionIds: any;
  setRequiredEhaQuestionIds: any;
  handleEHAAssessmentChange: (newQuestionId: any) => void;
  questionLoading: boolean;
  modalopen: boolean;
  setmodalopen: any;
  showTabsOnMobile: boolean;
  setShowTabsOnMobile: any;
  handleMobileTabChange: any;
  handleBackToTabs: () => void;
}) => {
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
  const { user, companySettings } = useAuth();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const isTablet = useMediaQuery(SCREEN_SOLUTION.TABLET);
  const isMobileOrTablet = isMobile || isTablet;
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const questionId: any = searchParams.get('questionId');
  const currentQuestionId = questionId === NULL ? 1 : parseInt(questionId);
  const totalTabs =
    assSettingListData?.status === 1
      ? _size(ehatabListData)
      : _size(hraListData);

  const currentTabIndex =
    assSettingListData?.status === 1
      ? _findIndex(
          ehatabListData,
          (tab: any) => _toNumber(tab?.id) === _toNumber(questionId)
        )
      : selectedTab - 1;
  const progress = Math.round(((currentTabIndex + 1) / totalTabs) * 100);
  const fiftyPercentIndex = Math.ceil(totalTabs / 2) + 1;

  const shouldShow50Banner =
    currentTabIndex === fiftyPercentIndex && progress >= 50;

  if (assSettingListLoading || ehatabListLoading || hraListLoading)
    return <RenderLoading />;
  if (assSettingListData?.status === 1 && _isEmpty(ehatabListData))
    return <RenderError />;
  if (assSettingListData?.status !== 1 && _isEmpty(hraListData))
    return <RenderError />;

  return (
    <>
      <Stack
        direction={isMobileOrTablet ? 'column' : 'row'}
        spacing={{
          xs: 2,
          md: 3,
        }}
      >
        {/* Sidebar Tabs - Show/Hide based on mobile state */}
        {(isMobileOrTablet ? showTabsOnMobile : true) && (
          <>
            {assSettingListData?.status === 1 && isMobileOrTablet && (
              <>
                <InfoModalCard
                  title={assSettingListData?.banner_title}
                  description={assSettingListData?.banner_description}
                  isResultPage
                />
              </>
            )}
            <Stack sx={{ width: isMobileOrTablet ? '100%' : '24rem' }}>
              <CardStyled
                width='100%'
                height='100%'
                boxShadow='none'
                mb={isMobileOrTablet ? 0.5 : 24}
              >
                <TabsComponent
                  selectedTab={
                    assSettingListData?.status === 1 ? questionId : selectedTab
                  }
                  listing={
                    assSettingListData?.status === 1
                      ? ehatabListData
                      : hraListData
                  }
                  handleAssessmentChange={
                    assSettingListData?.status === 1
                      ? handleEHAAssessmentChange
                      : handleAssessmentChange
                  }
                  handleMobileTabChange={handleMobileTabChange}
                  type={assSettingListData?.status === 1 ? 'eha' : 'HRA'}
                />
              </CardStyled>
            </Stack>
          </>
        )}

        {/* Main Content - Show only when tab is hidden on mobile */}
        {(isMobileOrTablet ? !showTabsOnMobile : true) && (
          <Box flex={1} height={'100%'}>
            {assSettingListData?.status === 1 && (
              <>
                <InfoModalCard
                  title={assSettingListData?.banner_title}
                  description={assSettingListData?.banner_description}
                />
                <CardStyled
                  p={isMobileOrTablet ? '14px' : '24px'}
                  height={'100%'}
                >
                  <Box
                    display='flex'
                    alignItems='center'
                    justifyContent='space-between'
                    mb='1.25rem'
                  >
                    <Typography
                      variant='h1'
                      color='var(--theme-color)'
                      fontWeight={600}
                    >
                      {currentTabQuestion?.title || ''}
                    </Typography>
                    {shouldShow50Banner && (
                      <Box p={2.2} borderRadius='10px' bgcolor='#FAEBD7'>
                        <Typography
                          color='#F49820'
                          fontSize={'0.875rem'}
                          fontWeight={500}
                        >
                          {`50% ${t(
                            `done — keep going, you're almost there`
                          )}!`}
                        </Typography>
                      </Box>
                    )}
                  </Box>

                  <EmotionalAssessmentModule
                    selectedTabQuestions={selectedTabQuestions}
                    setSelectedTabQuestions={setSelectedTabQuestions}
                    requiredQuestionIds={requiredEhaQuestionIds}
                    setRequiredQuestionIds={setRequiredEhaQuestionIds}
                    loading={loading}
                  />
                </CardStyled>
              </>
            )}

            {assSettingListData?.status !== 1 && (
              <CardStyled p={isMobileOrTablet ? '14px' : '24px'}>
                <Typography
                  variant='h1'
                  mb='20px'
                  color='var(--theme-color)'
                  fontWeight={600}
                >
                  {hraListData[selectedTab - 1]?.title}
                </Typography>
                {questionLoading ? (
                  <Grid container>
                    {Array.from({ length: 3 }).map((_, idx) => (
                      <QuestionLoader key={idx} />
                    ))}
                  </Grid>
                ) : (
                  <>
                    {!_isEmpty(questionsList) && selectedTab !== 6 && (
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
                    )}
                    {companySettings?.ha_biomatricstep_hs === 1 &&
                      selectedTab == 6 && (
                        <Biometrics
                          handleAssessmentChange={handleAssessmentChange}
                        />
                      )}
                    {selectedTab !== 6 && !_isEmpty(questionsList) && (
                      <Grid
                        container
                        spacing={2}
                        mt={2.5}
                        justifyContent='flex-end'
                      >
                        {selectedTab > 1 && (
                          <Button
                            text='Previous Step'
                            variant={BUTTON_VARIANT_TYPE.OUTLINED}
                            className='outline-primary'
                            onClick={() =>
                              handleAssessmentChange(PAGINATION_TYPE.PREVIOUS)
                            }
                          />
                        )}
                        {selectedTab < 7 && (
                          <Button
                            variant={BUTTON_VARIANT_TYPE.CONTAINED}
                            text='Next Step'
                            effect='progress'
                            onClick={() =>
                              handleAssessmentChange(PAGINATION_TYPE.NEXT)
                            }
                            loading={buttonLoading}
                          />
                        )}
                      </Grid>
                    )}
                  </>
                )}
                {!questionLoading &&
                  _isEmpty(questionsList) &&
                  selectedTab !== 6 && (
                    <Box
                      display='flex'
                      justifyContent='center'
                      alignItems='center'
                      height='auto'
                      flexDirection='column'
                    >
                      <NoDataFoundSvg line1='No Questions' line2='Found' />
                    </Box>
                  )}
              </CardStyled>
            )}
          </Box>
        )}
      </Stack>
      <SuccessModel modalopen={modalopen} setmodalopen={setmodalopen} />
    </>
  );
};

export default AssessmentCommon;
