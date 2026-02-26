'use client';

import React, { Fragment, useEffect, useState } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';

import Box from '@mui/material/Box';
import List from '@mui/material/List';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import styled from '@emotion/styled';

// Third-Party Utilities
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import _replace from 'lodash/replace';
import _round from 'lodash/round';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _every from 'lodash/every';
import _some from 'lodash/some';

// Custom Components
import CardStyled from '@/components/Card';
import ModuleNameTitle from '@/components/ModuleNameTitle';
import TabsComponent from '@/components/Tabs/EhaHraTabs/StyledTabs';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import RenderHTMLText from '@/components/HTMLText';
import ZomoLoadingScreen from '@/components/Zomo_Loading';
import UserContainer from '@/components/Container/userContainer';

// Icons & Images
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';

// API & Redux
import { useApiQueries } from '@/api';
import { dispatch, RootState, useSelector } from '@/redux/store';
import {
  fetchHraList,
  getAssesmentSettings,
  getEhaTabsList,
} from '@/redux/slices/healthDataSlice';

// Utils & Constants
import useAuth from '@/contexts/useAuth';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useTranslation } from '@/contexts/LangContext';
import { getDateFormat } from '@common/helpers/date';
import {
  DATE_FORMATE,
  EMPTY_ARRAY,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import { isInvalidNumber } from '@common/helpers/defaults';
import {
  FilterComponent,
  ResultContentWrapper,
} from './Component/resultCommon';
import { InfoModalCard } from '../assessment/Tabs/common';
import { Grid } from '@mui/material';

interface Params {
  user_id: any;
  assess_date?: string | undefined;
  bio_id?: number | undefined;
  org_id: any;
  status: any;
}
const CustomCardStyled = styled(CardStyled)`
  @media print {
    .displaythispart {
      display: block; /* Force display: block during printing */
    }
    .hideThisPart {
      display: none; /* Force display: block during printing */
    }
    /* .hiddenBorder {
      border: 1px solid #ddd;
    } */
    .borderBottom {
      border-bottom: 1px solid #ddd;
    }
    .cardboxShadow {
      box-shadow: none !important;
      color: '#000';
    }
    .mainHeading {
      color: #000;
      font-size: 1.5rem;
      font-weight: 600;
      padding-left: 24px;
      margin-top: 24px;
      /* text-align: center ; */
    }

    .nameColor {
      color: #000;
    }

    .removePadding {
      padding: 0;
      box-shadow: none;
    }
    .custom-grid-print1 {
      width: 75%;
      flex-basis: 75%;
      max-width: 75%;
      padding: 0;
      box-sizing: border-box;
    }
    .custom-grid-print2 {
      width: 20%;
      flex-basis: 20%;
      max-width: 20%;
      padding: 0;
      box-sizing: border-box;
      justify-content: center;
      align-items: center;
    }
    .flexClass {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
    }
    .riskBar {
      display: none;
    }
    .circlerChart {
      display: block; /* Force display: block during printing */
    }
  }

  @media screen {
    .displaythispart {
      display: none;
    }
    .hideThisPart {
      display: block;
    }
    .hiddenBorder {
      border: none;
    }
    .borderBottom {
      border-bottom: none;
    }
    .cardboxShadow {
      border: 1px solid transparent !important;
      color: var(--card-text-color);
    }
    .circlerChart {
      display: none;
    }
  }
`;

const AssessmentReport = () => {
  const { getListQuery, getDetails } = useApiQueries();
  useLangTranslation({
    menu: ['MyHealth'],
    sub_menu: {
      MyHealth: ['Results'],
    },
  });
  const { t } = useTranslation();
  const router = useRouter();
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const isTablet = useMediaQuery(SCREEN_SOLUTION.TABLET);
  const { matchedTitlesMap } = NavbarMenuFilter();
  const [selectedTab, setSelectedTab] = useState<number>(7);
  const [isFirstEffectCompleted, setIsFirstEffectCompleted] = useState(false);
  const [assessmentDateList, setAssessmentDateList] = useState([]);
  const [assessmentReportList, setAssessmentReportList] =
    useState<any[]>(EMPTY_ARRAY);
  const [screeningReportList, setScreeningReportList] =
    useState<any[]>(EMPTY_ARRAY);
  const [resultStatus, setResultStatus] = useState<number>(1);
  const [displayresult, setdisplayresult] = useState<number>(1);
  const [expanded, setExpanded] = useState<string | false>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [date, setDate] = useState('');
  const {
    assSettingListLoading,
    assSettingListError,
    assSettingListData,
    hraListData,
    hraListLoading,
    hraListError,
    ehatabListLoading,
    ehatabListError,
    ehatabListData,
  } = useSelector((state: RootState) => state.healthData);
  const [dateLoading, setDateLoading] = useState<boolean>(false);
  const [isGlobalLoading, setIsGlobalLoading] = useState(true);
  const getData = async (
    status?: number,
    selectedDate?: string,
    bioId?: number
  ) => {
    setLoading(true);
    try {
      const params: Params = {
        user_id: user?.id,
        assess_date: selectedDate || undefined,
        org_id: user?.org_id,
        status: status || 0,
      };
      if (!selectedDate) {
        params.bio_id = bioId;
      }

      const response = await getListQuery(
        '/health-assessment/assessments/results',
        params
      );
      if (response?.data?.success === 1) {
        if (response?.data?.data?.status === 0) {
          setResultStatus(0);
          router.push('/my-health/assessment');
          return;
        }
        if (response?.data?.data?.display_result === 0) {
          setdisplayresult(0);
          return;
        }
        if (response?.data?.data?.status !== 0) {
          setLoading(false);
        }
        setAssessmentReportList(response?.data?.data?.assessment_results);
        setScreeningReportList(response?.data?.data?.screening_results);
      }
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    resultStatus === 0 && router.push('/my-health/assessment');
  }, [resultStatus]);

  const getDateList = async (status?: number) => {
    setDateLoading(true);
    try {
      const dataResponse = await getListQuery(
        '/health-assessment/assessments/results-date',
        {
          status: status,
          user_id: user?.id,
        }
      );

      if (dataResponse?.data?.success === 1) {
        setDateLoading(false);

        setAssessmentDateList(dataResponse?.data?.data);
      }
    } catch (error) {
      setDateLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    const loadAssessmentSettings = async () => {
      if (_isEmpty(assSettingListData) && user?.org_id) {
        await dispatch(getAssesmentSettings(getListQuery, user.org_id));
      }
      setIsFirstEffectCompleted(true);
    };
    loadAssessmentSettings();
  }, []);

  useEffect(() => {
    if (!isFirstEffectCompleted) return;

    const loadAssessmentData = async () => {
      setIsGlobalLoading(true);

      try {
        if (!_isEmpty(assSettingListData)) {
          const { status } = assSettingListData;

          if (status !== 1 && _isEmpty(hraListData)) {
            await dispatch(fetchHraList(getListQuery, user.id));
          }

          if (status === 1 && _isEmpty(ehatabListData)) {
            await dispatch(getEhaTabsList(getListQuery, user.org_id));
          }

          if (_isEmpty(screeningReportList)) {
            await getData(status);
          }
        } else {
          if (_isEmpty(hraListData)) {
            await dispatch(fetchHraList(getListQuery, user.id));
          }

          if (_isEmpty(screeningReportList)) {
            await getData(assSettingListData?.status);
          }
        }
      } catch (err) {
        console.error('Error loading assessment data:', err);
      } finally {
        setIsGlobalLoading(false);
        setIsFirstEffectCompleted(false);
      }
    };

    loadAssessmentData();
  }, [isFirstEffectCompleted]);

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
  const formik = useFormik({
    initialValues: {
      asses: { asses: '', id: NaN, created: '' },
    },
    onSubmit: (values: any) => {
      // Handle form submission logic here
    },
  });

  useEffect(() => {
    const assesValue = formik.values.asses;

    const date = assesValue?.asses || assesValue?.created || '';
    const id = assesValue?.id || NaN;
    setDate(date);

    if (date !== '' && !isInvalidNumber(id)) {
      getData(assSettingListData?.status, date, id);
    }
  }, [formik.values]);

  const handleAssessmentChange = (pagination: string, newQuestionId?: any) => {
    if (newQuestionId?.id) {
      setSelectedTab(newQuestionId?.id);
      if (newQuestionId?.id === 1) return router.push(`/my-health/assessment`);
      router.push(`/my-health/assessment?questionId=${newQuestionId?.id}`);
      return;
    }
  };

  return (
    <UserContainer pageTitle={'Assessment Results'} plugin={'Hra'}>
      <ModuleNameTitle
        title={t(
          `Results_${user?.org_id}`,
          matchedTitlesMap['Results'] || 'Results'
        )}
      />
      {isGlobalLoading
        ? NULL
        : assSettingListData?.status === 1 &&
          displayresult === 1 && (
            <CustomCardStyled
              radius='0px'
              p='0px'
              backgroundColor='transparent'
              mb={0.5}
            >
              <Box className='hideThisPart'>
                <Grid
                  container
                  spacing={2}
                  alignItems='center'
                  mb={{
                    xs: 2,
                    sm: 2,
                    md: 3,
                  }}
                >
                  {/* LEFT SIDE */}
                  <Grid
                    size={{
                      xs: 12,
                      sm: 12,
                      md: 8.2,
                    }}
                  >
                    <InfoModalCard
                      title={assSettingListData?.result_top_decscription}
                      description={
                        assSettingListData?.result_bottom_decscription
                      }
                      isResultPage={true}
                    />
                  </Grid>

                  {/* RIGHT SIDE — Dropdown + Print */}

                  <Grid
                    size={{
                      xs: 12,
                      sm: 12,
                      md: 3.8,
                    }}
                    gap='12px'
                    height='100%'
                  >
                    <CardStyled
                      boxShadow='none'
                      p='12px'
                      height='100%'
                      mb={0.5}
                    >
                      <FilterComponent
                        dateLoading={dateLoading}
                        assessmentDateList={assessmentDateList}
                        formik={formik}
                        getDateList={getDateList}
                        assSettingListData={assSettingListData}
                      />
                    </CardStyled>
                  </Grid>
                </Grid>
              </Box>
            </CustomCardStyled>
          )}
      <CustomCardStyled
        radius='0px'
        p='0px'
        className='removePadding'
        backgroundColor='transparent'
      >
        <Box
        // padding='1.25rem'
        // bgcolor='var(--card-background-color)'
        // borderRadius='12px'
        >
          <Box>
            <Box className='displaythispart'>
              {(assSettingListData?.status === 0 ||
                !assSettingListData?.status) && (
                <Box mb={14}>
                  {_map(hraListData, (list: any, index: number) => (
                    <List key={index}>
                      <Stack direction='row' gap={0.8}>
                        <Typography
                          fontSize='1rem'
                          fontWeight={500}
                          color='#000'
                        >
                          {index + 1 < 10 ? `0${index + 1}` : index + 1}
                        </Typography>
                        <Typography
                          fontSize='1rem'
                          fontWeight={500}
                          color='#000'
                        >
                          {list?.title}
                        </Typography>
                      </Stack>
                    </List>
                  ))}
                </Box>
              )}
              {date && (
                <Typography
                  fontSize='1.25rem'
                  fontWeight={500}
                  color='var(--table-text-color)'
                  mb={3}
                  textAlign='end'
                >
                  {t('Selected Date:')}{' '}
                  {getDateFormat(date, DATE_FORMATE.MMM_D_YYYY)}
                </Typography>
              )}
            </Box>
            {assSettingListData?.status === 1 && displayresult === 1 && (
              <Box className='displaythispart' mb={3} sx={{ color: '#000' }}>
                <RenderHTMLText
                  color='#000'
                  text={assSettingListData?.result_top_decscription}
                />
                <RenderHTMLText
                  color='#000'
                  text={assSettingListData?.result_bottom_decscription}
                />
              </Box>
            )}
          </Box>

          {isGlobalLoading || (loading && resultStatus === 0) ? (
            <CardStyled>
              <Skeleton variant='rounded' width='100%' height={60} />
              <Box mt={3}>
                <ZomoLoadingScreen />
              </Box>
            </CardStyled>
          ) : (
            <>
              <Stack
                direction={isMobile || isTablet ? 'column' : 'row'}
                spacing={isMobile || isTablet ? 0 : 3}
                className='removePadding'
              >
                {/* Sidebar Tabs */}
                <Box display={isMobile || isTablet ? 'none' : 'flex'}>
                  {assSettingListData?.status !== 1 && displayresult === 1 && (
                    <Stack
                      sx={{ width: isMobile || isTablet ? '100%' : '24rem' }}
                      className='hideThisPart'
                    >
                      <CardStyled width='100%' height='100%' boxShadow='none'>
                        <TabsComponent
                          handleAssessmentChange={handleAssessmentChange}
                          selectedTab={selectedTab}
                          listing={hraListData}
                        />
                      </CardStyled>
                    </Stack>
                  )}
                </Box>

                <Box flex={1}>
                  <CardStyled p={isMobile || isTablet ? '14px' : '24px'} mb={1}>
                    {((_isEmpty(assessmentReportList) &&
                      _isEmpty(screeningReportList)) ||
                      displayresult === 0) &&
                    !loading ? (
                      <CardStyled>
                        <Box
                          display='flex'
                          justifyContent='center'
                          alignItems='center'
                          height='auto'
                          flexDirection='column'
                        >
                          <NoDataFoundSvg line1='No Report' line2='Found' />
                        </Box>
                      </CardStyled>
                    ) : (
                      <>
                        <Box className='hideThisPart'>
                          {assSettingListData?.status !== 1 && (
                            <Grid container spacing={0} alignItems='center'>
                              {/* LEFT SIDE */}
                              <Grid
                                size={{
                                  xs: 12,
                                  sm: 6,
                                  md: 8,
                                }}
                              ></Grid>
                              <Grid
                                size={{
                                  xs: 12,
                                  sm: 6,
                                  md: 4,
                                }}
                              >
                                <CardStyled
                                  boxShadow='none'
                                  p='0px'
                                  height='100%'
                                  mb={16}
                                  radius={0.5}
                                >
                                  <FilterComponent
                                    dateLoading={dateLoading}
                                    assessmentDateList={assessmentDateList}
                                    formik={formik}
                                    getDateList={getDateList}
                                    assSettingListData={assSettingListData}
                                  />
                                </CardStyled>
                              </Grid>
                            </Grid>
                          )}
                        </Box>
                        <ResultContentWrapper
                          loading={loading}
                          assessmentReportList={assessmentReportList}
                          screeningReportList={screeningReportList}
                          assSettingListData={assSettingListData}
                        />
                      </>
                    )}
                  </CardStyled>
                </Box>
              </Stack>
            </>
          )}
        </Box>
      </CustomCardStyled>
    </UserContainer>
  );
};

export default AssessmentReport;
