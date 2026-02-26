'use client';

import Button from '@/components/Button';
import PageContainer from '@/components/Container/pageContainer';
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';
import {
  BUTTON_TYPE,
  DATE_FORMATE,
  DAYS_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  MONTH_SLOT_TYPE,
  MONTH_TYPE,
  NULL,
  TIME_FORMATE,
  UNDEFINED,
} from '@common/constants/defaults';
import { eventCheckList } from '@common/mocks/events';
import { ORG_ROUTE } from '@/utils/routeConstant';
import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import { useParams, useRouter } from 'next/navigation';
import { Fragment, useEffect, useRef, useState } from 'react';
import * as Yup from 'yup';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';
import _debounce from 'lodash/debounce';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  convertStringToArray,
  getMultipleSelectBoxIds,
  numberOfDays,
} from '@common/helpers/defaults';
import { setDatePicker } from '@common/helpers/date';
import RadioButton from '@/components/RadioButton';
import Typography from '@mui/material/Typography';
import { useTranslation } from '@/contexts/LangContext';
import useLangTranslation from '@/contexts/useLangTranslation';
import _map from 'lodash/map';
import DatePicker from '@/components/DatePicker';
import moment from 'moment';
import TimePicker from '@/components/TimePicker';
import Grid from '@mui/material/Grid';
import FocusError from '@/components/FocusError';
import {
  addUpdateSlots,
  generateSlotTime,
  getOneSlot,
} from '@/redux/actions/oragnizationActions/Events';
import useAuth from '@/contexts/useAuth';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const AddTimeSlot = () => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Events'],
    },
  });
  const { t } = useTranslation();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { id, eventId } = useParams<{
    id: string[];
    eventId: string;
  }>();
  const editId = _size(id) > 0 ? parseInt(id[0] ?? '') : NULL;
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const validationSchema = Yup.object().shape({
    fromDate: Yup.date()
      .required('From Date Is Required.')
      .test(
        'is-before-toDate',
        'From Date must be before to date',
        (value, context) => {
          const { toDate } = context.parent;
          if (toDate && value) {
            return moment(value).isSameOrBefore(moment(toDate));
          }
          return true;
        }
      ),
    toDate: Yup.date()
      .required('To Date Is Required.')
      .test(
        'is-after-fromDate',
        'To Date must be after from date',
        (value, context) => {
          const { fromDate } = context.parent;
          if (fromDate && value) {
            return moment(value).isSameOrAfter(moment(fromDate));
          }
          return true;
        }
      ),
    fromHours: Yup.string().required('Start time Is Required'),
    toHours: Yup.string().required('End time Is Required'),
    intervalsMinutes: Yup.string().when(
      'dividingIntoSlotsBy',
      (condition, schema) =>
        condition[0] === 2
          ? schema.required('Interval minutes Is Required.')
          : schema.notRequired()
    ),
    noOfSlot: Yup.string().when('dividingIntoSlotsBy', (condition, schema) =>
      condition[0] === 3
        ? schema.required('No of slot Is Required.')
        : schema.notRequired()
    ),
    limitedTo: Yup.string().when('attendeePerSlot', (condition, schema) =>
      condition[0] === 2
        ? schema.required('Limited to Is Required.')
        : schema.notRequired()
    ),
    weeklyDays: Yup.array().when('isThisRecurringEvent', (condition, schema) =>
      condition[0] === 2
        ? schema
            .required('Day Is Required.')
            .min(1, 'Please select at least one standard day.')
        : schema.notRequired()
    ),
    weeklyBasisDayBios: Yup.array().when(
      'isThisRecurringEvent',
      (condition, schema) =>
        condition[0] === 5
          ? schema
              .required('Day Is Required.')
              .min(1, 'Please select at least one standard day.')
          : schema.notRequired()
    ),
    dateBasic: Yup.object().when(
      ['isThisRecurringEvent', 'monthly'],
      (condition, schema) =>
        condition[0] === 3 && condition[1] === 1
          ? schema.required('Day Is Required.')
          : schema.notRequired()
    ),
    monthSlot: Yup.object().when(
      ['isThisRecurringEvent', 'monthly'],
      (condition, schema) =>
        condition[0] === 3 && condition[1] === 2
          ? schema.required('Type Is Required.')
          : schema.notRequired()
    ),
    day: Yup.object().when(
      ['isThisRecurringEvent', 'monthly'],
      (condition, schema) =>
        condition[0] === 3 && condition[1] === 2
          ? schema.required('Day Is Required.')
          : schema.notRequired()
    ),
    month: Yup.object().when('isThisRecurringEvent', (condition, schema) =>
      condition[0] === 4
        ? schema.required('Month Is Required.')
        : schema.notRequired()
    ),
    numberOfDay: Yup.object().when(
      'isThisRecurringEvent',
      (condition, schema) =>
        condition[0] === 4
          ? schema.required('Date Is Required.')
          : schema.notRequired()
    ),
    registration: Yup.number().required('Registration Is Required.'),
  });

  const handleSubmit = async (values: any) => {
    setLoading(true);
    const payload = {
      id: editId || UNDEFINED,
      organization_id: user.org_id || UNDEFINED,
      ev_events_id: eventId ? parseInt(eventId) : UNDEFINED,
      start_date: values?.fromDate
        ? moment(values?.fromDate).format(DATE_FORMATE.YYYY_MM_DD)
        : UNDEFINED,
      start_time: values?.fromHours
        ? moment(values?.fromHours).format(TIME_FORMATE.HH_MM_SS)
        : UNDEFINED,
      end_date: values?.toDate
        ? moment(values?.toDate).format(DATE_FORMATE.YYYY_MM_DD)
        : UNDEFINED,
      end_time: values?.toHours
        ? moment(values?.toHours).format(TIME_FORMATE.HH_MM_SS)
        : UNDEFINED,
      dividing_slot_type: values?.dividingIntoSlotsBy,
      slot_interval:
        values?.dividingIntoSlotsBy === 2
          ? values?.intervalsMinutes
          : UNDEFINED,
      slot_total:
        values?.dividingIntoSlotsBy === 3 ? values?.noOfSlot : UNDEFINED,
      attendee_limit_type: values?.attendeePerSlot,
      attendee_limit:
        values?.attendeePerSlot === 2 ? values?.limitedTo : UNDEFINED,
      recurring_pattern_type: values?.isThisRecurringEvent,
      weekly_basis_day:
        values?.isThisRecurringEvent === 2
          ? getMultipleSelectBoxIds(values?.weeklyDays, 'id')
          : UNDEFINED,
      weekly_basis_day_bio:
        values?.isThisRecurringEvent === 5
          ? getMultipleSelectBoxIds(values?.weeklyBasisDayBios, 'id')
          : UNDEFINED,
      monthly_basis: values?.monthly,
      monthly_date_basis:
        values?.isThisRecurringEvent === 3 && values?.monthly === 1
          ? values?.dateBasic?.id
          : UNDEFINED,
      monthly_basis_Type:
        values?.isThisRecurringEvent === 3 && values?.monthly === 2
          ? values?.monthSlot?.id
          : UNDEFINED,
      monthly_basis_day:
        values?.isThisRecurringEvent === 3 && values?.monthly === 2
          ? values?.day?.id
          : UNDEFINED,
      year_basis_day:
        values?.isThisRecurringEvent === 4
          ? values?.numberOfDay?.id
          : UNDEFINED,
      year_basis_month:
        values?.isThisRecurringEvent === 4 ? values?.month?.id : UNDEFINED,
      registration_end: values?.registration || 0,
      status: values?.status || UNDEFINED,
    };
    const res = await addUpdateSlots(addUpdateQuery, payload, editId);
    if (res?.success === 1) {
      successToast(res?.message);
      router.push(`${ORG_ROUTE.EVENTS}/${eventId}/view-time-slots`);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const formik = useFormik({
    initialValues: {
      fromDate: NULL,
      fromHours: moment(),
      toDate: NULL,
      toHours: moment(),
      dividingIntoSlotsBy: eventCheckList?.dividingIntoSlotsBy[0]?.value,
      intervalsMinutes: EMPTY_STRING,
      noOfSlot: EMPTY_STRING,
      attendeePerSlot: eventCheckList?.attendeePerSlot[0]?.value,
      limitedTo: EMPTY_STRING,
      isThisRecurringEvent: eventCheckList?.isThisRecurringEvent[0]?.value,
      weeklyDays: EMPTY_ARRAY,
      weeklyBasisDayBios: EMPTY_ARRAY,
      month: NULL,
      numberOfDay: NULL,
      monthly: eventCheckList?.monthly[0]?.value,
      dateBasic: NULL,
      monthSlot: NULL,
      day: NULL,
      registration: EMPTY_STRING,
      intervalCountPerDay: EMPTY_STRING,
      slotDuration: EMPTY_STRING,
      status: 1,
    } as any,
    validationSchema,
    onSubmit: handleSubmit,
  });

  useEffect(() => {
    if (editId) setDefaultValues(editId);
  }, [editId]);

  const setDefaultValues = async (editId: number) => {
    setLoading(true);
    const payload = { id: editId, ev_events_id: eventId, org_id: user?.org_id };
    const res = await getOneSlot(getOneQuery, payload);
    if (res?.success === 1) {
      const selectedDayIds = convertStringToArray(res?.data?.weekly_basis_day);
      const selectedDayBioIds = convertStringToArray(
        res?.data?.weekly_basis_day_bio
      );
      formik.setFieldValue('fromDate', setDatePicker(res?.data?.start_date));
      formik.setFieldValue(
        'fromHours',
        moment(res?.data?.start_time, TIME_FORMATE.HH_MM_A)
      );
      formik.setFieldValue('toDate', setDatePicker(res?.data?.end_date));
      formik.setFieldValue(
        'toHours',
        moment(res?.data?.end_time, TIME_FORMATE.HH_MM_A)
      );
      formik.setFieldValue(
        'dividingIntoSlotsBy',
        res?.data?.dividing_slot_type
      );
      formik.setFieldValue(
        'intervalsMinutes',
        res?.data?.slot_interval || EMPTY_STRING
      );
      formik.setFieldValue('noOfSlot', res?.data?.slot_total || EMPTY_STRING);
      if (_includes([2, 3], res?.data?.dividing_slot_type)) {
        generateTimeSlot(
          {
            fromDate: res?.data?.start_date,
            fromHours: moment(res?.data?.start_time, TIME_FORMATE.HH_MM_A),
            toDate: res?.data?.end_date,
            toHours: moment(res?.data?.end_time, TIME_FORMATE.HH_MM_A),
            dividingIntoSlotsBy: res?.data?.dividing_slot_type,
          },
          res?.data?.dividing_slot_type === 2
            ? res?.data?.slot_interval
            : res?.data?.slot_total,
          res?.data?.dividing_slot_type
        );
      }
      formik.setFieldValue('attendeePerSlot', res?.data?.attendee_limit_type);
      formik.setFieldValue(
        'limitedTo',
        res?.data?.attendee_limit || EMPTY_STRING
      );
      formik.setFieldValue(
        'isThisRecurringEvent',
        res?.data?.recurring_pattern_type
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
      formik.setFieldValue('monthly', res?.data?.monthly_basis);
      formik.setFieldValue(
        'dateBasic',
        _find(
          numberOfDays(1),
          (list) => list?.id === res?.data?.monthly_date_basis
        ) || NULL
      );
      formik.setFieldValue(
        'monthSlot',
        _find(
          MONTH_SLOT_TYPE,
          (list) => list?.id === res?.data?.monthly_basis_Type
        ) || NULL
      );
      formik.setFieldValue(
        'day',
        _find(DAYS_TYPE, (list) => list?.id === res?.data?.monthly_basis_day) ||
          NULL
      );
      formik.setFieldValue(
        'month',
        _find(MONTH_TYPE, (list) => list?.id === res?.data?.year_basis_month) ||
          NULL
      );
      formik.setFieldValue(
        'numberOfDay',
        _find(
          numberOfDays(formik?.values?.month?.id),
          (list) => list?.id === res?.data?.year_basis_day
        ) || NULL
      );
      formik.setFieldValue('registration', res?.data?.registration_end || '0');
      formik.setFieldValue('status', res?.data?.status);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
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
        (dividingIntoSlotsBy === 2 && intervalsMinutes) ||
        (dividingIntoSlotsBy === 3 && noOfSlot)
      ) {
        const payload = {
          total_slots: true,
          start_date: moment(fromDate).format(DATE_FORMATE.YYYY_MM_DD),
          start_time: moment(fromHours).format(TIME_FORMATE.HH_MM_SS),
          end_date: moment(toDate).format(DATE_FORMATE.YYYY_MM_DD),
          end_time: moment(toHours).format(TIME_FORMATE.HH_MM_SS),
          interval_in_minutes: intervalsMinutes || UNDEFINED,
          slot_count: noOfSlot || UNDEFINED,
        };
        const res = await generateSlotTime(addUpdateQuery, payload);
        if (res?.success === 1) {
          if (type === 2) {
            formik.setFieldValue(
              'intervalCountPerDay',
              res?.data?.interval_count_per_day
            );
          } else {
            formik.setFieldValue('slotDuration', res?.data?.slotDuration);
          }
        } else {
          serverErrorToast(res);
        }
      }
    } else {
      formik.setFieldValue('intervalCountPerDay', EMPTY_STRING);
      formik.setFieldValue('slotDuration', EMPTY_STRING);
    }
  };

  const delayedQuery = useRef(
    _debounce((formik, value: string, type: number) => {
      generateTimeSlot(formik?.values, value, type);
    }, 1000)
  ).current;

  const handleTimeChange = () => {
    if (formik?.values?.dividingIntoSlotsBy === 2) {
      formik.setFieldValue('noOfSlot', EMPTY_STRING);
      formik.setFieldValue('slotDuration', EMPTY_STRING);
      delayedQuery(formik, formik.values?.intervalsMinutes, 2);
      return;
    }
    if (formik?.values?.dividingIntoSlotsBy === 3) {
      formik.setFieldValue('intervalsMinutes', EMPTY_STRING);
      formik.setFieldValue('intervalCountPerDay', EMPTY_STRING);
      delayedQuery(formik, formik.values?.noOfSlot, 3);
      return;
    }
  };

  return (
    <PageContainer moduleTitle='Events' pageTitle='Add Slots' plugin='Events'>
      <Stack
        component={'form'}
        onSubmit={formik.handleSubmit}
        direction={'column'}
        gap={'16px'}
      >
        <FocusError formik={formik} />
        <Stack
          direction={{ md: 'column', lg: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <Stack gap={'14px'} width={'100%'}>
            <Typography color={'var(--placeholder-text-color)'}>
              {t('Event Start date and time')}
            </Typography>
            <Grid container columnSpacing={'24px'} rowSpacing={'16px'}>
              <Grid size={{ xs: 12, md: 6 }}>
                <DatePicker
                  formik={formik}
                  name='fromDate'
                  label='From Date'
                  disablePast
                  required
                  onBlur={handleTimeChange}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TimePicker
                  formik={formik}
                  name='fromHours'
                  label='From Hours'
                  onBlur={handleTimeChange}
                  required
                />
              </Grid>
            </Grid>
          </Stack>
          <Stack gap={'14px'} width={'100%'}>
            <Typography color={'var(--placeholder-text-color)'}>
              {t('Event End date and time')}
            </Typography>
            <Grid container columnSpacing={'24px'} rowSpacing={'16px'}>
              <Grid size={{ xs: 12, md: 6 }}>
                <DatePicker
                  formik={formik}
                  name='toDate'
                  label='To Date'
                  disablePast
                  required
                  minDate={formik?.values?.fromDate}
                  onBlur={handleTimeChange}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TimePicker
                  formik={formik}
                  name='toHours'
                  label='To Hours'
                  onBlur={handleTimeChange}
                  required
                />
              </Grid>
            </Grid>
          </Stack>
        </Stack>
        <RadioButton
          formik={formik}
          list={eventCheckList?.dividingIntoSlotsBy}
          label={'Dividing Into Slots By'}
          name={`dividingIntoSlotsBy`}
          size={'small'}
        />
        {formik?.values?.dividingIntoSlotsBy === 2 && (
          <Stack>
            <Input
              formik={formik}
              type='number'
              name='intervalsMinutes'
              label='Intervals(Minutes)'
              onChange={(value: string) => {
                formik.setFieldValue('noOfSlot', EMPTY_STRING);
                formik.setFieldValue('slotDuration', EMPTY_STRING);
                delayedQuery(formik, value, 2);
              }}
              required
              mb={formik?.values?.intervalCountPerDay ? 15 : 10}
            />
            {formik?.values?.intervalCountPerDay !== EMPTY_STRING && (
              <Typography marginBottom={1}>
                {t('Total slots for each day:')}{' '}
                {formik?.values?.intervalCountPerDay}
              </Typography>
            )}
          </Stack>
        )}
        {formik?.values?.dividingIntoSlotsBy === 3 && (
          <Stack>
            <Input
              formik={formik}
              type='number'
              name='noOfSlot'
              label='No. of Slots'
              onChange={(value: string) => {
                formik.setFieldValue('intervalsMinutes', EMPTY_STRING);
                formik.setFieldValue('intervalCountPerDay', EMPTY_STRING);
                delayedQuery(formik, value, 3);
              }}
              mb={formik?.values?.slotDuration ? 15 : 10}
              required
            />
            {formik?.values?.slotDuration !== EMPTY_STRING && (
              <Typography marginBottom={1}>
                {t('Total time interval for each slot is:')}{' '}
                {formik?.values?.slotDuration}
              </Typography>
            )}
          </Stack>
        )}
        <RadioButton
          formik={formik}
          list={eventCheckList?.attendeePerSlot}
          label={'Attendee Per Slot'}
          name={`attendeePerSlot`}
          size={'small'}
        />
        {formik?.values?.attendeePerSlot === 2 && (
          <Input
            formik={formik}
            type='number'
            name='limitedTo'
            label='Limited To'
            required
          />
        )}
        <RadioButton
          formik={formik}
          list={eventCheckList?.isThisRecurringEvent}
          label={'Is This a Recurring Event?'}
          name={`isThisRecurringEvent`}
          size={'small'}
        />
        {formik?.values?.isThisRecurringEvent === 2 && (
          <SelectBox
            list={DAYS_TYPE}
            formik={formik}
            name='weeklyDays'
            label='Days'
            placeHolder='-Select Days-'
            optionKey='title'
            multiple
            mb={'0'}
            required
          />
        )}
        {formik?.values?.isThisRecurringEvent === 5 && (
          <SelectBox
            list={DAYS_TYPE}
            formik={formik}
            name='weeklyBasisDayBios'
            label='Days'
            placeHolder='-Select Days-'
            optionKey='title'
            multiple
            mb={'0'}
            required
          />
        )}
        {formik?.values?.isThisRecurringEvent === 3 && (
          <Fragment>
            <RadioButton
              formik={formik}
              list={eventCheckList?.monthly}
              label={'Is This Recurring Event?'}
              name={`monthly`}
              size={'small'}
            />
            {formik?.values?.monthly === 1 && (
              <SelectBox
                list={numberOfDays(1)}
                formik={formik}
                name='dateBasic'
                label='Select Day'
                placeHolder='-Select Date-'
                optionKey='title'
                mb={'0'}
                required
              />
            )}
            {formik?.values?.monthly === 2 && (
              <Grid container columnSpacing={'24px'} rowSpacing={'16px'}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <SelectBox
                    list={MONTH_SLOT_TYPE}
                    formik={formik}
                    name='monthSlot'
                    label='Select Type'
                    placeHolder='-Select Type-'
                    optionKey='title'
                    mb={'0'}
                    required
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <SelectBox
                    list={DAYS_TYPE}
                    formik={formik}
                    name='day'
                    label='Select Day'
                    placeHolder='-Select Day-'
                    optionKey='title'
                    mb={'0'}
                    required
                  />
                </Grid>
              </Grid>
            )}
          </Fragment>
        )}

        {formik?.values?.isThisRecurringEvent === 4 && (
          <Grid container columnSpacing={'24px'} rowSpacing={'16px'}>
            <Grid size={{ xs: 12, md: 6 }}>
              <SelectBox
                list={MONTH_TYPE}
                formik={formik}
                name='month'
                label='Select Month'
                placeHolder='-Select Month-'
                optionKey='title'
                mb={'0'}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <SelectBox
                list={numberOfDays(formik.values?.month?.id || 1)}
                formik={formik}
                name='numberOfDay'
                label='Select Date'
                placeHolder='-Select Date-'
                mb={'0'}
                optionKey='title'
                required
              />
            </Grid>
          </Grid>
        )}

        <Input
          formik={formik}
          type='number'
          name='registration'
          label='Registration Cut Off- Number Of Days Before The Event'
          placeHolder='Days'
          required
        />

        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            formik={formik}
            effect='progress'
            text={editId ? 'Update' : 'Save'}
            width={119}
          />
          <Button
            className='outline-primary'
            text='Cancel'
            onClick={() => {
              router.push(`${ORG_ROUTE.EVENTS}/${eventId}/view-time-slots`);
            }}
          />
        </Stack>
      </Stack>
    </PageContainer>
  );
};

export default WithRole(AddTimeSlot, modulesAccess.event);
