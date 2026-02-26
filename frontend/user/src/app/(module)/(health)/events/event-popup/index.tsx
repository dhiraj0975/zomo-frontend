'use client';
// Libraries
import React, { Fragment, useState } from 'react';

// Third-party Libraries
import { useFormik } from 'formik';
import _map from 'lodash/map';
import * as Yup from 'yup';

// Material-UI Components
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

// Common Components
import Button from '@/components/Button';
import Input from '@/components/Input/index';
import GroupButtons from '@/components/RadioButton';
import SelectBox from '@/components/SelectBox';
import _isEmpty from 'lodash/isEmpty';

// Styles
import { Form } from '@/styles/common';

// Images
import { CalendarSvg, LocationSvg, MoneySgv } from '@/images/module';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_FIELD,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { useTranslation } from '@/contexts/LangContext';
import { useApiQueries } from '@/api';
import moment from 'moment';
import { getUserMeta } from '@/utils/localStorage';
import CustomTable from '@/components/Table';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import ControlledAccordions from '@/components/Accordion';
import useAuth from '@/contexts/useAuth';

interface Props {
  close: () => void;
  mainloading?: boolean;
  monthList?: any;
  eventDetails?: any;
  eventButtonName?: string;
  refreshList?: () => void;
  handlePopupOpen?: (data: any, type: string) => void;
  goingPopupOpen?: (data: any, type: string) => void;
}

const EventsPopups: React.FC<Props> = ({
  close,
  mainloading,
  monthList,
  eventDetails,
  eventButtonName,
  refreshList,
  handlePopupOpen,
  goingPopupOpen,
}: any) => {
  const { addUpdateQuery, deleteQuery, getListQuery } = useApiQueries();
  const [loading, setLoading] = useState(false);
  const [cancleBtnLoading, setCancleBtnLoading] = useState(false);
  const [showdate, setShowDate] = useState(false);
  const [showSlot, setShowSlot] = useState(false);
  const [monthLoading, setMonthLoading] = useState(false);
  const { t } = useTranslation();
  const [dateList, setDateList] = useState<any>([]);
  const [dateLoading, setDateLoading] = useState(false);
  const [slotsList, setSlotsList] = useState<any>([]);
  const userMeta = getUserMeta();
  const errorToast = useErrorToast('error');
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const bookedData: any = _map(eventDetails?.userBookingList, (item: any) => {
    return item;
  });
  const { user } = useAuth();

  const [expanded, setExpanded] = useState<string | false>(false);
  const [showSelectedSlot, setShowSelectedSlot] = useState<any>(null);

  const InfoRow = ({ icon: Icon, title, text }: any) => {
    return (
      <Stack direction={'row'} gap={0.5} mb={1}>
        <Typography
          variant='caption'
          fontWeight={500}
          color='var(--theme-color)'
          whiteSpace={'nowrap'}
          minWidth={{ xs: '70px', md: '85px' }}
        >
          {t(title)} :{' '}
        </Typography>
        {/* <Stack
          sx={{
            alignItems: 'left',
            justifyContent: 'center',
            svg: {
              width: '1rem',
              height: '1rem',
            },
          }}
        >
          <Icon />
        </Stack> */}
        <Typography
          variant='caption'
          sx={{
            cursor: 'default',
            wordBreak: 'break-word',
            flex: 1,
          }}
        >
          {text}
        </Typography>
      </Stack>
    );
  };

  const initialValues = {
    ev_contact: '',
    ev_extension: '',
    slot_selected_day: '',
    slot_selected: '',
    lang_id: '0',
    slot_selected_month: '',
  };

  const validationSchema = Yup.object().shape({
    ev_contact: Yup.string()
      .min(12, 'Invalid Phone Number')
      .max(12, 'Invalid Phone Number')
      .required('Contact Number is required'),
    ...(eventDetails?.signup_more_time >= 0 &&
    eventDetails?.event_type !== 3 &&
    eventButtonName === 'Join'
      ? {
          slot_selected_day: Yup.object().required('Select Date is required'),
          slot_selected: Yup.object().required('Select Slot is required'),
          slot_selected_month: Yup.object().required(
            'Select Month is required'
          ),
        }
      : {}),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values: any) => {
      const payload = {
        organization_id: userMeta?.org_id,
        ev_events_id: eventDetails?.id,
        ev_contact: values?.ev_contact,
        ev_extension: values?.ev_extension,
        lang_id: values?.lang_id,
        currentdatetime: moment().utc().format('YYYY-MM-DD HH:mm:ss'),
        registration_date: moment().format('YYYY-MM-DD HH:mm:ss'),
        signup_more_time: eventDetails?.signup_more_time,
        slot_selected_day:
          eventDetails?.event_type === 0 && eventButtonName === 'Join'
            ? showSelectedSlot
            : null,
        slot_selected:
          eventDetails?.event_type === 0 && eventButtonName === 'Join'
            ? showSelectedSlot
            : '-1',
        ev_slots_id:
          eventDetails?.event_type === 0 && eventButtonName === 'Join'
            ? values?.slot_selected?.slotid
            : '-1',
        user_id: user?.id,
        org_id: user?.org_id,
      };
      try {
        setLoading(true);
        const response = await addUpdateQuery(
          '/events/event/register-user-event',
          payload
        );
        if (response?.data?.success === 1) {
          refreshList();
          close();
          setLoading(false);
          successToast(response?.data?.data);
        } else {
          refreshList();
          setLoading(false);
          close();
          errorToast(response?.data?.message);
        }
      } catch (error) {
        setLoading(false);
      }
    },
  });

  const putMonthList = _map(monthList, (item: any) => {
    return {
      id: item?.month_id,
      Label: item?.month,
      value: item?.month_id,
      event_id: item?.event_id,
      ev_slots_id: item?.ev_slots_id,
    };
  });

  const handleMonthChange = async (e: any) => {
    formik.setFieldValue('slot_selected_day', '');
    if (e === null) {
      setShowDate(false);
      setShowSlot(false);
      setMonthLoading(false);
      return;
    }
    try {
      setMonthLoading(true);
      const payload = {
        get_slot_listing: true,
        id: e?.event_id,
        month: e?.value,
        multipleSet: '0',
      };

      const monthToDayResponse = await getListQuery(
        '/events/event/get-slot-from-month',
        payload
      );
      if (monthToDayResponse?.data?.success === 1) {
        setMonthLoading(false);
        const dateList = _map(monthToDayResponse?.data?.data, (item: any) => {
          return {
            id: item?.Dayid,
            Label: item?.date,
            value: item?.Dayid,
            Dayid: item?.Dayid,
            Slottiming_id: item?.Slottiming_id,
            date: item?.date,
            event_id: item?.event_id,
            month: item?.month,
            month_id: item?.month_id,
            multipleSet: item?.multipleSet,
            slotid: item?.slotid,
          };
        });
        setDateList(dateList);
        setShowDate(true);
        return;
      }
    } catch (error) {
      setMonthLoading(false);
    }
  };
  const handleDateChnge = async (e: any) => {
    formik.setFieldValue('slot_selected', '');
    if (e === null) {
      setShowSlot(false);
      return;
    }
    try {
      setDateLoading(true);
      const payload = {
        get_slot_listing: true,
        month: e?.month_id,
        id: e?.event_id,
        multipleSet: e?.multipleSet,
        dayid: e?.Dayid,
        timezone_name: eventDetails?.timezone?.timezone_name,
      };
      const dateChangeToSlotResponse = await getListQuery(
        '/events/event/get-slot-from-month-day',
        payload
      );

      if (dateChangeToSlotResponse?.data?.success === 1) {
        setDateLoading(false);
        const firstSlotArray = _map(
          dateChangeToSlotResponse?.data?.data,
          (item: any) => {
            return item?.allslotsoptions[0];
          }
        );

        const slotList = _map(firstSlotArray, (item: any) => {
          return {
            id: item?.slotid,
            Label: item?.date,
            value: item?.Slottiming_id,
            slotid: item?.slotid,
            slottimeid: item?.Slottiming_id,
            get_slot_detail: true,
            est_id: item?.est_id,
          };
        });
        setShowSlot(true);
        setSlotsList(slotList);
      } else {
        setDateLoading(false);
        setShowSlot(false);
        errorToast(dateChangeToSlotResponse?.data?.message);
      }
    } catch (error) {
      setDateLoading(false);
    }
  };

  const handleSlotChnge = async (e: any) => {
    setShowSelectedSlot(e?.est_id);
    if (e === null) return;
    try {
      const payload = {
        get_slot_detail: true,
        slotid: e?.slotid,
        slottimeid: e?.est_id,
      };
      const slotChangeToDetailResponse = await getListQuery(
        '/events/event/get-slot-details',
        payload
      );
    } catch (error) {
      // Handle error
    }
  };

  const handleRegisCancel = async (id: any) => {
    const payload = {
      bookingId: id,
    };
    try {
      setCancleBtnLoading(true);
      const response = await deleteQuery(
        '/events/event/cancel-registration',
        payload
      );
      if (response?.data?.success === 1) {
        refreshList();
        setCancleBtnLoading(false);
        successToast('Registration Cancelled Successfully');
        close();
      } else {
        setCancleBtnLoading(false);
        errorToast('Error in Cancelling Registration');
      }
    } catch (error) {
      setCancleBtnLoading(false);
      serverErrorToast(error);
    }
  };

  const handleContactChange = (e: any) => {
    const formatted = e
      .replace(/\D/g, '')
      .slice(0, 10)
      .replace(
        /^(\d{3})(\d{0,3})?(\d{0,4})?$/,
        (_: any, p1: any, p2: any, p3: any) =>
          p3 ? `${p1}-${p2}-${p3}` : p2 ? `${p1}-${p2}` : p1
      );

    formik.setFieldValue('ev_contact', formatted);
  };

  const handleChange =
    (panel: string) =>
    async (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : false);
    };

  const EventAccordion = ({ data }: any) => {
    return (
      <Fragment>
        <Box
          sx={{
            maxHeight: '300px',
            overflow: 'auto',
          }}
        >
          <Grid container>
            {_map(data?.userBookingList, (item: any) => {
              return (
                <Grid size={{ xs: 12 }} mt={1} key={item?.id}>
                  <ControlledAccordions
                    sx={{
                      backgroundColor: 'var(--module-card-back-color)',
                      color: 'var(--body-text-color)',
                      padding: '2px 14px !important',
                    }}
                    minHeightExtend={40}
                    key={item?.id}
                    id={item?.id}
                    title={item?.registration_date_user_slot}
                    expandedPanel={expanded}
                    onChange={handleChange}
                  >
                    <CustomTable minWidth='100%' padding={'8px'}>
                      {eventDetails?.user_id && (
                        <TableRow>
                          <TableCell>{t('Organizer')}</TableCell>
                          <TableCell>
                            <Typography
                              variant='caption'
                              fontFamily='unset'
                              fontWeight={500}
                              color='var(--link-color)'
                              style={{ cursor: 'pointer' }}
                              onClick={() =>
                                window.open(
                                  'mailto:' + eventDetails?.user_email
                                )
                              }
                            >
                              {eventDetails?.user_id}
                            </Typography>
                          </TableCell>
                        </TableRow>
                      )}
                      {item?.ev_contact && (
                        <TableRow>
                          <TableCell>{t('Your Contact Number')}</TableCell>
                          <TableCell>
                            {item?.ev_extension} {item?.ev_contact}
                          </TableCell>
                        </TableRow>
                      )}
                      {item?.lang_id && (
                        <TableRow>
                          <TableCell>{t('Preferred Language')}</TableCell>
                          <TableCell>{t(item?.lang_id)}</TableCell>
                        </TableRow>
                      )}
                      {item?.registration_date_slot && (
                        <TableRow>
                          <TableCell>{t('Registered Event Date')}</TableCell>
                          <TableCell>{`${item?.registration_date_slot} (${
                            eventDetails?.timezone?.timezone_value ||
                            EMPTY_FIELD
                          })`}</TableCell>
                        </TableRow>
                      )}
                      {item?.registration_date_user_slot && (
                        <TableRow>
                          <TableCell>{t('Registered Your Date')}</TableCell>
                          <TableCell>
                            {`${item?.registration_date_user_slot} (${
                              eventDetails?.user_timezone?.timezone_value ||
                              EMPTY_FIELD
                            })`}
                          </TableCell>
                        </TableRow>
                      )}
                    </CustomTable>
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        marginTop: 1,
                        marginBottom: 1,
                      }}
                    >
                      <Button
                        type={BUTTON_TYPE.BUTTON}
                        loading={cancleBtnLoading}
                        variant={BUTTON_VARIANT_TYPE.CONTAINED}
                        text='Cancel Registration'
                        backgroundColor='var(--error-text-color)'
                        textColor='var(--white-color)'
                        borderColor='var(--error-text-color)'
                        width={119}
                        onClick={() => {
                          handleRegisCancel(item?.id);
                        }}
                      />
                    </Box>
                  </ControlledAccordions>
                </Grid>
              );
            })}
          </Grid>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'center', marginTop: 3 }}>
          {data?.userBookingList?.length < eventDetails?.register_count ? (
            <Button
              type={BUTTON_TYPE.BUTTON}
              loading={cancleBtnLoading}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Join'
              effect='progress'
              width={119}
              onClick={() => {
                handlePopupOpen(
                  {
                    ...data,
                    joinType: 1,
                  },
                  'Join'
                );
              }}
              mr={10}
            />
          ) : (
            NULL
          )}
          <Button
            className='outline-primary'
            onClick={() => close()}
            text='Close'
            width='42px'
          />
        </Box>
      </Fragment>
    );
  };

  return (
    <Box>
      {eventButtonName === 'Going' && (
        <Typography
          variant='body2'
          fontWeight={500}
          mb={0.8}
          textAlign={{ xs: 'left', md: 'center' }}
        >
          {t('Registration Confirmation')}
        </Typography>
      )}
      <Typography
        variant='body2'
        fontFamily='unset'
        fontWeight={500}
        mb={1.75}
        textAlign={{ xs: 'left', md: 'center' }}
        style={{ wordBreak: 'break-word' }}
      >
        {eventDetails?.event_name}
      </Typography>
      {eventDetails?.event_description && (
        <Typography
          variant='caption'
          fontWeight={400}
          color='var(--module-card-light-text-color)'
          mb={1.75}
          lineHeight='1.7'
        >
          {eventDetails?.event_description}
        </Typography>
      )}

      <InfoRow
        icon={LocationSvg}
        title={'Location'}
        text={`${eventDetails?.event_address}, ${eventDetails?.event_city}, ${eventDetails?.event_state}`}
      />
      {eventDetails?.dis_start_date && eventDetails?.dis_end_date && (
        <InfoRow
          icon={CalendarSvg}
          title={'Event Date'}
          text={`${eventDetails?.dis_start_date} - ${
            eventDetails?.dis_end_date
          } (${eventDetails?.timezone?.timezone_value || EMPTY_FIELD})`}
        />
      )}
      {eventDetails?.dis_user_start_date && eventDetails?.dis_user_end_date && (
        <InfoRow
          icon={CalendarSvg}
          title='Your Date'
          text={`${eventDetails?.dis_user_start_date} - ${
            eventDetails?.dis_user_end_date
          } (${eventDetails?.user_timezone?.timezone_value || EMPTY_FIELD})`}
        />
      )}
      {/* {
        // eventDetails?.joinStatus &&
        eventDetails?.event_type === 1 && eventDetails?.timezone && (
          // eventButtonName === 'Join' &&
          <InfoRow
            icon={ClockSvg}
            title={'Event Timezone'}
            text={`${eventDetails?.timezone?.timezone_value}`}
          />
        )
      } */}

      {eventDetails?.booking_price &&
      eventDetails?.booking_price !== UNDEFINED &&
      eventDetails?.booking_price !== 0 ? (
        <InfoRow
          icon={MoneySgv}
          title={'Price'}
          text={eventDetails?.booking_price}
        />
      ) : null}
      {eventDetails?.signup_more_time !== 2 && eventButtonName !== 'Going' && (
        <Box sx={{ display: 'flex' }} marginTop={1.75} gap={0.5}>
          <Typography fontWeight={500} color='var(--icon-default-color)'>
            {t('Organizer')} :<br />
          </Typography>
          <Typography
            fontWeight={500}
            onClick={
              () => window.open('mailto:' + eventDetails?.user_email)
              // eventDetails?.joinStatus
              //   : ''
            }
            color='var(--link-color)'
            style={{ cursor: 'pointer' }}
          >
            {eventDetails?.user_id}
          </Typography>
        </Box>
      )}
      {!eventDetails?.joinType && eventDetails?.event_type === 1 && (
        <Box mt={2}>
          <Grid size={{ xs: 12 }}>
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
              <Button
                className='outline-primary'
                onClick={() => close()}
                text='Close'
                width='42px'
              />
            </Box>
          </Grid>
        </Box>
      )}
      {eventDetails?.signup_more_time >= 0 && eventButtonName === 'Join' ? (
        <Form onSubmit={formik.handleSubmit} noValidate>
          <Grid container spacing={{ xs: 1.5, md: 2 }}>
            <Grid size={{ xs: 12 }} mt={1.75}>
              <GroupButtons
                name='lang_id'
                formik={formik}
                label={
                  <Typography
                    variant='caption'
                    fontFamily='unset'
                    color='var(--icon-default-color)'
                    fontWeight={500}
                    component='span'
                  >
                    {t('Select Language')}
                  </Typography>
                }
                list={[
                  { name: 'English', value: '0' },
                  { name: 'Spanish', value: '1' },
                ]}
              />
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Input
                formik={formik}
                name='ev_contact'
                height={56}
                placeHolder='555-555-5555'
                onChange={handleContactChange}
                maxLength={12}
              />
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Input
                formik={formik}
                name='ev_extension'
                placeHolder='Ext.'
                height={56}
                maxLength={9}
              />
            </Grid>
            {eventDetails?.event_type === 0 && eventButtonName === 'Join' ? (
              <Fragment>
                <Grid size={{ xs: showdate ? 6 : 12 }}>
                  <SelectBox
                    mb='0'
                    formik={formik}
                    name='slot_selected_month'
                    label='Select Month'
                    list={putMonthList}
                    optionKey='Label'
                    onChange={(e: any) => {
                      handleMonthChange(e);
                      formik.setFieldValue('slot_selected_day', '');
                    }}
                    size={14}
                    height={56}
                    loading={monthLoading}
                  />
                </Grid>
                {showdate && (
                  <Grid size={{ xs: 6 }}>
                    <SelectBox
                      mb='0'
                      formik={formik}
                      name='slot_selected_day'
                      label='Select Date'
                      list={dateList}
                      optionKey='Label'
                      disableClearable={false}
                      onChange={(e: any) => {
                        handleDateChnge(e);
                        formik.setFieldValue('slot_selected', '');
                      }}
                      size={14}
                      height={56}
                      loading={dateLoading}
                    />
                  </Grid>
                )}
                {showSlot && (
                  <Grid size={{ xs: 12 }}>
                    {_isEmpty(slotsList) ? (
                      <Typography
                        variant='caption'
                        fontFamily='unset'
                        fontWeight={500}
                        color='var(--disable-button-color)'
                        textAlign='center'
                      >
                        {t('No Slots Available.')}
                      </Typography>
                    ) : (
                      <SelectBox
                        mb='0'
                        formik={formik}
                        name='slot_selected'
                        label='Select Slot'
                        list={slotsList}
                        optionKey='Label'
                        di
                        disableClearable={false}
                        onChange={(e: any) => {
                          handleSlotChnge(e);
                          formik.setFieldValue('slot_selected', e);
                        }}
                        size={14}
                        height={56}
                      />
                    )}
                  </Grid>
                )}
              </Fragment>
            ) : null}

            <Grid size={{ xs: 12 }}>
              <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <Button
                  type={BUTTON_TYPE.SUBMIT}
                  loading={mainloading || loading}
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Confirm Registration'
                  width={119}
                  mr={10}
                />
                <Button
                  className='outline-primary'
                  onClick={() => {
                    close(),
                      formik.resetForm,
                      setShowDate(false),
                      setShowSlot(false);
                  }}
                  text='Close'
                  width='42px'
                />
              </Box>
            </Grid>
          </Grid>
        </Form>
      ) : eventDetails?.signup_more_time === 2 &&
        eventButtonName === 'Going' ? (
        <Fragment>{EventAccordion({ data: eventDetails })}</Fragment>
      ) : eventButtonName === 'Going' ? (
        <Box mt={2}>
          <CustomTable minWidth='100%' padding='10px'>
            {eventDetails?.user_id && (
              <TableRow>
                <TableCell>{t('Organizer')}</TableCell>
                <TableCell>
                  <Typography
                    variant='caption'
                    fontFamily='unset'
                    fontWeight={500}
                    color='var(--link-color)'
                    style={{ cursor: 'pointer' }}
                    onClick={() =>
                      window.open('mailto:' + eventDetails?.user_email)
                    }
                  >
                    {eventDetails?.user_id}
                  </Typography>
                </TableCell>
              </TableRow>
            )}
            {bookedData[0]?.ev_contact && (
              <TableRow>
                <TableCell>{t('Your Contact Number')}</TableCell>
                <TableCell>
                  {bookedData[0]?.ev_extension} {bookedData[0]?.ev_contact}
                </TableCell>
              </TableRow>
            )}
            {bookedData[0]?.lang_id !== '' && (
              <TableRow>
                <TableCell>{t('Preferred Language')}</TableCell>
                <TableCell>{t(bookedData[0]?.lang_id)}</TableCell>
              </TableRow>
            )}
            {bookedData[0]?.registration_date_slot && (
              <TableRow>
                <TableCell>{t('Event Registered Date')}</TableCell>
                <TableCell>{`${bookedData[0]?.registration_date_slot} (${
                  eventDetails?.timezone?.timezone_value || EMPTY_FIELD
                })`}</TableCell>
              </TableRow>
            )}
            {bookedData[0]?.registration_date_user_slot && (
              <TableRow>
                <TableCell width='37%'>{t('Your Registered Date')}</TableCell>
                <TableCell>
                  {`${bookedData[0]?.registration_date_user_slot} (${
                    eventDetails?.user_timezone?.timezone_value || EMPTY_FIELD
                  })`}
                </TableCell>
              </TableRow>
            )}
          </CustomTable>
          <Grid size={{ xs: 12 }} mt={3}>
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
              <Button
                type={BUTTON_TYPE.BUTTON}
                loading={cancleBtnLoading}
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Cancel Registration'
                width={119}
                onClick={() => handleRegisCancel(bookedData[0]?.id)}
                mr={10}
              />
              <Button
                className='outline-primary'
                onClick={() => close()}
                text='Close'
                width='42px'
              />
            </Box>
          </Grid>
        </Box>
      ) : eventDetails?.signup_more_time === 0 && eventButtonName === 'Join' ? (
        <Box>
          <Grid size={{ xs: 12 }} mt={3}>
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                loading={mainloading || loading}
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Confirm Registration'
                width={119}
                mr={10}
              />
              <Button
                className='outline-primary'
                onClick={() => close()}
                text='Close'
                width='42px'
              />
            </Box>
          </Grid>
        </Box>
      ) : (
        eventButtonName === NULL ||
        (eventButtonName === UNDEFINED && (
          <Box mt={2}>
            <Grid size={{ xs: 12 }}>
              <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <Button
                  className='outline-primary'
                  onClick={() => close()}
                  text='Close'
                  width='42px'
                />
              </Box>
            </Grid>
          </Box>
        ))
      )}
    </Box>
  );
};

export default EventsPopups;
