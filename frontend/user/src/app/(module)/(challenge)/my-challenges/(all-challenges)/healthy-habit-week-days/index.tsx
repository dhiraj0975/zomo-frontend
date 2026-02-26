'use client';

// React and Material-UI Imports
import { Fragment, useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';

// Utility Libraries
import _map from 'lodash/map';
import _trim from 'lodash/trim';

// Custom Components
import CardStyled from '@/components/Card';
import ChallengesHeader from '../../components/ChallengesHeader';
import ProgressBar from '@/components/ProgressBar';
import Tabs from '@/components/Tabs';
import RenderHTMLText from '@/components/HTMLText';
import Image from 'next/image';
import RenderWeekFields from './components/renderWeekFields';

// Context and Hooks
import { useTranslation } from '@/contexts/LangContext';
import { useErrorToast, useServerToast } from '@/utils/serverError';

// Common Styles
import Typography from '@mui/material/Typography';

// API
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import ActivityCard from './components/ActivityCard';
import useMediaQuery from '@mui/material/useMediaQuery';
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import { getSingularPluralLabel } from '@common/helpers/defaults';

const H_HealthyHabitWeekDaysChallenge = ({ data, refreshList }: any) => {
  const { addUpdateQuery } = useApiQueries();
  const chData = data?.data;
  const { t } = useTranslation();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const [activeTab, setActiveTab] = useState(0);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [activeTabData, setActiveTabData] = useState<any>({});
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);
  const [flipLoading, setFlipLoading] = useState(false);
  const successToast = useErrorToast('success');
  const [mockFlipStatus, setMockFlipStatus] = useState<any>({});
  const [mockCompleteStatus, setMockCompleteStatus] = useState<any>({});
  const fieldDisable = data?.challengeDetails?.challengeStatus !== 1;

  useEffect(() => {
    setFlipLoading(false);
    const selectedTabData = _map(chData?.all, (item: any) => item)[activeTab];
    setActiveTabData(selectedTabData);
  }, [activeTab, chData]);
  const { user } = useAuth();

  const handleTabChange = (index: any) => {
    setActiveTab(index);
  };

  const handleFlip = async (dayData: any) => {
    if (dayData?.side === 'front') {
      try {
        setFlipLoading(true);
        const flipResponse: any = await addUpdateQuery(
          '/challenge/days-users/update',
          {
            linkstatus: 1,
            id: dayData?.day?.id,
            schedule_id: dayData?.day?.schedule_id,
            user_id: user?.id,
            org_id: user?.org_id,
          },
          'put'
        );
        if (flipResponse?.data?.success === 1) {
          refreshList();
          setFlipLoading(false);
          setFlippedCards((prev) =>
            prev.includes(dayData?.day?.id)
              ? prev.filter((id) => id !== dayData?.day?.id)
              : [...prev, dayData?.day?.id]
          );
          setMockFlipStatus((prevStatus: any) => ({
            ...prevStatus,
            [dayData?.day?.id]: prevStatus[dayData?.day?.id] === 1 ? 0 : 1,
          }));
        } else {
          setFlipLoading(false);
          serverErrorToast(flipResponse?.data?.message);
        }
      } catch (error) {
        setFlipLoading(false);
        serverErrorToast(error);
      }
    } else {
      setFlipLoading(false);
      setFlippedCards((prev) =>
        prev.includes(dayData?.day?.id)
          ? prev.filter((id) => id !== dayData?.day?.id)
          : [...prev, dayData?.day?.id]
      );
    }
  };

  return (
    <Fragment>
      {!data ? (
        <CardStyled mb={2}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: 'auto',
              flexDirection: 'column',
            }}
          >
            <NoDataFoundSvg
              line1={t('No Challenge Data')}
              line2={t('Available')}
            />
          </Box>
        </CardStyled>
      ) : (
        <Fragment>
          <ChallengesHeader data={data} />
          <Grid container spacing={2} mb={3}>
            <Grid size={{ xs: 12 }}>
              <CardStyled IncardTitle='My Progress' height='auto' mb='0px'>
                <Box mt={3}>
                  <ProgressBar
                    progress={chData?.progress}
                    bottomLeftText={
                      activeTabData?.days &&
                      data?.sc?.hide_history === 1 &&
                      `(${t('Complete any')} ${getSingularPluralLabel(
                        chData?.numberofday,
                        t('activities'),
                        t('activity'),
                        true
                      )} ${t('each week')})`
                    }
                    bottomRightText={
                      data?.sc?.is_all_activities === 1
                        ? `${t(`You've completed`)} ${
                            chData?.totalcompactivities || 0
                          } ${t('out of')} ${
                            chData?.totalweekactivities || 0
                          } total activities`
                        : // : `${t(`You've completed`)} 1 ${t('out of')} 3 ${t('weeks')}`
                          `${t(`You've completed`)} ${
                            chData?.totaladdedweekcomp || 0
                          } ${t('out of')} ${chData?.totaladdedweek || 0} ${t(
                            'weeks'
                          )}`
                    }
                    brWeight={500}
                    brSize={18}
                    blWeight={500}
                    blSize={18}
                    height={'12px'}
                  />
                </Box>
              </CardStyled>
            </Grid>
            <Grid size={{ xs: 12 }}>
              <CardStyled
                IncardTitle={activeTabData?.days && 'My Weekly Progress'}
                height='auto'
                mb='0px'
                pt={!activeTabData?.days ? 0 : 24}
              >
                <Tabs
                  indicator
                  mt='24px'
                  list={_map(chData?.all, 'weeks_tabmanual')}
                  activeTab={activeTab}
                  handleTabChange={(value: any) => handleTabChange(value)}
                  fullBorderBottom='1px solid var(--border-color-light)'
                  alignItems='center'
                  Justifycontent='center'
                />

                {activeTabData && (
                  <Fragment>
                    <Box
                      mb={3}
                      mt={3}
                      sx={{
                        padding: '20px',
                        borderRadius: '12px',
                        backgroundColor: 'var(--module-card-back-color)',
                        flexDirection:
                          data?.ch?.bio_challenge_type === '' &&
                          data?.sc?.is_hide_weeklabel === 1
                            ? 'row'
                            : 'column',
                        display: {
                          xs: 'block',
                          md:
                            data?.ch?.bio_challenge_type === '' &&
                            data?.sc?.is_hide_weeklabel === 1
                              ? 'flex'
                              : 'block',
                        },
                        alignItems: {
                          xs: '',
                          md: data?.sc?.is_hide_weeklabel === 1 ? 'center' : '',
                        },
                      }}
                    >
                      <Stack
                        direction={{
                          xs: 'column',
                          sm: 'column',
                          md: 'row',
                          lg: 'row',
                        }}
                        gap={1.75}
                        mb={3}
                        sx={{
                          width:
                            data?.ch?.bio_challenge_type === '' &&
                            data?.sc?.is_hide_weeklabel === 1
                              ? 'auto'
                              : '100%',
                          alignItems: {
                            xs: 'center',
                            md:
                              data?.sc?.is_hide_weeklabel === 1
                                ? 'center'
                                : 'flex-start',
                          },
                        }}
                      >
                        {(data?.sc?.is_hide_weeklabel !== 1 ||
                          data?.sc?.is_all_activities === 1) &&
                          activeTabData?.weeks?.logofile &&
                          activeTabData?.weeks?.logofile !== '' && (
                            <Box>
                              <Image
                                src={activeTabData?.weeks?.logofile}
                                alt='Logo'
                                width={160}
                                height={160}
                                style={{
                                  minWidth: '160px',
                                  height: '160px',
                                  objectFit: 'fill',
                                }}
                                loading='lazy'
                              />
                            </Box>
                          )}
                        <Stack gap={1.75} width={'100%'}>
                          {data?.ch?.bio_challenge_type === '' &&
                            data?.sc?.is_hide_weeklabel !== 1 &&
                            activeTabData?.weeks_manual_activity &&
                            activeTabData?.weeks_manual_activity != '' && (
                              <Typography
                                fontWeight={500}
                                textAlign={{ xs: 'center', md: 'left' }}
                              >
                                {activeTabData?.weeks_manual_activity}
                              </Typography>
                            )}
                          {data?.ch?.bio_challenge_type === '' &&
                            data?.sc?.is_hide_weeklabel !== 1 &&
                            activeTabData?.weeks_manual_desc &&
                            activeTabData?.weeks_manual_desc !== '' && (
                              <RenderHTMLText
                                sx={{
                                  color: 'var(--body-text-color)',
                                  textAlign: { xs: 'center', md: 'left' },
                                }}
                                text={activeTabData?.weeks_manual_desc}
                              />
                            )}
                          <RenderWeekFields
                            fieldDisable={fieldDisable}
                            section={activeTabData}
                            data={data}
                            loading={loading}
                            setMockCompleteStatus={setMockCompleteStatus}
                            mockFlipStatus={mockFlipStatus}
                            refreshList={refreshList}
                          />
                        </Stack>
                      </Stack>
                      {activeTabData?.days && (
                        <ProgressBar
                          progress={
                            (activeTabData?.weekdaystotalcomp * 100) /
                            activeTabData?.weekdaystotal
                          }
                          bottomLeftText={
                            data?.sc?.hide_comment === 1 &&
                            `(${t('Complete any')} ${getSingularPluralLabel(
                              activeTabData?.Total,
                              t('activities'),
                              t('activity'),
                              true
                            )} ${t('each week')})`
                          }
                          bottomRightText={`${t(`You've completed`)} ${
                            activeTabData?.weekdaystotalcomp ?? 0
                          }  ${t('out of')} ${
                            activeTabData?.weekdaystotal ?? 0
                          } ${
                            data?.ch?.bio_challenge_type ===
                              'Healthy_habit_activity_layout' ||
                            data?.sc?.is_all_activities === 1
                              ? data?.sc?.is_nolimit === 0
                                ? t('days')
                                : t('activities for this week')
                              : data?.sc?.is_nolimit === 0
                              ? t('days')
                              : t('activities')
                          }`}
                          brWeight={500}
                          brSize={'1rem'}
                          blWeight={500}
                          blSize={'1rem'}
                          height={isMobile ? '5px' : '12px'}
                        />
                      )}
                    </Box>
                    <Grid container spacing={3}>
                      {_map(activeTabData?.days, (card, idx) => {
                        return (
                          <Grid
                            size={{ xs: 12, sm: 6, md: 6, lg: 4 }}
                            key={card?.id}
                          >
                            <ActivityCard
                              fieldDisable={fieldDisable}
                              key={card?.id}
                              day={card}
                              section={activeTabData}
                              data={data}
                              index={idx}
                              flippedCards={flippedCards}
                              mockCompleteStatus={mockCompleteStatus}
                              mockFlipStatus={mockFlipStatus}
                              handleFlip={handleFlip}
                              refreshList={refreshList}
                              disableCard={(id) =>
                                setFlippedCards((prev) =>
                                  prev.filter((cardId) => cardId !== id)
                                )
                              }
                            />
                          </Grid>
                        );
                      })}
                    </Grid>
                  </Fragment>
                )}
              </CardStyled>
            </Grid>
          </Grid>
        </Fragment>
      )}
    </Fragment>
  );
};

export default H_HealthyHabitWeekDaysChallenge;
