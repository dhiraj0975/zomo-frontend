'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect, useRef } from 'react';
import { useFormik } from 'formik';
import { useSearchParams, useRouter, useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import moment from 'moment';
import _debounce from 'lodash/debounce';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';

// Common Components
import ROLE from '@common/constants/roles';
import Input from '@/components/Input';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import SelectBox from '@/components/SelectBox';
import DatePicker from '@/components/DatePicker';
import TimePicker from '@/components/TimePicker';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { timeSlotAdd } from '@/utils/breadcrumbList';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  UNDEFINED,
  DATE_FORMATE,
  TIME_FORMATE,
  MONTH_TYPE,
  MONTH_SLOT_TYPE,
  DAYS_TYPE,
  NULL,
  EMPTY_ARRAY,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { eventCheckList } from '@common/mocks/events';
import {
  getMultipleSelectBoxIds,
  convertStringToArray,
  numberOfDays,
} from '@common/helpers/defaults';
import {
  setDatePickerFormat,
  passDateFormatInRequest,
  passTimeFormatInRequest,
} from '@common/helpers/date';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Hook
import useAuth from '@/contexts/useAuth';

// Redux
import { useSelector, RootState, dispatch } from '@/redux/store';
import {
  setEventsListRefetch,
  setTimeSlotsListRefetch,
} from '@/redux/slices/eventsSlice';

// API
import { useApiQueries } from '@/api';

const CreateForm = () => {
  const params = useParams<{ eventId: string; id: string[] }>();
  const eventId = params?.eventId ? parseInt(params.eventId) : NULL;
  const timeSlotId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { addUpdateQuery, getOneQuery } = useApiQueries();

  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );
  const {
    eventsList: { catId },
  } = useSelector((state: RootState) => state.eventsReducer);

  const router = useRouter();
  const searchParams = useSearchParams();
  const { userRole }: any = useAuth();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const isCopy: any = searchParams.get('isCopy');
  const isGlobalCoach = _includes([ROLE.GLOBAL_COACH], userRole);
  useBreadcrumb(
    'Events',
    timeSlotAdd(
      isGlobalCoach,
      eventId,
      timeSlotId ? 'Edit Slots' : 'Add Slots',
      catId
    )
  );

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [organizationId, setOrganizationId] = useState(0);
  const [initialValues] = useState<any>({
    fromDate: NULL,
    fromHours: moment(),
    toDate: NULL,
    toHours: moment(),
    dividingIntoSlotsBy: eventCheckList?.dividingIntoSlotsBy[0],
    intervalsMinutes: EMPTY_STRING,
    intervalCountPerDay: EMPTY_STRING,
    noOfSlot: EMPTY_STRING,
    slotDuration: EMPTY_STRING,
    attendeePerSlot: eventCheckList?.attendeePerSlot[0],
    limitedTo: EMPTY_STRING,
    isThisRecurringEvent: eventCheckList?.isThisRecurringEvent[0],
    weeklyDays: EMPTY_ARRAY,
    weeklyBasisDayBios: EMPTY_ARRAY,
    month: NULL,
    numberOfDay: NULL,
    monthly: eventCheckList?.monthly[0],
    dateBasic: NULL,
    monthSlot: NULL,
    day: NULL,
    registration: EMPTY_STRING,
  });

  const getEventDetails = async () => {
    setLoading(true);
    try {
      const response: any = await addUpdateQuery('/events/event/get-one', {
        id: eventId,
      });
      if (response?.data?.success) {
        setOrganizationId(response?.data?.data?.organization_id);
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const generateTimeSlot = async (values: any, value: string, type: number) => {
    let fromDate = values?.fromDate;
    let fromHours = values?.fromHours;
    let toDate = values?.toDate;
    let toHours = values?.toHours;
    let dividingIntoSlotsBy = values?.dividingIntoSlotsBy;
    let intervalsMinutes = type === 2 ? value : EMPTY_STRING;
    let noOfSlot = type === 3 ? value : EMPTY_STRING;
    if (
      fromDate &&
      toDate &&
      fromHours &&
      toHours &&
      (intervalsMinutes || noOfSlot)
    ) {
      if (
        (dividingIntoSlotsBy?.value === 2 && intervalsMinutes) ||
        (dividingIntoSlotsBy?.value === 3 && noOfSlot)
      ) {
        try {
          const response: any = await addUpdateQuery(
            '/events/slots-timings/generate-timeslot',
            {
              total_slots: true,
              start_date: passDateFormatInRequest(fromDate),
              start_time: passTimeFormatInRequest(fromHours),
              end_date: passDateFormatInRequest(toDate),
              end_time: passTimeFormatInRequest(toHours),
              interval_in_minutes: intervalsMinutes || UNDEFINED,
              slot_count: noOfSlot || UNDEFINED,
            }
          );
          if (response?.data?.success) {
            if (type === 2) {
              formik.setFieldValue(
                'intervalCountPerDay',
                response?.data?.data?.interval_count_per_day
              );
            } else {
              formik.setFieldValue(
                'slotDuration',
                response?.data?.data?.slotDuration
              );
            }
            return;
          }
          serverErrorToast(response);
        } catch (error) {
          return serverErrorToast(error);
        }
      }
    } else {
      formik.setFieldValue('intervalCountPerDay', EMPTY_STRING);
      formik.setFieldValue('slotDuration', EMPTY_STRING);
    }
  };

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery('/events/slots/get-one', {
        ev_events_id: eventId,
        id: timeSlotId,
      });
      if (response?.data?.success) {
        const selectedDayIds = convertStringToArray(
          response?.data?.data?.weekly_basis_day
        );
        const selectedDayBioIds = convertStringToArray(
          response?.data?.data?.weekly_basis_day_bio
        );
        const getDividingIntoSlotsBy =
          _find(eventCheckList.dividingIntoSlotsBy, {
            value: response?.data?.data?.dividing_slot_type,
          }) || eventCheckList.dividingIntoSlotsBy[0];
        formik.setFieldValue(
          'fromDate',
          setDatePickerFormat(response?.data?.data?.start_date)
        );
        formik.setFieldValue(
          'fromHours',
          setDatePickerFormat(response?.data?.data?.start_time, true)
        );
        formik.setFieldValue(
          'toDate',
          setDatePickerFormat(response?.data?.data?.end_date)
        );
        formik.setFieldValue(
          'toHours',
          setDatePickerFormat(response?.data?.data?.end_time, true)
        );
        formik.setFieldValue('dividingIntoSlotsBy', getDividingIntoSlotsBy);
        formik.setFieldValue(
          'intervalsMinutes',
          response?.data?.data?.slot_interval || EMPTY_STRING
        );
        formik.setFieldValue(
          'noOfSlot',
          response?.data?.data?.slot_total || EMPTY_STRING
        );
        if (_includes([2, 3], response?.data?.data?.dividing_slot_type)) {
          generateTimeSlot(
            {
              fromDate: response?.data?.data?.start_date,
              fromHours: setDatePickerFormat(
                response?.data?.data?.start_time,
                true
              ),
              toDate: response?.data?.data?.end_date,
              toHours: setDatePickerFormat(
                response?.data?.data?.end_time,
                true
              ),
              dividingIntoSlotsBy: getDividingIntoSlotsBy,
            },
            response?.data?.data?.dividing_slot_type === 2
              ? response?.data?.data?.slot_interval
              : response?.data?.data?.slot_total,
            response?.data?.data?.dividing_slot_type
          );
        }
        formik.setFieldValue(
          'attendeePerSlot',
          _find(eventCheckList.attendeePerSlot, {
            value: response?.data?.data?.attendee_limit_type,
          }) || eventCheckList.attendeePerSlot[0]
        );
        formik.setFieldValue(
          'limitedTo',
          response?.data?.data?.attendee_limit || EMPTY_STRING
        );
        formik.setFieldValue(
          'isThisRecurringEvent',
          _find(eventCheckList.isThisRecurringEvent, {
            value: response?.data?.data?.recurring_pattern_type,
          }) || eventCheckList.isThisRecurringEvent[0]
        );
        formik.setFieldValue(
          'weeklyDays',
          _filter(DAYS_TYPE, (list: any) => _includes(selectedDayIds, list?.id))
        );
        formik.setFieldValue(
          'weeklyBasisDayBios',
          _filter(DAYS_TYPE, (list: any) =>
            _includes(selectedDayBioIds, list?.id)
          )
        );
        formik.setFieldValue(
          'monthly',
          _find(eventCheckList?.monthly, {
            value: response?.data?.data?.monthly_basis,
          }) || eventCheckList.monthly[0]
        );
        formik.setFieldValue(
          'dateBasic',
          _find(numberOfDays(1), {
            id: response?.data?.data?.monthly_date_basis,
          }) || NULL
        );
        formik.setFieldValue(
          'monthSlot',
          _find(MONTH_SLOT_TYPE, {
            id: response?.data?.data?.monthly_basis_Type,
          }) || NULL
        );
        formik.setFieldValue(
          'day',
          _find(DAYS_TYPE, { id: response?.data?.data?.monthly_basis_day }) ||
            NULL
        );
        formik.setFieldValue(
          'month',
          _find(MONTH_TYPE, { id: response?.data?.data?.year_basis_month }) ||
            NULL
        );
        formik.setFieldValue(
          'numberOfDay',
          _find(numberOfDays(formik?.values?.month?.id), {
            id: response?.data?.data?.year_basis_day,
          }) || NULL
        );
        formik.setFieldValue(
          'registration',
          response?.data?.data?.registration_end === 0
            ? '0'
            : response?.data?.data?.registration_end || EMPTY_STRING
        );
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!eventId) {
      setLoading(true);
      return errorToast('Event id is required.');
    }
    if (timeSlotId) setDefaultValue();
    getEventDetails();
  }, []);

  const validationSchema = Yup.object().shape({
    fromDate: Yup.date().required('From date is required.'),
    toDate: Yup.date().required('To date is required.'),
    fromHours: Yup.date().required('Start time is required'),
    toHours: Yup.date().required('End time is required'),
    intervalsMinutes: Yup.string().when(
      'dividingIntoSlotsBy',
      (condition, schema) =>
        condition[0]?.value === 2
          ? schema.required('Interval minutes is required.')
          : schema.notRequired()
    ),
    noOfSlot: Yup.string().when('dividingIntoSlotsBy', (condition, schema) =>
      condition[0]?.value === 3
        ? schema.required('No of slot is required.')
        : schema.notRequired()
    ),
    limitedTo: Yup.string().when('attendeePerSlot', (condition, schema) =>
      condition[0]?.value === 2
        ? schema.required('Limited to is required.')
        : schema.notRequired()
    ),
    weeklyDays: Yup.array().when('isThisRecurringEvent', (condition, schema) =>
      condition[0]?.value === 2
        ? schema
            .required('Day is required.')
            .min(1, 'Please select at least one standard day.')
        : schema.notRequired()
    ),
    weeklyBasisDayBios: Yup.array().when(
      'isThisRecurringEvent',
      (condition, schema) =>
        condition[0]?.value === 5
          ? schema
              .required('Day is required.')
              .min(1, 'Please select at least one standard day.')
          : schema.notRequired()
    ),
    dateBasic: Yup.object().when(
      ['isThisRecurringEvent', 'monthly'],
      (condition, schema) =>
        condition[0]?.value === 3 && condition[1]?.value === 1
          ? schema.required('Day is required.')
          : schema.notRequired()
    ),
    monthSlot: Yup.object().when(
      ['isThisRecurringEvent', 'monthly'],
      (condition, schema) =>
        condition[0]?.value === 3 && condition[1]?.value === 2
          ? schema.required('Type is required.')
          : schema.notRequired()
    ),
    day: Yup.object().when(
      ['isThisRecurringEvent', 'monthly'],
      (condition, schema) =>
        condition[0]?.value === 3 && condition[1]?.value === 2
          ? schema.required('Day is required.')
          : schema.notRequired()
    ),
    month: Yup.object().when('isThisRecurringEvent', (condition, schema) =>
      condition[0]?.value === 4
        ? schema.required('Month is required.')
        : schema.notRequired()
    ),
    numberOfDay: Yup.object().when(
      'isThisRecurringEvent',
      (condition, schema) =>
        condition[0]?.value === 4
          ? schema.required('Date is required.')
          : schema.notRequired()
    ),
    registration: Yup.string().required(
      'Registration cut off- number of days before the event is required'
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          timeSlotId ? '/events/slots/update' : '/events/slots/create',
          {
            id: timeSlotId ? timeSlotId : UNDEFINED,
            ev_events_id: eventId,
            organization_id: organizationId,
            start_date: passDateFormatInRequest(values?.fromDate),
            start_time: passTimeFormatInRequest(values?.fromHours),
            end_date: passDateFormatInRequest(values?.toDate),
            end_time: passTimeFormatInRequest(values?.toHours),
            dividing_slot_type: values?.dividingIntoSlotsBy?.value,
            slot_interval:
              values?.dividingIntoSlotsBy?.value === 2
                ? values?.intervalsMinutes
                : UNDEFINED,
            slot_total:
              values?.dividingIntoSlotsBy?.value === 3
                ? values?.noOfSlot
                : UNDEFINED,
            attendee_limit_type: values?.attendeePerSlot?.value,
            attendee_limit:
              values?.attendeePerSlot?.value === 2
                ? parseInt(values?.limitedTo)
                : UNDEFINED,
            recurring_pattern_type: values?.isThisRecurringEvent?.value,
            weekly_basis_day:
              values?.isThisRecurringEvent?.value === 2
                ? getMultipleSelectBoxIds(values?.weeklyDays)
                : UNDEFINED,
            weekly_basis_day_bio:
              values?.isThisRecurringEvent?.value === 5
                ? getMultipleSelectBoxIds(values?.weeklyBasisDayBios)
                : UNDEFINED,
            monthly_basis:
              values?.isThisRecurringEvent?.value === 3
                ? values?.monthly?.value
                : UNDEFINED,
            monthly_date_basis:
              values?.isThisRecurringEvent?.value === 3 &&
              values?.monthly?.value === 1
                ? values?.dateBasic?.id
                : UNDEFINED,
            monthly_basis_Type:
              values?.isThisRecurringEvent?.value === 3 &&
              values?.monthly?.value === 2
                ? values?.monthSlot?.id
                : UNDEFINED,
            monthly_basis_day:
              values?.isThisRecurringEvent?.value === 3 &&
              values?.monthly?.value === 2
                ? values?.day?.id
                : UNDEFINED,
            year_basis_month:
              values?.isThisRecurringEvent?.value === 4
                ? values?.month?.id
                : UNDEFINED,
            year_basis_day:
              values?.isThisRecurringEvent?.value === 4
                ? values?.numberOfDay?.id
                : UNDEFINED,
            registration_end: values?.registration || 0,
            itscopy: timeSlotId && isCopy ? 1 : UNDEFINED,
            status: 1,
          },
          timeSlotId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(response?.data?.message);
          dispatch(setEventsListRefetch(true));
          dispatch(setTimeSlotsListRefetch(true));
          return router.push(
            `/events/event-list/${eventId}/view-time-slot${
              tableFilter?.timeSlots || EMPTY_STRING
            }`
          );
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  const delayedQuery = useRef(
    _debounce((formik, value: string, type: number) => {
      generateTimeSlot(formik?.values, value, type);
    }, 1000)
  ).current;

  useEffect(() => {
    if (_includes([2, 3], formik?.values?.dividingIntoSlotsBy?.value)) {
      generateTimeSlot(
        {
          fromDate: formik?.values?.fromDate,
          fromHours: setDatePickerFormat(formik?.values?.fromHours, true),
          toDate: formik?.values?.toDate,
          toHours: setDatePickerFormat(formik?.values?.toHours, true),
          dividingIntoSlotsBy: formik?.values?.dividingIntoSlotsBy,
        },
        formik?.values?.dividingIntoSlotsBy?.value === 2
          ? formik?.values?.intervalsMinutes
          : formik?.values?.noOfSlot,
        formik?.values?.dividingIntoSlotsBy?.value
      );
    }
  }, [formik?.values?.fromHours, formik?.values?.toHours]);

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title={timeSlotId ? 'Edit Slots' : 'Add Slots'} description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {timeSlotId ? 'Edit' : 'Add'} Slots
            </Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text={timeSlotId ? 'Update' : 'Create'}
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              loading={buttonLoading}
              width={85}
            />
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Cancel'
              backgroundColor='var(--color-button-background-secondary)'
              textColor='var(--color-button-text-secondary)'
              borderColor='var(--color-button-background-secondary)'
              onClick={() =>
                router.push(
                  `/events/event-list/${eventId}/view-time-slot${
                    tableFilter?.timeSlots || EMPTY_STRING
                  }`
                )
              }
              width={85}
            />
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <Typography marginBottom={2.5}>
            All fields listed below are required
          </Typography>
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: 6, lg: 3 }}>
              <DatePicker
                formik={formik}
                name='fromDate'
                label='From Date'
                maxDate={setDatePickerFormat(formik?.values?.toDate)}
                marginBottom={15}
                disablePast
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6, lg: 3 }}>
              <TimePicker
                formik={formik}
                name='fromHours'
                label='From Hours'
                placeHolder='HH:MM AM'
                marginBottom={15}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6, lg: 3 }}>
              <DatePicker
                formik={formik}
                name='toDate'
                label='To Date'
                minDate={setDatePickerFormat(formik?.values?.fromDate)}
                marginBottom={15}
                disablePast
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6, lg: 3 }}>
              <TimePicker
                formik={formik}
                name='toHours'
                label='To Hours'
                placeHolder='HH:MM AM'
                marginBottom={15}
                required
              />
            </Grid>
          </Grid>
          <Typography marginBottom={2}>Create Multiple:</Typography>
          <RadioGroupButtons
            label='Dividing Into Slots By'
            list={eventCheckList?.dividingIntoSlotsBy}
            checked={formik?.values?.dividingIntoSlotsBy}
            onClick={(value: any) =>
              formik.setFieldValue('dividingIntoSlotsBy', value)
            }
            keys={[
              eventCheckList?.dividingIntoSlotsBy?.[1]?.name,
              eventCheckList?.dividingIntoSlotsBy?.[2]?.name,
            ]}
            conditionalContent={
              <Box width={{ xs: '100%', sm: 400, md: 400 }}>
                {formik?.values?.dividingIntoSlotsBy?.value === 2 && (
                  <Box>
                    <Input
                      formik={formik}
                      type='number'
                      name='intervalsMinutes'
                      placeHolder='Every ? Minutes'
                      onChange={(value: string) => {
                        formik.setFieldValue('noOfSlot', EMPTY_STRING);
                        formik.setFieldValue('slotDuration', EMPTY_STRING);
                        delayedQuery(formik, value, 2);
                      }}
                      maxLength={4}
                      required
                    />
                    {formik?.values?.intervalCountPerDay !== EMPTY_STRING && (
                      <Typography
                        color='var(--color-button-background-alt)'
                        marginTop={1.25}
                      >
                        Total slots for each day:{' '}
                        {formik?.values?.intervalCountPerDay}
                      </Typography>
                    )}
                  </Box>
                )}
                {formik?.values?.dividingIntoSlotsBy?.value === 3 && (
                  <Box>
                    <Input
                      formik={formik}
                      type='number'
                      name='noOfSlot'
                      placeHolder='Slots'
                      onChange={(value: string) => {
                        formik.setFieldValue('intervalsMinutes', EMPTY_STRING);
                        formik.setFieldValue(
                          'intervalCountPerDay',
                          EMPTY_STRING
                        );
                        delayedQuery(formik, value, 3);
                      }}
                      maxLength={4}
                      required
                    />
                    {formik?.values?.slotDuration !== EMPTY_STRING && (
                      <Typography
                        color='var(--color-button-background-alt)'
                        marginTop={1.25}
                      >
                        Total time interval for each slot is:{' '}
                        {formik?.values?.slotDuration}
                      </Typography>
                    )}
                  </Box>
                )}
              </Box>
            }
            marginBottom={2}
            flexDirection
          />
          <RadioGroupButtons
            label='Attendee Per Slot'
            list={eventCheckList?.attendeePerSlot}
            checked={formik?.values?.attendeePerSlot}
            onClick={(value: any) =>
              formik.setFieldValue('attendeePerSlot', value)
            }
            keys={[eventCheckList?.attendeePerSlot?.[1]?.name]}
            conditionalContent={
              <Box width={{ xs: '100%', sm: 400, md: 400 }}>
                <Input
                  formik={formik}
                  type='number'
                  name='limitedTo'
                  placeHolder='how many?'
                  maxLength={4}
                  required
                />
              </Box>
            }
            marginBottom={2}
            flexDirection
          />
          <RadioGroupButtons
            label='Is This a Recurring Event?'
            list={eventCheckList?.isThisRecurringEvent}
            checked={formik?.values?.isThisRecurringEvent}
            onClick={(value: any) =>
              formik.setFieldValue('isThisRecurringEvent', value)
            }
            keys={[
              eventCheckList?.isThisRecurringEvent?.[1]?.name,
              eventCheckList?.isThisRecurringEvent?.[2]?.name,
              eventCheckList?.isThisRecurringEvent?.[3]?.name,
              eventCheckList?.isThisRecurringEvent?.[4]?.name,
            ]}
            conditionalContent={
              <Box width={{ xs: '100%', sm: 400, md: 400 }}>
                {formik?.values?.isThisRecurringEvent?.value === 2 && (
                  <SelectBox
                    list={DAYS_TYPE}
                    formik={formik}
                    name='weeklyDays'
                    placeHolder='-Select Days-'
                    optionKey='title'
                    multiple
                    required
                  />
                )}
                {formik?.values?.isThisRecurringEvent?.value === 5 && (
                  <SelectBox
                    list={DAYS_TYPE}
                    formik={formik}
                    name='weeklyBasisDayBios'
                    placeHolder='-Select Days-'
                    optionKey='title'
                    multiple
                    required
                  />
                )}
                {formik?.values?.isThisRecurringEvent?.value === 3 && (
                  <RadioGroupButtons
                    list={eventCheckList?.monthly}
                    checked={formik?.values?.monthly}
                    onClick={(value: any) =>
                      formik.setFieldValue('monthly', value)
                    }
                    keys={[
                      eventCheckList?.monthly?.[0]?.name,
                      eventCheckList?.monthly?.[1]?.name,
                    ]}
                    conditionalContent={
                      <Box width={{ xs: '100%', sm: 400, md: 400 }}>
                        {formik?.values?.isThisRecurringEvent?.value === 3 &&
                          formik?.values?.monthly?.value === 1 && (
                            <SelectBox
                              list={numberOfDays(1)}
                              formik={formik}
                              name='dateBasic'
                              placeHolder='-Select Date-'
                              optionKey='title'
                              required
                            />
                          )}
                        {formik?.values?.isThisRecurringEvent?.value === 3 &&
                          formik?.values?.monthly?.value === 2 && (
                            <Grid container spacing={2.5}>
                              <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                                <SelectBox
                                  list={MONTH_SLOT_TYPE}
                                  formik={formik}
                                  name='monthSlot'
                                  placeHolder='-Select Type-'
                                  optionKey='title'
                                  required
                                />
                              </Grid>
                              <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                                <SelectBox
                                  list={DAYS_TYPE}
                                  formik={formik}
                                  name='day'
                                  placeHolder='-Select Day-'
                                  optionKey='title'
                                  required
                                />
                              </Grid>
                            </Grid>
                          )}
                      </Box>
                    }
                    flexDirection
                  />
                )}
                {formik?.values?.isThisRecurringEvent?.value === 4 && (
                  <Grid container spacing={2.5}>
                    <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                      <SelectBox
                        list={MONTH_TYPE}
                        formik={formik}
                        name='month'
                        placeHolder='-Select Month-'
                        optionKey='title'
                        required
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                      <SelectBox
                        list={numberOfDays(formik?.values?.month?.id)}
                        formik={formik}
                        name='numberOfDay'
                        placeHolder='-Select Date-'
                        optionKey='title'
                        required
                      />
                    </Grid>
                  </Grid>
                )}
              </Box>
            }
            marginBottom={2}
            flexDirection
          />
          <Input
            formik={formik}
            type='number'
            name='registration'
            label='Registration Cut Off- Number Of Days Before The Event'
            placeHolder='Days'
            maxLength={4}
            required
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  CreateForm,
  modulesAccess?.events?.eventList?.viewTimeSlot?.add
);
