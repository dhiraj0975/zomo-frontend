'use client';

// React
import { Fragment, useEffect, useState } from 'react';

// MUI Components
import styled from '@emotion/styled';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import Grid from '@mui/material/Grid';
import EventIcon from '@mui/icons-material/Event';

// Lodash Utilities
import _join from 'lodash/join';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import _filter from 'lodash/filter';
import _some from 'lodash/some';
import _throttle from 'lodash/throttle';

// Next.js
import { useRouter } from 'next/navigation';

// Custom Components
import Button from '@/components/Button';
import CardStyled from '@/components/Card';
import ChipStyled from '@/components/Chip';
import ProgressBar from '@/components/ProgressBar';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import ViewMore from '@/components/ViewMore';
import FallbackImage from '@/components/FallBackImage/FallBackImg';
import UserContainer from '@/components/Container/userContainer';
import { PlanLoader } from './[id]/PlanLoader';

// Contexts & Hooks
import useAuth from '@/contexts/useAuth';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useTranslation } from '@/contexts/LangContext';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';

// Constants & Assets
import { BUTTON_TYPE, NULL, SCREEN_SOLUTION } from '@common/constants/defaults';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import Box from '@mui/material/Box';
const StyledPlanImage = styled(FallbackImage)`
  border-radius: 12px;
  width: 100%;
  max-width: 9.375rem;
  height: auto;
  max-height: 9.375rem;
`;
const StyledEventIcon = styled(EventIcon)`
  font-size: 1.125rem;
`;
const PlansModule = () => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['MyPlan'],
    sub_menu: {
      MyPlan: ['MyPlan', 'PlanLabel'],
    },
  });
  const { user } = useAuth();
  const router = useRouter();
  const { t } = useTranslation();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const padding = isMobile ? '10px' : '24px';
  const { matchedTitlesMap } = NavbarMenuFilter();
  const errorToast = useErrorToast('error');
  const serverErrorToast = useServerToast();
  const [Plansdatas, setPlansdatas] = useState<any>([]);
  const [completed, setCompleted] = useState(0);
  const [planIds, setPlanIds] = useState<any>();
  const [previousPlanIds, setPreviousPlanIds] = useState<any>([]);
  const [plantext, setplantext] = useState('');
  const [planCompletion, setPlanCompletion] = useState('');
  const [complation, setComplation] = useState('');
  const [loading, setloading] = useState(false);
  const [paginationLoading, setPaginationLoading] = useState(false);

  const getplans = async (isScroll?: boolean, plan_ids?: any) => {
    setloading(isScroll ? false : true);
    if (isScroll) {
      setPaginationLoading(true);
    }
    try {
      const params: {
        plan_order: number;
        plan_ids?: string[] | number[];
      } = {
        plan_order: user?.company?.setting?.plan_order,
      };

      if (plan_ids) {
        params.plan_ids = plan_ids;
      }

      const response = await getListQuery('/my-plan/assign-plan/plan', params);

      if (response?.data?.success === 1) {
        setloading(false);
        setPaginationLoading(false);
        setCompleted(1);
        setPlanIds(response?.data?.data.id);

        setplantext(response?.data?.data.plan_text);
        setPlanCompletion(response?.data?.data?.plan_completion);
        if (!plan_ids && !isScroll) {
          setComplation(response?.data?.data?.completion);
        }
        const planList = response?.data?.data?.data;

        setPlansdatas((prev: any[] = []) => {
          const uniquePlans = _filter(planList, (newPlan: any) => {
            return !_some(
              prev,
              (existingPlan: any) => existingPlan?.id === newPlan?.id
            );
          });
          if (isScroll) {
            return [...prev, ...uniquePlans];
          }
          return uniquePlans.length > 0 ? uniquePlans : prev;
        });
      } else {
        setloading(false);
        setPaginationLoading(false);
        errorToast(response?.data?.message || 'Something went wrong');
      }
    } catch (error) {
      setloading(false);
      setPaginationLoading(false);
      serverErrorToast(error);
    }
  };
  useEffect(() => {
    getplans();
  }, []);

  const handleScroll = _throttle(() => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    const scrollHeight = document.documentElement.scrollHeight;
    const clientHeight = window.innerHeight;

    if (planIds && planIds.length > 0) {
      if (scrollTop + clientHeight >= scrollHeight - 10 && !loading) {
        const joinedPlanIds = _join(
          _map(planIds, (id: { toString: () => any }) => id?.toString()),
          ','
        );

        // Check if current planIds are the same as previous ones
        if (
          JSON.stringify(planIds) !== JSON.stringify(previousPlanIds) &&
          completed === 1
        ) {
          getplans(true, joinedPlanIds);
          setPreviousPlanIds(planIds); // Update previousPlanIds to current
        } else {
          setPaginationLoading(false);
        }
      }
    } else {
      setPaginationLoading(false);
    }
  }, 300);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);
  const StartPlan = async ({ activity_id, plan_id }: any) => {
    try {
      const response = await addUpdateQuery('/my-plan/join-user-plan/create', {
        activity_id: activity_id,
        user_id: user?.id,
        org_id: user?.org_id,
        plan_id: plan_id,
      });
      if (response?.data?.success === 1) {
      }
    } catch (error) {
      serverErrorToast(error);
    }
  };

  return (
    <UserContainer pageTitle={'My Plans'} plugin={'Myplan'}>
      <CardStyled
        ModelTitle={t(
          `Plans_${user?.org_id}`,
          matchedTitlesMap['Plans'] || 'My Plans'
        )}
      >
        {loading ? (
          <Grid container spacing={3}>
            <Grid size={{ xs: 12 }}>
              <Skeleton variant='rectangular' width={150} height={20} />
            </Grid>
            {_map(new Array(2), (_, index) => (
              <PlanLoader key={index} />
            ))}
          </Grid>
        ) : !Plansdatas.length || Plansdatas === null ? (
          <Grid container flexDirection='column' alignContent='center' mt={10}>
            <NoDataFoundSvg line1='No My Plan' line2='Available' />
          </Grid>
        ) : (
          <Fragment>
            {!_isEmpty(plantext) && (
              <Typography variant='subtitle1' mb={2}>
                {t(plantext)}
              </Typography>
            )}
            {!_isEmpty(planCompletion) && (
              <Typography variant='subtitle1' mb={2}>
                {t(planCompletion)}
              </Typography>
            )}
            {!_isEmpty(complation) && (
              <Box
                p={2}
                borderRadius='8px'
                bgcolor='var(--success-text-color)'
                mb={2}
              >
                <Typography variant='subtitle1'>{t(complation)}</Typography>
              </Box>
            )}

            {Plansdatas && (
              <Grid spacing={3}>
                {_map(Plansdatas, (item, index) => (
                  <Grid size={{ xs: 12 }} key={index}>
                    <CardStyled
                      width='100%'
                      height='100%'
                      mb={24}
                      p={padding}
                      boxShadow='none'
                      border='1px solid #E5E5E5'
                      backgroundColor='var(--card-background-color)'
                    >
                      <Grid
                        container
                        position='relative'
                        spacing={{ xs: 1, md: 2 }}
                      >
                        <Grid size={{ xs: isMobile ? 2 : 1.3 }}>
                          <StyledPlanImage
                            src={`${item?.icon}?${Date.now()}`}
                            alt='Plan'
                            width={149}
                            height={149}
                            fallbackSrcSize={{ width: 149, height: 149 }}
                          />
                        </Grid>
                        {isMobile && (
                          <Grid size={10} display='flex' alignItems='center'>
                            <Typography
                              variant='h4'
                              fontWeight={600}
                              mb={1}
                              color='var(--card-text-color)'
                            >
                              {item?.name}
                            </Typography>
                          </Grid>
                        )}
                        <Grid
                          size={{ xs: isMobile ? 12 : 10.7 }}
                          display='flex'
                          flexDirection='column'
                          alignItems='flex-start'
                          justifyContent={
                            item?.description !== '' ? 'center' : 'flex-start'
                          }
                          gap={{ xs: 1, md: 1.75 }}
                        >
                          {!isMobile && (
                            <Fragment>
                              <Stack position='absolute' right={0} top={0}>
                                <Button
                                  type={BUTTON_TYPE.SUBMIT}
                                  text={item?.plan_button_text || ''}
                                  width={119}
                                  textTransform='none'
                                  onClick={() => {
                                    if (item?.jup === null) {
                                      // call the function to redirect to the plan page
                                      StartPlan({
                                        activity_id: item?.map?.activity_id,
                                        plan_id: item?.id,
                                      });
                                    }
                                    router.push(`/plans/${item?.id}`);
                                  }}
                                />
                              </Stack>

                              <Typography
                                variant='h4'
                                fontWeight={600}
                                color='var(--card-text-color)'
                              >
                                {item?.name}
                              </Typography>
                            </Fragment>
                          )}
                          {item?.description !== '' && (
                            <Stack width={isMobile ? '100%' : '70%'}>
                              <ViewMore
                                description={item?.description}
                                title={item?.name}
                                maxChar={isMobile ? 200 : 150}
                                fontsize={'1rem'}
                                weight={400}
                              />
                            </Stack>
                          )}
                          {item?.jup !== null && (
                            <Fragment>
                              <Stack
                                direction={isMobile ? 'column' : 'row'}
                                gap={0.5}
                                mb={isMobile ? 1 : 0}
                              >
                                <ChipStyled
                                  label={item?.plan_label}
                                  className={
                                    item?.jup !== null &&
                                    item?.jup?.progress >= 100
                                      ? 'completed'
                                      : 'optional'
                                  }
                                  width={isMobile ? 'max-content' : 'auto'}
                                />
                                {/* https://linear.app/zomo-health/issue/ZOMO-691/29-text-change-and-label-issue */}
                                {item?.jup !== null &&
                                  item?.jup?.progress !== 100 &&
                                  item?.plan_msg && (
                                    <ChipStyled
                                      label={item?.plan_msg}
                                      transform='none'
                                      className={'optional'}
                                      lineheight={isMobile ? 1.5 : 1}
                                      textalign={isMobile ? 'left' : 'center'}
                                    />
                                  )}
                              </Stack>

                              <Grid size={{ xs: 12 }}>
                                <ProgressBar
                                  leftText={
                                    <Fragment>
                                      {item?.plan_dates && (
                                        <Stack
                                          component='span'
                                          direction='row'
                                          alignItems='center'
                                          spacing={0.5}
                                        >
                                          <StyledEventIcon />
                                          <Typography
                                            component='span'
                                            fontWeight={400}
                                            fontSize='0.875rem'
                                          >
                                            {item?.plan_dates}
                                          </Typography>
                                        </Stack>
                                      )}
                                    </Fragment>
                                  }
                                  rightText={
                                    !isMobile &&
                                    `${item?.jup?.progress}% ${t('Completed')}`
                                  }
                                  trColor={
                                    // item?.jup !== null &&
                                    // item?.jup.progress >= 100
                                    //   ? 'var( --success-text-color)'
                                    //   : 'var(--primary-button-background-color)'
                                    'var(--progress-bar-color)'
                                  }
                                  backgroundColor={
                                    // item?.jup !== null &&
                                    // item?.jup.progress >= 100
                                    //   ? 'var( --success-text-color)'
                                    //   : 'var(--primary-button-background-color)'
                                    'var(--progress-bar-color)'
                                  }
                                  bottomRightText={
                                    isMobile &&
                                    `${item?.jup?.progress}% ${t('Completed')}`
                                  }
                                  progress={item?.jup?.progress}
                                  trSize={'1rem'}
                                />
                              </Grid>
                            </Fragment>
                          )}
                          {isMobile && (
                            <Stack>
                              <Button
                                type={BUTTON_TYPE.SUBMIT}
                                textTransform='none'
                                text={item?.plan_button_text || ''}
                                width={119}
                                mt={14}
                                effect='progress'
                                onClick={() => {
                                  if (item?.jup === null) {
                                    // call the function to redirect to the plan page
                                    StartPlan({
                                      activity_id: item?.map?.activity_id,
                                      plan_id: item?.id,
                                    });
                                  }
                                  router.push(`./plans/${item?.id}`);
                                }}
                              />
                            </Stack>
                          )}
                        </Grid>
                      </Grid>
                    </CardStyled>
                  </Grid>
                ))}
                {paginationLoading && (
                  <Grid container spacing={3}>
                    {_map(new Array(1), (_, index) => (
                      <PlanLoader key={index} />
                    ))}
                  </Grid>
                )}
              </Grid>
            )}
          </Fragment>
        )}
      </CardStyled>
    </UserContainer>
  );
};

export default PlansModule;
