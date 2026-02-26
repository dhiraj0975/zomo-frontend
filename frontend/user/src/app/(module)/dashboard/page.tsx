'use client';

import { Fragment, useEffect, useState } from 'react';
import useAuth from '@/contexts/useAuth';
import { dispatch, RootState, useSelector } from '@/redux/store';
import _includes from 'lodash/includes';

import {
  campaignCurrentPoints,
  getDashboardData,
  getMyPlansData,
  getPaticipationSummaryDashData,
  getQuickLinksData,
  getSupportData,
  getTodo,
  getTopLeaderBoard,
  getupcommingData,
  getWidgetStatusData,
  getBiometricresultData,
} from '@/redux/slices/dashboardSlice';
import Grid from '@mui/material/Grid';
import DashboardImages from './Dashboard_craousel/DashboardImages';
import WidgetCards from './widgets/cards';
import MyPlans from './widgets/MyPlans/MyPlans';
import ParticipationSummary from './widgets/ParticipationSummary/ParticipationSummary';
import QuickLinks from './widgets/QuickLinks/QuickLinks';
import UpcomingActivities from './widgets/UpcomingActivities/UpcomingActivities';
import Support from './widgets/Support/Support';
import { useServerToast } from '@/utils/serverError';
import useLangTranslation from '@/contexts/useLangTranslation';

import _map from 'lodash/map';
import _some from 'lodash/some';
import _include from 'lodash/includes';
import _isEmpty from 'lodash/isEmpty';
import ToolBar from '@/components/ToolBar/ToolBar';

import GlobalModel from '@/components/Modal/GlobalModel';
import {
  getLoginPopupStatus,
  getLoginResponse,
  getUserMeta,
} from '@/utils/localStorage';
import SpouseEmailUpdate from '@/components/GlobalPopupModel/spouseEmailUpdate';
import ChangeUsernamePassword from '@/components/GlobalPopupModel/ChangeUsernamePassword';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import ChangePassword from '@/components/GlobalPopupModel/changePassword';
import CardStyled from '@/components/Card';
import {
  setAllPopupHandler,
  setLoginPopupFlag,
} from '@/redux/slices/commonSlice';
import useIntersectionObserver from '@/utils/useIntersectionObserver';
import UsersListing from './widgets/ParticipationSummary/UsersListing';
import { fetchMyChallengeList } from '@/redux/slices/userSlices/myChallengeSlice';
import _compact from 'lodash/compact';
import ChallengWidgetPage from './challengWidgetPage';
import Link from 'next/link';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import FallBackImg from '@/components/FallBackImage/FallBackImg';
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import _find from 'lodash/find';
import { useApiQueries } from '@/api';
import CurrentPoint from './widgets/CurrentPoint/CurrentPoint';
import { useTranslation } from '@/contexts/LangContext';
import Biometricresult from './widgets/Biometricresult/Biometricresult';

const Dashboard = () => {
  const { getListQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  useLangTranslation({
    menu: ['Dashboard'],
    sub_menu: {
      Dashboard: [
        'ParticipationSummary',
        'CurrentPoints',
        'UpcomingActivities',
        'SpouseRegistration',
        'ChallengeProgress',
        'QuickLinks',
        'HealthyBiometricsProgram',
        'Supports',
        'MyPlans',
        'Profile',
      ],
    },
  });
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const isTablet = useMediaQuery(SCREEN_SOLUTION.TABLET);
  const { user, logout } = useAuth();
  const userData = getLoginResponse();
  const userMeta = getUserMeta();
  const { t } = useTranslation();
  const { dataManagerList } = NavbarMenuFilter();
  const loginPopupStatus = getLoginPopupStatus();
  const [leaderPopup, setLeaderPopup] = useState(false);
  const [showShpousePopup, setshowShpousePopup] = useState(false);
  const [userPassChangesPopup, setUserPassChangesPopup] = useState(false);
  const [firstLoginPopup, setFirstLoginPopup] = useState(false);
  const [calledSections, setCalledSections] = useState<string[]>([]);
  const [showAssessmentLink, setShowAssessmentLink] = useState(false);
  const { pluginData: activePlugins } = useSelector(
    (state: RootState) => state.UserPlugin,
  );
  const { companySettings } = useSelector(
    (state: RootState) => state.commonSlice,
  );

  const ImageStyle = {
    width: '100%',
    height: 'auto',
    minHeight: isMobile ? '250px' : 'auto',
    maxHeight: '33.4375rem !important',
    objectFit: 'cover',
  };

  useEffect(() => {
    const shouldShowLink = shouldShowAssessmentLink(
      dataManagerList,
      activePlugins,
      companySettings,
    );
    setShowAssessmentLink(shouldShowLink);
  }, [dataManagerList, activePlugins, companySettings]);

  const {
    dashboarLoading,
    dashboardmessage,
    dashboarddata,
    supportisLoading,
    supportError,
    supportData,
    quicklinkisLoading,
    quicklinkmessage,
    quicklinklist,
    upcommingLoading,
    upcommingmessage,
    upcomminglist,
    participationSummaryDashLoading,
    participationSummaryDashMessage,
    participationSummaryDashData,
    myPlansLoading,
    myPlansMessage,
    myPlansData,
    widgetStatusLoading,
    widgetStatusData,
    widgetStatusMessage,
    pointLeaderBoard,
    campaignCurrentPointsData,
    campaignCurrentPointsLoading,
    topLeaderBoardData,
    biometricResultLoading,
    biometricResultMessage,
    biometricResultData,
  } = useSelector((state: RootState) => state.dashboardReducer);

  const { myChallengeData } = useSelector(
    (state: RootState) => state.myChallenge,
  );

  useEffect(() => {
    if (!userData) return;

    if (userData.editEmailSpaouse === 1) {
      setshowShpousePopup(true);
      dispatch(setLoginPopupFlag(true));
    } else if (userData.first_login_by) {
      setFirstLoginPopup(true);
      dispatch(setLoginPopupFlag(true));
    } else if (userData.editEmailPassword === 1) {
      setUserPassChangesPopup(true);
      dispatch(setLoginPopupFlag(true));
    } else {
      dispatch(setAllPopupHandler(true));
    }
  }, [
    userData?.editEmailPassword,
    userData?.editEmailSpaouse,
    userData?.first_login_by,
  ]);

  // handle widget status
  useEffect(() => {
    if (_isEmpty(widgetStatusData) && !widgetStatusLoading) {
      dispatch(getWidgetStatusData(getListQuery));
    }
  }, []);

  useEffect(() => {
    if (_isEmpty(dashboarddata) && !dashboarLoading) {
      dispatch(getDashboardData(getListQuery, user?.org_id));
    }
  }, []);

  useEffect(() => {
    if (_isEmpty(dashboarddata) && dashboardmessage)
      serverErrorToast(dashboardmessage);

    if (_isEmpty(quicklinklist) && quicklinkmessage)
      serverErrorToast(quicklinkmessage);

    if (_isEmpty(supportData) && supportError) {
      serverErrorToast(supportError);
    }
    if (_isEmpty(upcomminglist) && upcommingmessage) {
      serverErrorToast(upcommingmessage);
    }
    if (
      _isEmpty(participationSummaryDashData) &&
      participationSummaryDashMessage
    ) {
      serverErrorToast(participationSummaryDashMessage);
    }
    if (_isEmpty(myPlansData) && myPlansMessage) {
      serverErrorToast(myPlansMessage);
    }
    if (_isEmpty(widgetStatusData) && widgetStatusMessage) {
      serverErrorToast(widgetStatusMessage);
    }
    if (_isEmpty(biometricResultData) && biometricResultMessage) {
      serverErrorToast(biometricResultMessage);
    }
  }, [
    dashboardmessage,
    dashboarddata,
    quicklinkmessage,
    quicklinklist,
    supportError,
    supportData,
    upcommingmessage,
    upcomminglist,
    participationSummaryDashMessage,
    participationSummaryDashData,
    myPlansMessage,
    myPlansData,
    widgetStatusLoading,
    widgetStatusData,
    widgetStatusMessage,
    biometricResultData,
    biometricResultMessage,
  ]);

  const handleBillboardClick = async (
    slide: any,
    index: number,
    isBillboardClick?: boolean,
  ) => {
    try {
      await getListQuery('/company/dashboard/click', {
        type: isBillboardClick ? 0 : index + 1,
        ref_id: slide?.id ? slide?.id : index + 1,
        source: 0,
        user_id: user?.id,
        org_id: user?.org_id,
      });
    } catch (error) {
      serverErrorToast(error);
    }
  };

  const shouldShowAssessmentLink = (
    dataManagerList: any,
    activePlugins: any,
    companySettings: any,
  ) => {
    return (
      (_isEmpty(dataManagerList) &&
        _include(activePlugins, 'Hra') &&
        Number(companySettings?.hide_assessment) === 0) ||
      (!_isEmpty(dataManagerList) &&
        _some(
          dataManagerList,
          (menuItem) =>
            menuItem?.Mainmenuname === 'My Health' &&
            _some(
              menuItem?.Submenus,
              (submenu) =>
                submenu?.Submenuname === 'Assessment' &&
                submenu?.Submenuhideshow === '1',
            ),
        ))
    );
  };

  const handleAPICall = (id: string) => {
    if (!calledSections.includes(id)) {
      setCalledSections((prev) => [...prev, id]);

      // Handle API calls based on section ID
      switch (id) {
        case 'img-section':
          break;

        case 'participation-section':
          if (_includes(activePlugins, 'Incentive') && !loginPopupStatus) {
            if (
              _isEmpty(participationSummaryDashData) &&
              !participationSummaryDashLoading &&
              widgetStatusData?.participationsummary === '1'
            ) {
              dispatch(
                getPaticipationSummaryDashData(getListQuery, {
                  company_id: user?.org_id,
                  call_from: 1,
                }),
              );
            }
          }
          break;

        case 'Biometricresult-section':
          if (
            _includes(activePlugins, 'Biometricresult') &&
            !loginPopupStatus
          ) {
            if (_isEmpty(biometricResultData) && !biometricResultLoading) {
              dispatch(
                getBiometricresultData(getListQuery, {
                  user_id: user?.id,
                  org_id: user?.org_id,
                }),
              );
            }
          }
          break;

        case 'Biometricresult-section':
          if (
            _includes(activePlugins, 'Biometricresult') &&
            !loginPopupStatus
          ) {
            if (_isEmpty(biometricResultData) && !biometricResultLoading) {
              dispatch(
                getBiometricresultData(getListQuery, {
                  user_id: user?.id,
                  org_id: user?.org_id,
                }),
              );
            }
          }
          break;
        case 'currentpoint-section':
          if (_includes(activePlugins, 'Incentive') && !loginPopupStatus) {
            if (
              _isEmpty(campaignCurrentPointsData) &&
              !campaignCurrentPointsLoading &&
              widgetStatusData?.currentpoint === '1'
            ) {
              dispatch(
                campaignCurrentPoints(getListQuery, {
                  company_id: user?.org_id,
                  call_from: 12,
                }),
              );
              if (
                _includes(activePlugins, 'Incentive') &&
                _isEmpty(topLeaderBoardData) &&
                widgetStatusData?.PointsLeaderboard === '1'
              ) {
                dispatch(getTopLeaderBoard(getListQuery, user?.org_id));
              }
            }
          }
          break;

        case 'plan-section':
          if (!loginPopupStatus) {
            if (_isEmpty(myPlansData) && widgetStatusData?.Myplan === '1') {
              dispatch(
                getMyPlansData(getListQuery, {
                  request_type: 1,
                  plan_order: user?.company?.setting?.plan_order,
                }),
              );
            }
          }
          break;

        case 'upcomming-section':
          if (!loginPopupStatus) {
            if (
              _isEmpty(upcomminglist) &&
              widgetStatusData?.upcomingactivities === '1'
            ) {
              dispatch(getupcommingData(getListQuery, user?.org_id));
            }
          }
          break;

        case 'challenge-section':
          if (!loginPopupStatus) {
            if (
              _isEmpty(myChallengeData) &&
              widgetStatusData?.challengeprogress === '1'
            ) {
              dispatch(
                fetchMyChallengeList(getListQuery, {
                  user_id: user?.id,
                  org_id: user?.org_id,
                }),
              );
            }
          }
          break;

        case 'end-section':
          if (!loginPopupStatus) {
            if (
              _isEmpty(quicklinklist) &&
              widgetStatusData?.quicklinks === '1'
            ) {
              dispatch(getQuickLinksData(getListQuery, user?.org_id, user?.id));
            }
            if (_isEmpty(supportData) && widgetStatusData?.supports === '1') {
              dispatch(getSupportData(getListQuery, user?.org_id));
            }
            dispatch(getTodo());
          }
          break;

        default:
          break;
      }
    }
  };

  useEffect(() => {
    if (
      !_isEmpty(widgetStatusData) &&
      widgetStatusData?.PointsLeaderboard === '1'
    ) {
      localStorage.setItem('pointsLeaderboardPopupStatus', '1');
    } else {
      localStorage.setItem('pointsLeaderboardPopupStatus', '0');
    }
  }, [widgetStatusData]);

  const observedSections = [
    'img-section',
    'participation-section',
    'Biometricresult-section',
    'plan-section',
    'upcomming-section',
    'challenge-section',
    'end-section',
    'currentpoint-section',
  ];

  useIntersectionObserver(
    !_isEmpty(activePlugins) ? observedSections : [],
    { root: null, rootMargin: '0px', threshold: 0.2 },
    handleAPICall,
  );

  const myChallengeIds = _compact(
    _map(Array(myChallengeData?.length), (item, index) => {
      return myChallengeData[index]?.challengeDetails?.challenge_id;
    }),
  );

  const renderReorderWigets = _map(widgetStatusData, (item, key) => {
    const renderReording = (key: string) => {
      switch (key) {
        case 'participationsummary':
          return (
            <Grid size={{ md: 12 }} id='participation-section'>
              {loginPopupStatus || widgetStatusLoading ? (
                <Skeleton
                  sx={{ marginBottom: '24px', borderRadius: '20px' }}
                  variant='rectangular'
                  width={'100%'}
                  height={338}
                />
              ) : (
                widgetStatusData?.participationsummary === '1' && (
                  <ParticipationSummary
                    data={participationSummaryDashData}
                    setPopupOpen={() => setLeaderPopup(true)}
                    widgetLoading={participationSummaryDashLoading}
                    leaderBoardShow={widgetStatusData?.PointsLeaderboard}
                  />
                )
              )}
            </Grid>
          );
        case 'currentpoint':
          return (
            <Grid size={{ md: 12 }} id='currentpoint-section'>
              {loginPopupStatus || widgetStatusLoading ? (
                <Skeleton
                  sx={{ marginBottom: '24px', borderRadius: '20px' }}
                  variant='rectangular'
                  width={'100%'}
                  height={338}
                />
              ) : (
                widgetStatusData?.currentpoint === '1' && (
                  <CurrentPoint
                  // data={participationSummaryDashData}
                  // setPopupOpen={() => setLeaderPopup(true)}
                  // widgetLoading={participationSummaryDashLoading}
                  />
                )
              )}
            </Grid>
          );
        case 'upcomingactivities':
          return (
            <Grid size={{ xs: 12, md: 12 }} id='upcomming-section'>
              {loginPopupStatus || widgetStatusLoading ? (
                <Skeleton
                  sx={{ marginBottom: '24px', borderRadius: '20px' }}
                  variant='rectangular'
                  width={'100%'}
                  height={338}
                />
              ) : (
                widgetStatusData?.upcomingactivities === '1' && (
                  <UpcomingActivities
                    data={upcomminglist?.upcomingActivitys}
                    mainLoading={upcommingLoading}
                  />
                )
              )}
            </Grid>
          );
        case 'Myplan':
          return (
            <Grid size={{ xs: 12 }} id='plan-section'>
              {loginPopupStatus || widgetStatusLoading ? (
                <Skeleton
                  sx={{ marginBottom: '24px', borderRadius: '20px' }}
                  variant='rectangular'
                  width={'100%'}
                  height={338}
                />
              ) : (
                widgetStatusData?.Myplan === '1' && (
                  <MyPlans widgetLoading={myPlansLoading} data={myPlansData} />
                )
              )}
            </Grid>
          );

        case 'challengeprogress':
          return (
            widgetStatusData?.challengeprogress === '1' && (
              <Fragment>
                <CardStyled
                  id='challenge-section'
                  width='100%'
                  height='100%'
                  display={
                    myChallengeData?.length === 1 ? 'none !important' : ''
                  }
                >
                  <ToolBar
                    currentTitle='Challenge Progress'
                    href='/join-challenges'
                    mb={'0px'}
                    isViewall={!_isEmpty(myChallengeData) ? true : false}
                    customName={
                      !_isEmpty(myChallengeData) ? 'View Challenges' : ''
                    }
                  />
                  {myChallengeData?.length === 0 ? (
                    <Stack>
                      <Typography
                        fontSize='1rem'
                        fontWeight={400}
                        color='var(--module-card-light-text-color)'
                        textAlign='center'
                      >
                        {t('No Challenge Found')}
                      </Typography>
                    </Stack>
                  ) : (
                    ''
                  )}
                </CardStyled>
                {myChallengeData?.length === 0 ? (
                  <Fragment></Fragment>
                ) : (
                  <ChallengWidgetPage myChallengeIds={myChallengeIds} />
                )}
              </Fragment>
            )
          );
        case 'quicklinks':
          return (
            <Grid size={{ xs: 12, md: 12 }} id='end-section'>
              {loginPopupStatus || widgetStatusLoading ? (
                <Skeleton
                  sx={{ marginBottom: '24px', borderRadius: '20px' }}
                  variant='rectangular'
                  height={'305px'}
                  width={'100%'}
                />
              ) : (
                widgetStatusData?.quicklinks === '1' && (
                  <QuickLinks
                    data={quicklinklist}
                    mainLoading={quicklinkisLoading}
                  />
                )
              )}
            </Grid>
          );
        case 'supports':
          return (
            <Grid size={{ xs: 12, md: 12 }} id='end-section'>
              {loginPopupStatus || widgetStatusLoading ? (
                <Skeleton
                  sx={{ marginBottom: '24px', borderRadius: '20px' }}
                  variant='rectangular'
                  height={'305px'}
                  width={'100%'}
                />
              ) : (
                widgetStatusData?.supports === '1' && (
                  <Support data={supportData} mainLoading={supportisLoading} />
                )
              )}
            </Grid>
          );
        default:
          return null;
      }
    };
    return <Fragment key={key}>{renderReording(key)}</Fragment>;
  });

  return (
    <Fragment>
      <GlobalModel
        openModal={leaderPopup}
        toggle={() => setLeaderPopup(false)}
        title='Top Leaderboards'
        closeButton={true}
      >
        {_map(pointLeaderBoard, (item: any, index: any) => {
          const position =
            index + 1 === 1 ? '1st' : index + 1 === 2 ? '2nd' : '3rd';
          return <UsersListing data={item} position={position} key={index} />;
        })}
      </GlobalModel>
      <GlobalModel openModal={showShpousePopup}>
        <SpouseEmailUpdate
          close={() => {
            userData?.editEmailSpaouseRequired === 1
              ? (logout(userMeta?.user_meta?.email), setshowShpousePopup(false))
              : setshowShpousePopup(false);
          }}
          closePopup={() => setshowShpousePopup(false)}
          isReqired={userData?.editEmailSpaouseRequired}
        />
      </GlobalModel>
      <GlobalModel openModal={firstLoginPopup}>
        <ChangePassword
          close={() => logout(userMeta?.user_meta?.email)}
          popupClose={() => setFirstLoginPopup(false)}
        />
      </GlobalModel>
      <GlobalModel openModal={userPassChangesPopup}>
        <ChangeUsernamePassword
          close={() => logout(userMeta?.user_meta?.email)}
          popupClose={() => setUserPassChangesPopup(false)}
          userData={userData}
        />
      </GlobalModel>

      {/* dashboard-images-section */}
      {loginPopupStatus || dashboarLoading ? (
        <Skeleton
          sx={{
            marginBottom: '24px',
            borderRadius: '20px',
            height: { xs: 250, md: 535 },
          }}
          variant='rectangular'
          width={'100%'}
        />
      ) : dashboarddata &&
        (dashboarddata?.data?.company?.companySetting?.img_option === 1 ||
          dashboarddata?.data?.company?.companySetting?.img_option === 3) ? (
        <DashboardImages
          data={dashboarddata?.data?.companiesDashboard}
          seconddata={dashboarddata?.data?.company?.companySetting}
          showAssessmentLink={showAssessmentLink}
          handleBillboardClick={handleBillboardClick}
        />
      ) : (
        dashboarddata?.data?.company?.companySetting?.img_option === 0 && (
          <Box
            sx={{
              display: 'flex',
              position: 'relative',
              marginBottom: { xs: '16px', md: '24px' },
              overflow: 'hidden',
              borderRadius: { xs: '8px', md: '18px' },
            }}
            className='slider-container'
          >
            <Box className='slides activeImg'>
              <Link
                href={'/my-health/assessment'}
                target='_blank'
                className='display-flex'
                onClick={() =>
                  handleBillboardClick(
                    _find(
                      dashboarddata?.data?.companiesDashboard,
                      (o) => o?.type === 0 || o?.type === '0',
                    ),
                    0,
                  )
                }
              >
                <FallBackImg
                  height={535}
                  width={1600}
                  src='/images/stockimages/Bilboard_default.png'
                  fallbackSrcSize={{ width: 1600, height: 535 }}
                  alt={`Slide image`}
                  sx={ImageStyle}
                />
              </Link>
            </Box>
          </Box>
        )
      )}

      {/* widget-card-section */}
      <Grid container columnSpacing={isTablet ? 1.75 : 3} id='img-section'>
        {loginPopupStatus || dashboarLoading ? (
          <Skeleton
            sx={{ marginBottom: '24px', borderRadius: '20px' }}
            variant='rectangular'
            width={'100%'}
            height={156}
          />
        ) : dashboarddata &&
          (dashboarddata?.data?.company?.companySetting?.img_option === 2 ||
            dashboarddata?.data?.company?.companySetting?.img_option === 3) ? (
          <Grid size={{ xs: 12, md: 12 }}>
            <WidgetCards
              data={dashboarddata?.data?.companies4Dashboard}
              handleBillboardClick={handleBillboardClick}
            />
          </Grid>
        ) : null}
      </Grid>

      {/* //Biometricresult */}
      {_includes(activePlugins, 'Biometricresult') && (
        <Box id='Biometricresult-section'>
          {loginPopupStatus || biometricResultLoading ? (
            <Skeleton
              sx={{ marginBottom: '24px', borderRadius: '20px' }}
              variant='rectangular'
              width='100%'
              height={338}
            />
          ) : (
            !_isEmpty(biometricResultData) && (
              <Biometricresult
                widgetLoading={biometricResultLoading}
                data={biometricResultData}
              />
            )
          )}
        </Box>
      )}

      {renderReorderWigets}
    </Fragment>
  );
};

export default Dashboard;
