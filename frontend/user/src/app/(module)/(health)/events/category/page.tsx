'use client';
// Libraries
import React, { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import _reverse from 'lodash/reverse';
import _orderBy from 'lodash/orderBy';
import * as yup from 'yup';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';

// Material-UI Components
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
// Common Components
import Button from '@/components/Button';
import CardStyled from '@/components/Card';
import ActionButton from '@/components/Table/actionButton';
import IconButtonStyled from '@/components/IconButton';
import SelectBox from '@/components/SelectBox';
import ModalStyled from '@/components/Modal';

// Styles
import { Form } from '@/styles/common';

// Images
import { BackSvg, CalendarSvg, LocationSvg } from '@/images/module';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
} from '@common/constants/defaults';

// Contexts
import useLangTranslation from '@/contexts/useLangTranslation';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';

// Next.js
import { useRouter, useSearchParams } from 'next/navigation';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import ViewMore from '@/components/ViewMore';
import EventsPopups from '../event-popup';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useFormik } from 'formik';
import UserContainer from '@/components/Container/userContainer';
import Link from 'next/link';
import { dispatch, RootState, useSelector } from '@/redux/store';
import { getUserEventCategoryData } from '@/redux/slices/commonSlice';
import DateRangeInput from '@/components/DateRange/DateRangeInput';
import { useTranslation } from '@/contexts/LangContext';
import useAuth from '@/contexts/useAuth';
import { EMPTY_FIELD } from '@common/constants/defaults';
import { getSingularPluralLabel } from '@common/helpers/defaults';
import moment from 'moment';
import NewDateRangeInput from '@/components/DateRange/newDateRangePicker';

const textStyles: any = {
  variant: 'caption',
  fontFamily: 'unset',
  fontWeight: 400,
  color: 'var(--icon-default-color)',
};

const SkeletonLoader = () => {
  return (
    <Grid container spacing={3} mt={3}>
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
const eventFilterList = [
  { name: 'This Week', value: '1', id: 1 },
  { name: 'Next Week', value: '2', id: 2 },
  { name: 'This Month', value: '3', id: 3 },
  { name: 'Next Month', value: '4', id: 4 },
  { name: 'Date Range', value: '5', id: 5 },
];

const Event_category_list = () => {
  const { getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['Events'],
    sub_menu: {
      Events: ['Events', 'Category'],
    },
  });
  const { t } = useTranslation();
  const { user } = useAuth();
  const tabsParams = useSearchParams();
  const category_id = tabsParams.get('category_id');
  // const created_by_user_id = tabsParams.get('created_by_user_id');
  const filter = tabsParams.get('filter');
  const startDate = tabsParams.get('from_date');
  const endDate = tabsParams.get('to_date');
  const eventId = tabsParams.get('eventId');
  const [loading, setLoading] = React.useState(false);
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [width, setWidth] = React.useState(550);
  const { matchedTitlesMap } = NavbarMenuFilter();
  const errorToast = useErrorToast('error');
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const [buttonLoading, setbuttonLoading] = useState<any>(false);
  const [monthApiData, setMonthApiData] = useState<any>([]);
  const [selectedEventData, setSelectedEventData] = useState<any>([]);
  const [showErrorMsg, setShowErrorMsg] = useState<any>([]);
  const [eventButtonName, setEventButtonName] = useState('');
  const [dateRangeShow, setDateRangeShow] = useState(
    filter === '5' ? true : false
  );
  const [filterWidth, setFilterWidth] = useState('250px');
  const [filterSeleted, setFilterSeleted] = useState('');
  const initialValues = {
    selectactivity: '',
    dateRange: {
      startDate: startDate,
      endDate: endDate,
    },
  };

  const payload = {
    category_id: category_id,
    // created_by_user_id: created_by_user_id,
    order: 'DESC',
    order_by: 'id',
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

  const {
    userEventCategoryLoading,
    userEventCategoryData,
    userEventCategoryError,
  } = useSelector((state: RootState) => state.commonSlice);

  useEffect(() => {
    if (!userEventCategoryLoading) {
      dispatch(getUserEventCategoryData(getListQuery, payload));
    } else if (filter !== NULL) {
      formik.submitForm();
    }
  }, []);

  useEffect(() => {
    if (_isEmpty(userEventCategoryData) && userEventCategoryError)
      serverErrorToast(userEventCategoryError);
  }, [
    userEventCategoryData,
    userEventCategoryError,
    userEventCategoryLoading,
    serverErrorToast,
  ]);
  const DataLength = userEventCategoryData?.total_events;

  const [disabledButtons] = useState<{
    [key: number]: boolean;
  }>({});

  const handlePopupOpenBtn = async (event: any, buttonName: any) => {
    if (event?.event_type === 2) {
      await getListQuery('events/external-links-user/create', {
        event_id: event?.id,
        user_id: user?.id,
      });
      window.open(event?.external_link, '_blank');
      return;
    }
    setSelectedEventData(event);
    setEventButtonName(GetButtonText(event));
    if (event?.event_type === 0 && GetButtonText(event) === 'Join') {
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

  const validationSchema = yup.object({
    selectactivity: yup.object().required('Select Activity is required'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values: any) => {
      router.push(
        `/events/category?category_id=${category_id}&filter=${
          values?.selectactivity?.value || ''
        }&from_date=${values?.dateRange?.startDate || ''}&to_date=${
          values?.dateRange?.endDate || ''
        } `
      );
      const payload = {
        is_filter: 1,
        filter_option: filter || values?.selectactivity?.value || '',
        from_date: values?.dateRange?.startDate || '',
        to_date: values?.dateRange?.endDate || '',
        category_id: category_id,
      };
      await dispatch(getUserEventCategoryData(getListQuery, payload));
      setLoading(true);
      try {
        setLoading(false);
      } catch (error) {
        setLoading(false);
        serverErrorToast(error);
      }
    },
  });

  const handleFilterChange = (e: any) => {
    setFilterSeleted(e?.value);
    router.push(
      `/events/category?category_id=${category_id}&filter=${e?.value}`
    );
    if (e?.value === '5') {
      setFilterWidth('180px');
      setDateRangeShow(true);
    } else {
      setDateRangeShow(false);
      setFilterWidth('250px');
    }
  };

  const handleClear = () => {
    router.push(`/events/category?category_id=${category_id}`);
    formik.setFieldValue('dateRange', '');
    formik.setFieldValue('selectactivity', '');
    setDateRangeShow(false);
    setFilterWidth('250px');
    dispatch(getUserEventCategoryData(getListQuery, payload));
    formik.resetForm();
  };
  const onClose = () => {
    setbuttonLoading(false);
    setOpen(false);
  };

  useEffect(() => {
    const unitSizeName = _find(
      eventFilterList,
      (list: any) => list?.value === filter
    );
    formik.setFieldValue('selectactivity', unitSizeName || '');
  }, [filter]);

  useEffect(() => {
    // find eventId in the userEventData
    if (eventId && userEventCategoryData) {
      const event = _find(
        userEventCategoryData?.finalEventList,
        (event: { id: number }) => Number(event.id) === Number(eventId)
      );
      if (event) {
        let eventButtonName = '';
        if (event?.joinStatus) {
          eventButtonName = event?.joinStatus;
        } else if (event?.signup_more_time === 2) {
          eventButtonName = 'Join';
        }
        handlePopupOpenBtn(event, eventButtonName);
      }
    }
  }, [eventId, userEventCategoryData]);

  useEffect(() => {
    if (filter !== '5') {
      formik.setFieldValue('dateRange', '');
    }
  }, [filter]);

  useEffect(() => {
    if (startDate && endDate) {
      formik.setFieldValue('dateRange', {
        startDate,
        endDate,
      });
    }
  }, [startDate, endDate]);

  return (
    <UserContainer pageTitle={'Events'} plugin={'Events'}>
      <ModalStyled open={open} width={width}>
        <EventsPopups
          close={onClose}
          eventButtonName={eventButtonName}
          mainloading={loading}
          monthList={monthApiData}
          eventDetails={selectedEventData}
          handlePopupOpen={handlePopupOpenBtn}
          refreshList={() => {
            dispatch(
              getUserEventCategoryData(getListQuery, {
                category_id: category_id,
                // created_by_user_id: created_by_user_id,
                order: 'DESC',
                order_by: 'id',
              })
            );
          }}
        />
      </ModalStyled>

      <CardStyled
        ModelTitle={
          <Fragment>
            <IconButtonStyled
              onClick={() => {
                router.push('/events');
              }}
              sx={{ mr: 1 }}
            >
              <BackSvg fillColor='var(--icon-opacity)' />
            </IconButtonStyled>
            {t(
              `Events_${user?.org_id}`,
              matchedTitlesMap['Events'] || 'Events'
            )}
          </Fragment>
        }
        minHeight='500px'
        marginTop='24'
        IncardTitle={
          loading && (
            <Box display='flex' alignItems='center !important' gap={1}>
              <Skeleton variant='rectangular' width={150} height={20} />
            </Box>
          )
        }
      >
        {loading || userEventCategoryLoading ? (
          SkeletonLoader()
        ) : (
          <Fragment>
            <Form onSubmit={formik.handleSubmit}>
              <Grid container spacing={2}>
                {/* Left Section */}
                <Grid
                  container
                  size={{ xs: 12, sm: 4, md: 4 }}
                  gap={1}
                  alignItems='center'
                  justifyContent={{ xs: 'left', md: 'flex-start' }}
                >
                  <Typography
                    variant='h3'
                    fontWeight={500}
                    color='var(--module-card-light-text-color)'
                    textAlign={{ xs: 'center', md: 'left' }}
                  >
                    {getSingularPluralLabel(
                      DataLength,
                      t('Events'),
                      t('Event'),
                      true
                    )}
                  </Typography>
                </Grid>

                {/* Right Section */}

                <Grid
                  container
                  size={{ xs: 12, sm: 8, md: 8 }}
                  justifyContent={{ xs: 'left', md: 'flex-end' }}
                  alignItems='center'
                  spacing={2}
                >
                  {dateRangeShow && (
                    <Grid size={{ xs: 12, md: 6 }}>
                      <NewDateRangeInput
                        formik={formik}
                        name='dateRange'
                        minDate={moment()}
                      />
                    </Grid>
                  )}
                  <SelectBox
                    label='Select Activity'
                    name='selectactivity'
                    formik={formik}
                    list={eventFilterList}
                    optionKey='name'
                    disableClearable={true}
                    mb='0px'
                    height='30px'
                    ltop='-5'
                    width='100%'
                    maxWidth={filterWidth || '250px'}
                    onChange={(e: any) => {
                      handleFilterChange(e);
                    }}
                  />
                  <Button
                    type={BUTTON_TYPE.SUBMIT}
                    loading={loading}
                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                    text='Filter'
                    width={80}
                    mr={{ xs: 0, md: 10 }}
                    ml={{ xs: 0, md: 10 }}
                  />
                  <Button
                    className='outline-primary'
                    onClick={() => handleClear()}
                    text='Clear'
                    width='42px'
                  />
                </Grid>
              </Grid>
            </Form>

            <Grid container spacing={3} marginTop={3}>
              {DataLength <= 0 ||
              userEventCategoryData === null ||
              !showErrorMsg ? (
                <Grid size={{ xs: 12 }}>
                  <Typography
                    variant='body1'
                    fontWeight={400}
                    color='var(--module-card-light-text-color)'
                    textAlign='center'
                    mt={0.3}
                  >
                    {t('No Events Found')}
                  </Typography>
                </Grid>
              ) : (
                _map(userEventCategoryData?.finalEventList, (event) => {
                  const joinTextMap: Record<number, string> = {
                    1: 'Join',
                    2: 'Going',
                    3: 'Registration Closed',
                    4: 'Registration Full',
                  };

                  const joinText =
                    joinTextMap[event?.joinType] || event?.joinStatus || '';

                  const isDisabled =
                    event?.joinType === 3 ||
                    event?.joinType === 4 ||
                    joinText === 'Registration Closed' ||
                    joinText === 'Registration Full';

                  return (
                    <Grid size={{ xs: 12, sm: 12, md: 6 }} key={event?.id}>
                      <CardStyled
                        boxShadow='none'
                        backgroundColor='var(--module-card-back-color)'
                        mb='0'
                        height='100%'
                        width='100%'
                        className={`eventId=${event?.id}`}
                      >
                        <Stack
                          direction={{ xs: 'column', sm: 'row' }}
                          justifyContent='space-between'
                          height={'100%'}
                          gap={1.75}
                        >
                          <Stack>
                            {!event?.joinStatus && event?.event_type === 1 ? (
                              <Box
                                onClick={() => {
                                  handlePopupOpenBtn(event, event?.joinStatus);
                                }}
                                sx={{ cursor: 'pointer' }}
                              >
                                <Typography
                                  variant='h4'
                                  fontWeight={500}
                                  mb={'8px'}
                                  style={{ wordBreak: 'break-word' }}
                                  color='var(--primary-button-background-color)'
                                >
                                  {event?.event_name || event?.category_name}
                                </Typography>
                              </Box>
                            ) : event?.event_type === 2 &&
                              event?.external_link &&
                              event?.joinType !== 1 ? (
                              <Link href={event?.external_link} target='_blank'>
                                <Typography
                                  variant='h4'
                                  fontWeight={500}
                                  style={{ wordBreak: 'break-word' }}
                                  mb={'8px'}
                                >
                                  {event?.event_name || event?.category_name}
                                </Typography>
                              </Link>
                            ) : (
                              <Typography
                                variant='h4'
                                fontWeight={500}
                                style={{ wordBreak: 'break-word' }}
                                mb={'8px'}
                              >
                                {event?.event_name || event?.category_name}
                              </Typography>
                            )}
                            {event?.event_city && event?.event_state ? (
                              <InfoRow
                                icon={LocationSvg}
                                title='Location'
                                text={
                                  <ViewMore
                                    description={`${event?.event_address} ${event?.event_city}, ${event?.event_state}`}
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
                            {event?.dis_start_date && event?.dis_end_date ? (
                              <InfoRow
                                icon={CalendarSvg}
                                title='Event Date'
                                text={`${event?.dis_start_date} - ${
                                  event?.dis_end_date
                                } (${
                                  event?.timezone?.timezone_value || EMPTY_FIELD
                                })`}
                              />
                            ) : (
                              NULL
                            )}
                            {event?.dis_user_start_date &&
                            event?.dis_user_end_date ? (
                              <InfoRow
                                icon={CalendarSvg}
                                title='Your Date'
                                text={`${event?.dis_user_start_date} - ${
                                  event?.dis_user_end_date
                                } (${
                                  event?.user_timezone?.timezone_value ||
                                  EMPTY_FIELD
                                })`}
                              />
                            ) : (
                              NULL
                            )}
                          </Stack>
                          {event?.joinStatus && (
                            <Stack alignItems={'end'}>
                              <Button
                                className={`event-button eventId=${event?.id}`}
                                type={BUTTON_TYPE.SUBMIT}
                                loading={buttonLoading[event?.id]}
                                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                                text={event?.joinStatus}
                                disabled={
                                  disabledButtons[event?.id] || isDisabled
                                }
                                onClick={(e: any) => {
                                  handlePopupOpenBtn(event, event?.joinStatus);
                                }}
                                width='170px'
                              />
                            </Stack>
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

export default Event_category_list;
