'use client';

// React
import { Fragment, useEffect, useState } from 'react';

// MUI Components
import styled from '@emotion/styled';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import Grid from '@mui/material/Grid';
import EventIcon from '@mui/icons-material/Event';
import Box from '@mui/material/Box';

// Next.js
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';

// Lodash
import _map from 'lodash/map';
import _size from 'lodash/size';
import _isEmpty from 'lodash/isEmpty';

// Contexts and Hooks
import { useTranslation } from '@/contexts/LangContext';
import useLangTranslation from '@/contexts/useLangTranslation';
import useAuth from '@/contexts/useAuth';
import { useApiQueries } from '@/api';
import { useServerToast } from '@/utils/serverError';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import { RootState, useSelector } from '@/redux/store';

// Components
import CardStyled from '@/components/Card';
import ChipStyled from '@/components/Chip';
import Button from '@/components/Button';
import ProgressBar from '@/components/ProgressBar';
import ViewMore from '@/components/ViewMore';
import FallbackImage from '@/components/FallBackImage/FallBackImg';
import Blocks from '../blockes';
import { PlanDetailLoader } from './PlanLoader';
import UserContainer from '@/components/Container/userContainer';

// Constants and Assets
import { BUTTON_TYPE, NULL, SCREEN_SOLUTION } from '@common/constants/defaults';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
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
const ViewPan = () => {
  const { getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['MyPlan', 'Trackers'],
    sub_menu: {
      MyPlan: ['MyPlan', 'PlanLabel'],
      Trackers: ['Nutrition'],
    },
  });
  const { t } = useTranslation();
  const { user } = useAuth();
  const { matchedTitlesMap } = NavbarMenuFilter();

  const params = useParams<{
    id: string;
  }>();
  const id = params?.id ? parseInt(params?.id) : NULL;

  const serverErrorToast = useServerToast();
  const [Plansdatas, setPlansdatas] = useState<any>([]);
  const [plantext, setplantext] = useState('');
  const [planCompletion, setPlanCompletion] = useState<any>('');
  const [loading, setloading] = useState(false);
  const [listingError, setListingError] = useState<any>(false);
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const isTablet = useMediaQuery(SCREEN_SOLUTION.TABLET);
  const router = useRouter();
  const { activitiesVisible } = useSelector((state: RootState) => state.myplan);
  const getplans = async () => {
    setloading(true);
    try {
      const response = await getListQuery('/my-plan/assign-plan/plan', {
        plan_order: user?.company?.setting?.plan_order,
        plan_ids: Number(id),
        flag_status: String(1),
      });
      if (response?.data?.success === 1) {
        setPlansdatas(response?.data?.data?.data);
        setplantext(response?.data?.data?.plan_text);
        setPlanCompletion(response?.data?.data?.plan_completion);
      } else {
        setListingError(true);
        setloading(false);
      }
      setloading(false);
    } catch (error) {
      setListingError(true);
      setloading(false);
      serverErrorToast(error);
    }
  };

  useEffect(() => {
    getplans();
  }, []);

  return (
    <UserContainer pageTitle={'My Plans'} plugin={'Myplan'}>
      <CardStyled
        ModelTitle={t(
          `Plans_${user?.org_id}`,
          matchedTitlesMap['Plans'] || 'My Plans'
        )}
        IncardTitle={activitiesVisible ? 'My Plans' : undefined}
      >
        {loading ? (
          <PlanDetailLoader />
        ) : (
          <Fragment>
            {!Plansdatas || listingError || Plansdatas[0]?.jup === null ? (
              <Grid size={{ xs: 12 }} textAlign='center' mt={10}>
                <NoDataFoundSvg
                  line1='You Don’t Have'
                  line2='Access to this'
                  line4='Contact Admin'
                />
              </Grid>
            ) : (
              <Fragment>
                {activitiesVisible && (
                  <Box mt={2}>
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
                  </Box>
                )}
                <Grid
                  container
                  mt={!_isEmpty(plantext) || !_isEmpty(planCompletion) ? 0 : 2}
                >
                  {_map(Plansdatas, (blockItem, index) => (
                    <Grid size={{ xs: 12 }} key={index}>
                      <CardStyled
                        width='100%'
                        height='100%'
                        mb={'0px'}
                        p={!activitiesVisible ? '0px' : '1.5rem'}
                        boxShadow='none'
                        radius={!isMobile ? '12px' : '0px'}
                        border={
                          activitiesVisible ? '1px solid #E5E5E5' : 'none'
                        }
                        backgroundColor='var(--card-background-color)'
                      >
                        {activitiesVisible && (
                          <Grid
                            container
                            position='relative'
                            spacing={{ xs: 1, md: 2 }}
                          >
                            <Grid size={{ xs: isMobile ? 2 : 1.3 }}>
                              <StyledPlanImage
                                src={blockItem?.icon}
                                alt='Plan'
                                width={149}
                                height={149}
                                fallbackSrcSize={{ width: 149, height: 149 }}
                              />
                            </Grid>
                            {isMobile && (
                              <Grid
                                size={10}
                                display='flex'
                                alignItems='center'
                              >
                                <Typography
                                  variant='h4'
                                  fontWeight={600}
                                  mb={1}
                                  color='var(--card-text-color)'
                                >
                                  {blockItem?.name}
                                </Typography>
                              </Grid>
                            )}
                            <Grid
                              size={{ xs: isMobile ? 12 : 10.7 }}
                              display='flex'
                              flexDirection='column'
                              alignItems='flex-start'
                              justifyContent='center'
                              gap={{ xs: 1, md: 1.75 }}
                            >
                              {!isMobile && (
                                <Fragment>
                                  <Stack position='absolute' right={0} top={0}>
                                    <Button
                                      type={BUTTON_TYPE.SUBMIT}
                                      text='Go Back to View Other My Plans'
                                      width={119}
                                      mb={14}
                                      onClick={() => router.push(`/plans`)}
                                    />
                                  </Stack>

                                  <Typography
                                    variant='h4'
                                    fontWeight={600}
                                    color='var(--card-text-color)'
                                  >
                                    {blockItem?.name}
                                  </Typography>
                                </Fragment>
                              )}

                              {blockItem?.description !== '' && (
                                <Stack width={isMobile ? '100%' : '70%'}>
                                  <ViewMore
                                    description={blockItem?.description}
                                    title={blockItem?.name}
                                    maxChar={isMobile ? 200 : 150}
                                    fontsize={'1rem'}
                                    weight={400}
                                  />
                                </Stack>
                              )}

                              {blockItem?.jup && (
                                <Fragment>
                                  <Stack
                                    direction={isMobile ? 'column' : 'row'}
                                    gap={0.5}
                                    mb={isMobile ? 1 : 0}
                                  >
                                    <ChipStyled
                                      label={blockItem?.plan_label}
                                      className={
                                        blockItem?.jup?.progress >= 100
                                          ? 'completed'
                                          : 'optional'
                                      }
                                      width={isMobile ? 'max-content' : 'auto'}
                                    />
                                    {blockItem?.plan_msg && (
                                      <ChipStyled
                                        label={blockItem?.plan_msg}
                                        className={
                                          blockItem?.jup?.progress >= 100
                                            ? 'completed'
                                            : 'optional'
                                        }
                                        transform='none'
                                        lineheight={isMobile ? 1.5 : 1}
                                        textalign={isMobile ? 'left' : 'center'}
                                      />
                                    )}
                                  </Stack>

                                  <Grid size={{ xs: 12 }}>
                                    <ProgressBar
                                      leftText={
                                        blockItem?.plan_dates && (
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
                                              {blockItem?.plan_dates}
                                            </Typography>
                                          </Stack>
                                        )
                                      }
                                      rightText={
                                        !isMobile &&
                                        `${blockItem?.jup?.progress}% ${t(
                                          'Completed'
                                        )}`
                                      }
                                      trColor={
                                        // blockItem?.jup?.progress >= 100
                                        //   ? 'var(--success-text-color)'
                                        //   : 'var(--primary-button-background-color)'
                                        'var(--progress-bar-color)'
                                      }
                                      backgroundColor={
                                        // blockItem?.jup?.progress >= 100
                                        //   ? 'var(--success-text-color)'
                                        //   : 'var(--primary-button-background-color)'
                                        'var(--progress-bar-color)'
                                      }
                                      bottomRightText={
                                        isMobile &&
                                        `${blockItem?.jup?.progress}% ${t(
                                          'Completed'
                                        )}`
                                      }
                                      progress={blockItem?.jup?.progress}
                                      trSize={'1rem'}
                                    />
                                  </Grid>
                                </Fragment>
                              )}
                              {isMobile && (
                                <Stack>
                                  <Button
                                    type={BUTTON_TYPE.SUBMIT}
                                    text='Go Back to View Other My Plans'
                                    width={119}
                                    mt={14}
                                    onClick={() => router.push(`/plans`)}
                                  />
                                </Stack>
                              )}
                            </Grid>
                          </Grid>
                        )}

                        {!_isEmpty(blockItem?.mb) ? (
                          _map(blockItem?.mb, (blockItems, idx) => (
                            <Blocks
                              key={idx}
                              params={params}
                              index={idx}
                              id={blockItem?.id}
                              getplans={getplans}
                              blockItem={{
                                map: blockItem?.map,
                                imageSrc: blockItems?.icon,
                                BlockTitle: blockItems?.name,
                                BlockDescription: blockItems?.description,
                                chipLabel: blockItems?.chipLabel,
                                completed: blockItems?.completed,
                                planLable: blockItems?.plan_label,
                                planMsg: blockItems?.plan_msg,
                                planDates: blockItems?.plan_dates,
                                progress: blockItems?.BlockTotalActivityper,
                                activities: blockItems?.ma,
                              }}
                            />
                          ))
                        ) : (
                          <Grid size={{ xs: 12 }} textAlign='center' mt={10}>
                            <NoDataFoundSvg
                              line1='Block Not'
                              line2='Available'
                            />
                          </Grid>
                        )}
                      </CardStyled>
                    </Grid>
                  ))}
                </Grid>
              </Fragment>
            )}
          </Fragment>
        )}
      </CardStyled>
    </UserContainer>
  );
};

export default ViewPan;
