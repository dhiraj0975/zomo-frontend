'use client';
// Libraries
import React, { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import _reverse from 'lodash/reverse';
import _orderBy from 'lodash/orderBy';
import _isEmpty from 'lodash/isEmpty';
import _find from 'lodash/find';

// Material-UI Components
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

// Common Components
import Button from '@/components/Button';
import CardStyled from '@/components/Card';
import EventsPopups from './event-popup';
import IconButtonStyled from '@/components/IconButton';
import ModalStyled from '@/components/Modal';
import { getMyUserEventData } from '@/redux/slices/commonSlice';
import { dispatch, RootState, useSelector } from '@/redux/store';

// Images
import { CalendarSvg, LocationSvg } from '@/images/module';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_FIELD,
  NULL,
} from '@common/constants/defaults';

// Contexts
import useLangTranslation from '@/contexts/useLangTranslation';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';

// Next.js
import { useRouter, useSearchParams } from 'next/navigation';
import { useApiQueries } from '@/api';
import { useServerToast } from '@/utils/serverError';
import ViewMore from '@/components/ViewMore';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Link from 'next/link';
import UserContainer from '@/components/Container/userContainer';
import { useTranslation } from '@/contexts/LangContext';
import useAuth from '@/contexts/useAuth';
import { getSingularPluralLabel } from '@common/helpers/defaults';

const textStyles: any = {
  variant: 'caption',
  fontFamily: 'unset',
  fontWeight: 400,
  color: 'var(--icon-default-color)',
};

const SkeletonLoader = () => {
  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12 }}>
        <Skeleton variant='rectangular' width={150} height={20} />
      </Grid>
      {_map([...Array(4)], (_, index) => (
        <Grid size={{ xs: 12, sm: 12, md: 6 }} key={index}>
          <Skeleton
            variant='rectangular'
            width={'100%'}
            height={20}
            sx={{ minHeight: '127px', borderRadius: '10px' }}
          />
        </Grid>
      ))}
    </Grid>
  );
};

const GetButtonText = (event: any) => {
  if (event?.joinType === 1) {
    return 'Join';
  } else if (event?.joinType === 2) {
    return 'Going';
  } else if (event?.joinType === 3) {
    return 'Registration Closed';
  } else if (event?.joinType === 4) {
    return 'Registration Full';
  } else {
    return '';
  }
};

const EventModule = () => {
  const { getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['Events'],
    sub_menu: {
      Events: ['Events', 'Category'],
    },
  });
  const { t } = useTranslation();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const eventId: any = searchParams.get('eventId');
  const [open, setOpen] = useState(false);
  const [width, setWidth] = useState(550);
  const { matchedTitlesMap } = NavbarMenuFilter();
  const serverErrorToast = useServerToast();
  const [buttonLoading, setbuttonLoading] = useState<any>(false);
  const [monthApiData, setMonthApiData] = useState<any>([]);
  const [selectedEventData, setSelectedEventData] = useState<any>([]);
  const [eventButtonName, setEventButtonName] = useState('');

  const InfoRow = ({ icon: Icon, title, text }: any) => (
    <Stack direction={'row'} gap={0.5} mt={0.3} flexWrap='wrap'>
      <Typography
        {...textStyles}
        fontWeight={500}
        color='var(--theme-color)'
        whiteSpace={'nowrap'}
        minWidth={{ xs: '70px', md: '85px' }}
      >
        {t(title)} :
      </Typography>
      <Typography {...textStyles} sx={{ wordBreak: 'break-word', flex: 1 }}>
        {typeof text === 'string' ? text : text}
      </Typography>
    </Stack>
  );

  const { userEventLoading, userEventData, userEventError } = useSelector(
    (state: RootState) => state.commonSlice
  );
  useEffect(() => {
    _isEmpty(userEventData) &&
      !userEventError &&
      dispatch(getMyUserEventData(getListQuery));
  }, []);

  useEffect(() => {
    if (_isEmpty(userEventData) && userEventError)
      serverErrorToast(userEventError);
  }, [userEventData, userEventError, userEventLoading, serverErrorToast]);
  const DataLength = userEventData?.total_events;

  const [disabledButtons] = useState<{
    [key: number]: boolean;
  }>({});

  const handlePopupOpenBtn = async (event: any, buttonName?: any) => {
    if (event?.event_type === 2) {
      await getListQuery('events/external-links-user/create', {
        event_id: event?.id,
        user_id: user?.id,
      });
      return window.open(event?.external_link, '_blank');
    }
    setSelectedEventData(event);
    setEventButtonName(GetButtonText(event));
    if (
      event?.event_type === 0 &&
      (GetButtonText(event) === 'Join' ||
        (GetButtonText(event) === 'Going' && event?.signup_more_time == 2))
    ) {
      try {
        setbuttonLoading((prev: any) => ({
          ...prev,
          [event?.id]: true,
        }));
        const payLoad = {
          id: event?.id,
          multipleSet: event?.multipleSet,
        };
        const monthListRespo = await getListQuery(
          '/events/event/fetch-month',
          payLoad
        );
        if (monthListRespo?.data?.success === 1) {
          setbuttonLoading(false);
          setOpen(true);
          setMonthApiData(monthListRespo?.data?.data);
        } else {
          setbuttonLoading(false);
        }
      } catch (error) {
        setbuttonLoading(false);
      }
    } else {
      setOpen(true);
    }
  };

  const onClose = () => {
    setbuttonLoading(false);
    setOpen(false);
  };

  useEffect(() => {
    // find eventId in the userEventData
    if (eventId && userEventData) {
      const event = _find(
        userEventData?.finalEventList,
        (event: { id: number }) => Number(event.id) === Number(eventId)
      );
      if (event) {
        let eventButtonName = '';
        if (event?.joinStatus) {
          eventButtonName = GetButtonText(event);
        } else if (event?.signup_more_time === 2) {
          eventButtonName = 'Join';
        }
        handlePopupOpenBtn(event, eventButtonName);
      }
    }
  }, [eventId, userEventData]);

  return (
    <UserContainer pageTitle={'Events'} plugin={'Events'}>
      <ModalStyled open={open} width={width}>
        <EventsPopups
          close={onClose}
          eventButtonName={eventButtonName}
          mainloading={loading || userEventLoading}
          monthList={monthApiData}
          eventDetails={selectedEventData}
          refreshList={() => dispatch(getMyUserEventData(getListQuery))}
          handlePopupOpen={handlePopupOpenBtn}
          goingPopupOpen={handlePopupOpenBtn}
        />
      </ModalStyled>

      <CardStyled
        ModelTitle={t(
          `Events_${user?.org_id}`,
          matchedTitlesMap['Events'] || 'Events'
        )}
        marginTop='24'
        minHeight={'500px'}
      >
        {loading || userEventLoading ? (
          SkeletonLoader()
        ) : (
          <Fragment>
            <Typography
              variant='h3'
              fontWeight={500}
              color='var(--module-card-light-text-color)'
              mt={0.5}
            >
              {getSingularPluralLabel(
                DataLength,
                t('Events'),
                t('Event'),
                true
              )}
            </Typography>
            <Grid container spacing={{ xs: 2, sm: 3, md: 3 }} marginTop={3}>
              {DataLength <= 0 || userEventData === null ? (
                <Grid size={{ xs: 12 }}>
                  <Typography
                    variant='body1'
                    fontWeight={400}
                    color='var(--module-card-light-text-color)'
                    textAlign='center'
                    mt={0.5}
                  >
                    {t('No Events Found')}
                  </Typography>
                </Grid>
              ) : (
                _map(userEventData?.finalEventList, (allEvent, index) => {
                  return (
                    <Grid size={{ xs: 12, sm: 12, md: 6 }} key={allEvent?.id}>
                      <CardStyled
                        boxShadow='none'
                        backgroundColor='var(--module-card-back-color)'
                        mb='0'
                        height='100%'
                        width='100%'
                        className={`eventId=${allEvent?.id}`}
                      >
                        <Stack
                          direction={{ xs: 'column', sm: 'row' }}
                          justifyContent='space-between'
                          height={'100%'}
                          gap={1.75}
                        >
                          <Stack>
                            {!allEvent?.joinType &&
                            allEvent?.event_type === 1 ? (
                              <Box
                                onClick={() => {
                                  handlePopupOpenBtn(
                                    allEvent,
                                    allEvent?.joinStatus
                                  );
                                }}
                                sx={{ cursor: 'pointer' }}
                              >
                                <Typography
                                  variant='h4'
                                  fontWeight={500}
                                  mb={'8px'}
                                  lineHeight={'24px'}
                                  style={{ wordBreak: 'break-word' }}
                                  color='var(--primary-button-background-color)'
                                >
                                  {allEvent?.event_name ||
                                    allEvent?.category_name}
                                </Typography>
                              </Box>
                            ) : allEvent?.event_type === 2 &&
                              allEvent?.external_link &&
                              allEvent?.joinType !== 1 &&
                              allEvent?.joinType !== 3 &&
                              allEvent?.joinType !== 4 ? (
                              <Link
                                href={allEvent?.external_link}
                                target='_blank'
                              >
                                <Typography
                                  variant='h4'
                                  fontWeight={500}
                                  mb={'8px'}
                                  lineHeight={'24px'}
                                  style={{ wordBreak: 'break-word' }}
                                  color='var(--link-color)'
                                >
                                  {allEvent?.event_name ||
                                    allEvent?.category_name}
                                </Typography>
                              </Link>
                            ) : (
                              <Typography
                                variant='h4'
                                fontWeight={500}
                                mb={'8px'}
                                style={{ wordBreak: 'break-word' }}
                                lineHeight={'24px'}
                              >
                                {allEvent?.event_name ||
                                  allEvent?.category_name}
                              </Typography>
                            )}
                            {allEvent?.event_city && allEvent?.event_state ? (
                              <InfoRow
                                icon={LocationSvg}
                                title='Location'
                                text={
                                  <ViewMore
                                    description={`${allEvent?.event_address} ${allEvent?.event_city}, ${allEvent?.event_state}`}
                                    maxChar={85}
                                    title='Location'
                                    sx={{
                                      color: 'var(--icon-default-color)',
                                    }}
                                  />
                                }
                              />
                            ) : (
                              NULL
                            )}
                            {allEvent?.dis_start_date &&
                            allEvent?.dis_end_date ? (
                              <InfoRow
                                icon={CalendarSvg}
                                title='Event Date'
                                text={`${allEvent?.dis_start_date} - ${
                                  allEvent?.dis_end_date
                                } (${
                                  allEvent?.timezone?.timezone_value ||
                                  EMPTY_FIELD
                                })`}
                              />
                            ) : (
                              NULL
                            )}
                            {allEvent?.dis_user_start_date &&
                            allEvent?.dis_user_end_date ? (
                              <InfoRow
                                icon={CalendarSvg}
                                title='Your Date'
                                text={`${allEvent?.dis_user_start_date} - ${
                                  allEvent?.dis_user_end_date
                                } (${
                                  allEvent?.user_timezone?.timezone_value ||
                                  EMPTY_FIELD
                                })`}
                              />
                            ) : (
                              NULL
                            )}
                          </Stack>
                          {allEvent?.joinType ? (
                            <Stack alignItems={'end'}>
                              <Button
                                className={`event-button eventId=${allEvent?.id}`}
                                type={BUTTON_TYPE.SUBMIT}
                                id={allEvent?.id}
                                loading={buttonLoading[allEvent?.id]}
                                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                                text={allEvent?.joinStatus}
                                disabled={
                                  disabledButtons[allEvent?.id] ||
                                  allEvent?.joinType === 3 ||
                                  allEvent?.joinType === 4
                                }
                                width='170px'
                                onClick={() => {
                                  handlePopupOpenBtn(
                                    allEvent,
                                    allEvent?.joinStatus
                                  );
                                }}
                              />
                            </Stack>
                          ) : allEvent?.category_name ? (
                            <Stack alignItems={'end'}>
                              <Button
                                className={`event-button eventId=${allEvent?.id}`}
                                type={BUTTON_TYPE.BUTTON}
                                id={allEvent?.id}
                                loading={loading}
                                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                                text='View More'
                                disabled={disabledButtons[allEvent?.id]}
                                width='170px'
                                onClick={(e: any) => {
                                  router.push(
                                    // `/events/category?category_id=${allEvent?.id}&created_by_user_id=${allEvent?.created_by}`
                                    `/events/category?category_id=${allEvent?.id}`
                                  );
                                }}
                              />
                            </Stack>
                          ) : (
                            NULL
                          )}
                        </Stack>
                      </CardStyled>
                    </Grid>
                  );
                })
              )}
            </Grid>
          </Fragment>
        )}
      </CardStyled>
    </UserContainer>
  );
};

export default EventModule;
