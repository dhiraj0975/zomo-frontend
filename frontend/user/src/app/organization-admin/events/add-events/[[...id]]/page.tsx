'use client';

import Button from '@/components/Button';
import PageContainer from '@/components/Container/pageContainer';
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';
import {
  BUTTON_TYPE,
  DATE_FORMATE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import { countryList, eligibilityList } from '@common/mocks/defaults';
import { eventCheckList } from '@common/mocks/events';
import { ORG_ROUTE } from '@/utils/routeConstant';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import { useParams, useRouter } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import * as Yup from 'yup';
import _size from 'lodash/size';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';
import _isEmpty from 'lodash/isEmpty';
import { useDispatch, useSelector, RootState } from '@/redux/store';
import AttachMoneyOutlinedIcon from '@mui/icons-material/AttachMoneyOutlined';
import ControlledCheckbox from '@/components/CheckBox';
import {
  getDepartmentsList,
  getLocationsList,
} from '@/redux/actions/oragnizationActions/organization';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  getHealthPlansList,
  getUsersList,
} from '@/redux/actions/oragnizationActions/users';
import {
  addUpdateEvents,
  getEventsCategoriesList,
  getOneEvent,
} from '@/redux/actions/oragnizationActions/Events';
import {
  addHttpURL,
  getMultipleSelectBoxIds,
  isInvalidNumber,
} from '@common/helpers/defaults';
import { setDatePicker } from '@common/helpers/date';
import RadioButton from '@/components/RadioButton';
import TextFormatter from '@/components/TextFormatter';
import Typography from '@mui/material/Typography';
import { useTranslation } from '@/contexts/LangContext';
import useLangTranslation from '@/contexts/useLangTranslation';
import _map from 'lodash/map';
import _find from 'lodash/find';
import DatePicker from '@/components/DatePicker';
import moment from 'moment';
import Grid from '@mui/material/Grid';
import FocusError from '@/components/FocusError';
import { setTimeZonesList } from '@/redux/slices/commonSlice';
import {
  formatCurrency,
  formatCurrencyIntoNumber,
} from '@common/helpers/setCurrency';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';
import ZipPostalCodeVerification from '@/components/ZipPostalCodeVerification';

const EventLoader = () => {
  return (
    <Fragment>
      <Skeleton variant='rounded' height={56} />
      <Skeleton variant='rounded' height={150} />
      <Stack direction={{ sm: 'column', md: 'row' }} gap={'16px'}>
        <Skeleton variant='rounded' height={56} width={'100%'} />
        <Skeleton variant='rounded' height={56} width={'100%'} />
      </Stack>
      <Skeleton variant='rounded' height={56} />
      <Stack direction={{ sm: 'column', md: 'row' }} gap={'16px'}>
        <Skeleton variant='rounded' height={56} width={'100%'} />
        <Skeleton variant='rounded' height={56} width={'100%'} />
        <Skeleton variant='rounded' height={56} width={'100%'} />
        <Skeleton variant='rounded' height={56} width={'100%'} />
      </Stack>
      <Skeleton variant='rounded' height={56} />
      <Stack direction={{ sm: 'column', md: 'row' }} gap={'16px'}>
        <Skeleton variant='rounded' height={56} width={'100%'} />
        <Skeleton variant='rounded' height={56} width={'100%'} />
      </Stack>
      <Skeleton variant='rounded' height={56} />
      <Skeleton variant='rounded' height={500} width={'100%'} />
      <Skeleton variant='rounded' height={150} width={'100%'} />
      <Skeleton variant='rounded' height={56} width={'100%'} />
      <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
        <Skeleton variant='rounded' height={56} width={119} />
        <Skeleton variant='rounded' height={56} width={119} />
      </Stack>
    </Fragment>
  );
};

const AddEvents = () => {
  const { addUpdateQuery, getListQuery, getOneQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Events'],
    },
  });
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [addLoading, setAddLoading] = useState(false);
  const [locLoading, setLocLoading] = useState(false);
  const [locationList, setLocationList] = useState<any>([]);
  const [deptLoading, setDeptLoading] = useState(false);
  const [departmentList, setDepartmentList] = useState<any>([]);
  const [userLoading, setUserLoading] = useState(false);
  const [usersList, setUsersList] = useState(EMPTY_ARRAY);
  const [categoriesLoading, setCategoriesLoading] = useState(false);
  const [eventCategoriesList, setEventCategoriesList] = useState(EMPTY_ARRAY);
  const [healthLoading, setHealthLoading] = useState(false);
  const [healthPlanList, setHealthPlanList] = useState<any>([]);
  const [zipPostalCodeVerify, setZipPostalCodeVerify] = useState(false);

  const { id } = useParams<any>();
  const editId = _size(id) > 0 ? parseInt(id[0]) : NULL;
  const router = useRouter();
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const dispatch = useDispatch();
  const { isLoading, timeZonesList } = useSelector(
    (state: RootState) => state.commonSlice
  );

  const validationSchema = Yup.object().shape({
    event_name: Yup.string().required('Event Name Is Required.'),
    event_description: Yup.string().required('Event Description Is Required.'),
    event_timezone: Yup.object().required('Timezone Is Required.'),
    event_address: Yup.string().required('Address Is Required.'),
    event_city: Yup.string().required('City Is Required.'),
    event_state: Yup.string().required('State Is Required.'),
    event_zipcode: Yup.string().test(
      'zip-code',
      'Please verify zip/postal code.',
      () => {
        return zipPostalCodeVerify;
      }
    ),
    user_id: Yup.object().required('Event Coordinator Is Required.'),
    user_email: Yup.string()
      .email('invalid Email')
      .required('Event Coordinator Email Is Required.'),
    eligibility: Yup.object().required('Eligibility Is Required.'),
    event_type: Yup.object().required('Event type Is Required.'),
    booking_price: Yup.string()
      .notRequired()
      .test(
        'booking_price',
        'Booking price must be at least 1.',
        (value: any) => {
          if (!value) return true; // Allow empty values since it's not required
          const numericValue = parseFloat(value.replace(/,/g, '')); // Remove commas
          return !isInvalidNumber(numericValue) && numericValue >= 1;
        }
      ),
    location: Yup.array().when('all_locations', (condition: any, schema) =>
      !condition[0]
        ? schema
            .min(
              1,
              'Please Select At Least One Location Or Select All Locations'
            )
            .required('Location Is Required.')
        : schema.notRequired()
    ),
    department: Yup.array().when('all_departments', (condition: any, schema) =>
      !condition[0]
        ? schema
            .min(
              1,
              'Please Select At Least One Department Or Select All Departments'
            )
            .required('Department Is Required.')
        : schema.notRequired()
    ),
    external_link: Yup.string()
      .url('Invalid URL')
      .when('event_type', (condition: any, schema) =>
        condition[0]?.id === 2
          ? schema.required('External Link Is Required.')
          : schema.notRequired()
      ),
    start_date: Yup.date()
      .nullable()
      .test(
        'is-before-end_date',
        'From date must be before to date',
        (value, context) => {
          const { end_date } = context.parent;
          if (end_date && value) {
            return moment(value).isSameOrBefore(moment(end_date));
          }
          return true;
        }
      ),
    end_date: Yup.date()
      .nullable()
      .test(
        'is-after-start_date',
        'To date must be after from date',
        (value, context) => {
          const { start_date } = context.parent;
          if (start_date && value) {
            return moment(value).isSameOrAfter(moment(start_date));
          }
          return true;
        }
      ),
  });

  const handleSubmit = async (values: any) => {
    setAddLoading(true);
    const payload = {
      id: editId || UNDEFINED,
      organization_id: user.org_id,
      created_by_user_id: user.id,
      event_name: values?.event_name || EMPTY_STRING,
      event_description: values?.event_description || EMPTY_STRING,
      event_timezone: values?.event_timezone?.id || UNDEFINED,
      event_location: values?.event_location || EMPTY_STRING,
      event_address: values?.event_address || EMPTY_STRING,
      event_city: values?.event_city || EMPTY_STRING,
      event_state: values?.event_statecode || EMPTY_STRING,
      event_zipcode: values?.event_zipcode || EMPTY_STRING,
      booking_price: values?.booking_price
        ? formatCurrencyIntoNumber(values?.booking_price)
        : EMPTY_STRING,
      all_locations:
        values.all_locations || _size(values?.location) === 0
          ? 'all_loc'
          : getMultipleSelectBoxIds(values?.location),
      all_departments:
        values.all_departments || _size(values?.department) === 0
          ? 'all_dept'
          : getMultipleSelectBoxIds(values?.department),
      user_id: values?.user_id?.full_name,
      user_email: values?.user_email,
      eligibility: values?.eligibility?.id,
      reminder: !_isEmpty(values?.reminder)
        ? JSON.stringify(_map(values?.reminder, 'id'))
        : '',
      event_type: values?.event_type?.id,
      external_link:
        values?.event_type?.id === 2 ? values?.external_link : UNDEFINED,
      tot_register:
        values?.event_type?.id === 3 ? values?.tot_register : UNDEFINED,
      category_id: values?.category_id?.id || NULL,
      start_date:
        values?.event_type?.id !== 3 && values?.start_date
          ? moment(values.start_date).format(DATE_FORMATE.YYYY_MM_DD)
          : UNDEFINED,
      end_date:
        values?.event_type?.id !== 3 && values?.end_date
          ? moment(values.end_date).format(DATE_FORMATE.YYYY_MM_DD)
          : UNDEFINED,
      signup_more_time: values?.signup_more_time,
      register_count:
        values?.signup_more_time === 2 ? values?.register_count : UNDEFINED,
      subject: values?.subject || EMPTY_STRING,
      message: values?.message || EMPTY_STRING,
      ics_message: values?.ics_message || EMPTY_STRING,
      healthplanname: _map(values.healthplanname, 'name'),
      status: values.status || UNDEFINED,
    };

    const res = await addUpdateEvents(addUpdateQuery, payload, editId);
    if (res?.success === 1) {
      successToast(res?.message);
      router.push(ORG_ROUTE.EVENTS);
    } else {
      serverErrorToast(res);
    }
    setAddLoading(false);
  };

  const formik = useFormik({
    initialValues: {
      event_name: EMPTY_STRING,
      event_description: EMPTY_STRING,
      event_timezone: NULL,
      event_location: EMPTY_STRING,
      event_address: EMPTY_STRING,
      country: countryList[0],
      event_city: EMPTY_STRING,
      event_state: EMPTY_STRING,
      event_statecode: EMPTY_STRING,
      event_zipcode: EMPTY_STRING,
      meetingRoom: EMPTY_STRING,
      booking_price: EMPTY_STRING,
      all_locations: 0,
      location: EMPTY_ARRAY,
      all_departments: 0,
      department: EMPTY_ARRAY,
      user_id: NULL,
      user_email: EMPTY_STRING,
      eligibility: eligibilityList[0],
      reminder: EMPTY_ARRAY,
      event_type: eventCheckList.eventTypeList[0],
      external_link: EMPTY_STRING,
      tot_register: NULL,
      category_id: NULL,
      signup_more_time: eventCheckList.eventSignUpOption[0]?.value,
      register_count: NULL,
      subject: EMPTY_STRING,
      message: EMPTY_STRING,
      ics_message: EMPTY_STRING,
      healthplanname: EMPTY_ARRAY,
      start_date: NULL,
      end_date: NULL,
      status: 1,
    },
    validationSchema,
    onSubmit: handleSubmit,
  });

  useEffect(() => {
    if (editId) setDefaultValues(editId);
  }, [editId]);

  const setDefaultValues = async (editId: number) => {
    setLoading(true);
    const res = await getOneEvent(getOneQuery, {
      id: editId,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      const selectedReminder = res?.data?.reminder
        ? JSON.parse(res?.data?.reminder)
        : EMPTY_ARRAY;

      const healthPlans: any = _map(res?.data?.healthplanname, (list) => {
        return { id: list, name: list };
      });
      formik.setFieldValue('event_name', res?.data?.event_name || EMPTY_STRING);
      formik.setFieldValue(
        'event_description',
        res?.data?.event_description || EMPTY_STRING
      );
      formik.setFieldValue('event_timezone', res?.data?.event_timezone || NULL);
      formik.setFieldValue(
        'event_location',
        res?.data?.event_location || EMPTY_STRING
      );
      formik.setFieldValue(
        'event_address',
        res?.data?.event_address || EMPTY_STRING
      );
      formik.setFieldValue('event_city', res?.data?.event_city || EMPTY_STRING);
      formik.setFieldValue(
        'event_state',
        res?.data?.event_state || EMPTY_STRING
      );
      formik.setFieldValue(
        'event_statecode',
        res?.data?.event_statecode || EMPTY_STRING
      );
      formik.setFieldValue(
        'event_zipcode',
        res?.data?.event_zipcode || EMPTY_STRING
      );
      formik.setFieldValue(
        'booking_price',
        res?.data?.booking_price
          ? formatCurrency(res?.data?.booking_price)
          : EMPTY_STRING
      );
      formik.setFieldValue(
        'all_locations',
        res?.data?.all_locations === 'all_loc' ? 1 : 0
      );
      formik.setFieldValue('location', res?.data?.locations || EMPTY_ARRAY);
      formik.setFieldValue(
        'all_departments',
        res?.data?.all_departments === 'all_dept' ? 1 : 0
      );
      formik.setFieldValue('department', res?.data?.departments || EMPTY_ARRAY);
      formik.setFieldValue(
        'user_id',
        res?.data?.user_id ? { full_name: res?.data?.user_id } : NULL
      );
      formik.setFieldValue('user_email', res?.data?.user_email || EMPTY_STRING);
      formik.setFieldValue(
        'eligibility',
        _find(eligibilityList, (list) => list?.id === res?.data?.eligibility) ||
          eligibilityList[0]
      );
      formik.setFieldValue(
        'reminder',
        _filter(eventCheckList.reminderList, (list: any) =>
          _includes(selectedReminder, list?.id)
        ) || EMPTY_ARRAY
      );
      formik.setFieldValue(
        'event_type',
        _find(
          eventCheckList.eventTypeList,
          (list) => list?.id === res?.data?.event_type
        ) || eventCheckList.eventTypeList[0]
      );
      formik.setFieldValue(
        'external_link',
        res?.data?.external_link || EMPTY_STRING
      );
      formik.setFieldValue('tot_register', res?.data?.tot_register || NULL);
      formik.setFieldValue('category_id', res?.data?.category);
      formik.setFieldValue('signup_more_time', res?.data?.signup_more_time);
      formik.setFieldValue('start_date', setDatePicker(res?.data?.start_date));
      formik.setFieldValue('end_date', setDatePicker(res?.data?.end_date));
      formik.setFieldValue('register_count', res?.data?.register_count);
      formik.setFieldValue('subject', res?.data?.subject || EMPTY_STRING);
      formik.setFieldValue('message', res?.data?.message || EMPTY_STRING);
      formik.setFieldValue(
        'ics_message',
        res?.data?.ics_message || EMPTY_STRING
      );
      formik.setFieldValue('healthplanname', healthPlans);
      formik.setFieldValue('status', res?.data?.status);
      setZipPostalCodeVerify(res?.data?.event_zipcode ? true : false);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const getEventCategories = async () => {
    setCategoriesLoading(true);
    const payload = {
      c_companies_id: user.org_id,
    };

    const res: any = await getEventsCategoriesList(getListQuery, payload);
    if (res?.success === 1) {
      setEventCategoriesList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setCategoriesLoading(false);
  };

  const getLocations = async () => {
    setLocLoading(true);

    const res = await getLocationsList(getListQuery, {
      company_id: user.org_id,
      status: 1,
    });
    if (res?.success === 1) {
      setLocationList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setLocLoading(false);
  };

  const getDepartments = async () => {
    setDeptLoading(true);
    const res = await getDepartmentsList(getListQuery, {
      company_id: user.org_id,
      status: 1,
    });
    if (res?.success === 1) {
      setDepartmentList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setDeptLoading(false);
  };

  const getUsers = async () => {
    setUserLoading(true);
    const res = await getUsersList(getListQuery, {
      org_id: user.org_id,
      role_id: [ROLE.ORGANIZATION_ADMIN, ROLE.GLOBAL_COACH, ROLE.COACH],
      status: 1,
    });
    if (res?.success === 1) {
      setUsersList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setUserLoading(false);
  };

  const getHealthPlans = async () => {
    setHealthLoading(true);
    const res = await getHealthPlansList(getListQuery, {
      org_id: `${user.org_id}`,
      status: 1,
    });
    if (res?.success === 1) {
      const updatedRes = _map(res?.data, (item) => ({
        id: item,
        name: item,
      }));
      setHealthPlanList(updatedRes);
    } else {
      serverErrorToast(res);
    }
    setHealthLoading(false);
  };

  return (
    <PageContainer moduleTitle='Events' pageTitle='Add Event' plugin='Events'>
      <Stack
        component={'form'}
        onSubmit={formik.handleSubmit}
        direction={'column'}
        gap={'16px'}
      >
        <FocusError formik={formik} />
        {loading ? (
          <EventLoader />
        ) : (
          <Fragment>
            <Input
              formik={formik}
              type='text'
              name='event_name'
              label='Event Name'
              required
              maxLength={255}
            />
            <Input
              formik={formik}
              type='textarea'
              name='event_description'
              label='Event Description'
              maxRows={5}
              height={150}
              multiline
              required
            />
            <Stack
              direction={{ sm: 'column', md: 'row' }}
              gap={{ xs: '16px', md: '24px' }}
            >
              <SelectBox
                list={timeZonesList}
                formik={formik}
                onDropdownOpen={() => {
                  dispatch(setTimeZonesList(getListQuery));
                }}
                name='event_timezone'
                label='Timezone'
                placeHolder='Select Timezone'
                optionKey='timezone_name'
                loading={isLoading}
                mb={'0'}
                required
              />
              <Input
                formik={formik}
                type='text'
                name='event_location'
                label='Event Location'
                maxLength={255}
              />
            </Stack>
            <Input
              formik={formik}
              type='text'
              name='event_address'
              label='Address'
              required
              maxLength={255}
            />

            <Grid container spacing={2}>
              <ZipPostalCodeVerification
                formik={formik}
                countryLabel='Country'
                stateLabel='State'
                cityLabel='City'
                label='Zip Code'
                countryFieldName='country'
                stateFieldName='event_state'
                stateCodeFieldName='event_statecode'
                cityFieldName='event_city'
                zipPostalCodeFieldName='event_zipcode'
                countryId={formik?.values?.country?.id}
                zipPostalCodeVerify={zipPostalCodeVerify}
                setZipPostalCodeVerify={setZipPostalCodeVerify}
              />
            </Grid>
            <Input
              formik={formik}
              type='text'
              name='booking_price'
              label='Booking Price'
              showStartIcon={<AttachMoneyOutlinedIcon />}
              amount
            />

            <Grid container rowSpacing={'16px'} columnSpacing={'24px'}>
              <Grid size={{ xs: 12, md: 6 }}>
                <ControlledCheckbox
                  formik={formik}
                  name='all_locations'
                  label='Select All Locations'
                  tooltip={false}
                />
                {formik.values.all_locations !== 1 && (
                  <SelectBox
                    list={locationList}
                    loading={locLoading}
                    onDropdownOpen={getLocations}
                    formik={formik}
                    name={`location`}
                    value={formik?.values?.location}
                    fieldTouched={
                      formik.touched.all_locations || formik.touched.location
                    }
                    fieldError={formik.errors.location}
                    label='Location'
                    optionKey='location_name'
                    mb={'0'}
                    multiple
                    filterSelectedOptions
                  />
                )}
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <ControlledCheckbox
                  formik={formik}
                  name='all_departments'
                  label='Select All Departments'
                  tooltip={false}
                />
                {formik.values.all_departments !== 1 && (
                  <SelectBox
                    list={departmentList}
                    deptLoading={deptLoading}
                    onDropdownOpen={getDepartments}
                    formik={formik}
                    name={`department`}
                    value={formik?.values?.department}
                    fieldTouched={
                      formik.touched.all_departments ||
                      formik.touched.department
                    }
                    fieldError={formik.errors.department}
                    label='Department'
                    optionKey='dept_name'
                    mb={'0'}
                    multiple
                    filterSelectedOptions
                  />
                )}
              </Grid>
            </Grid>
            <Stack
              direction={{ sm: 'column', md: 'row' }}
              gap={{ xs: '16px', md: '24px' }}
            >
              <SelectBox
                list={usersList}
                loading={userLoading}
                formik={formik}
                name={`user_id`}
                value={formik?.values?.user_id}
                label='Event Coordinator'
                onChange={(newValue: any) => {
                  formik.setFieldValue(
                    'user_email',
                    newValue?.email || EMPTY_STRING
                  );
                }}
                onDropdownOpen={getUsers}
                optionKey='full_name'
                mb={'0'}
                size={14}
                required
              />
              <Input
                formik={formik}
                type='text'
                name='user_email'
                label='Event Coordinator Email'
                required
              />
            </Stack>
            <Stack
              direction={{ sm: 'column', md: 'row' }}
              gap={{ xs: '16px', md: '24px' }}
            >
              <SelectBox
                list={eligibilityList}
                formik={formik}
                name={`eligibility`}
                value={formik?.values?.eligibility}
                label='Eligibility'
                optionKey='name'
                required
                disableClearable
                mb={'0'}
              />
              <SelectBox
                list={eventCheckList.reminderList}
                formik={formik}
                name={`reminder`}
                value={formik?.values?.reminder}
                label='Reminder'
                optionKey='name'
                mb={'0'}
                multiple
              />
            </Stack>
            <Stack
              direction={{ sm: 'column', md: 'row' }}
              gap={{ xs: '16px', md: '24px' }}
            >
              <SelectBox
                list={eventCheckList.eventTypeList}
                formik={formik}
                name={`event_type`}
                value={formik?.values?.event_type}
                label='Event Type'
                optionKey='name'
                disabled={editId ? true : false}
                required
                disableClearable
                helperText="(Event type won't be editable after creation of events)"
                mb={'0'}
              />
              {formik?.values?.event_type?.id === 2 && (
                <Input
                  formik={formik}
                  type='text'
                  name='external_link'
                  label='External Link'
                  onBlur={() =>
                    formik.setFieldValue(
                      'external_link',
                      addHttpURL(formik?.values?.external_link)
                    )
                  }
                  required
                />
              )}
              {formik?.values?.event_type?.id === 3 && (
                <Input
                  formik={formik}
                  type='number'
                  name='tot_register'
                  label='How Many Users Can Register For This Event?'
                  helperText='(Only use if not creating any slots for this event)'
                />
              )}
            </Stack>
            <SelectBox
              loading={categoriesLoading}
              list={eventCategoriesList}
              onDropdownOpen={getEventCategories}
              formik={formik}
              name={`category_id`}
              value={formik?.values?.category_id}
              label='Select Category'
              optionKey='category_name'
              mb={'0'}
            />
            {(formik?.values?.event_type?.id === 0 ||
              formik?.values?.event_type?.id === 3) && (
              <RadioButton
                formik={formik}
                list={
                  formik?.values?.event_type?.id === 3
                    ? _filter(
                        eventCheckList.eventSignUpOption,
                        (data) => data.value === 0
                      )
                    : eventCheckList.eventSignUpOption
                }
                label={'Event Signup Option'}
                name={`signup_more_time`}
                row={false}
                size={'small'}
              />
            )}
            {formik?.values?.signup_more_time === 2 && (
              <Input
                formik={formik}
                type='number'
                name='register_count'
                label='Max No Of Slot Register'
                minValue={1}
              />
            )}
            {formik?.values?.event_type?.id !== 3 && (
              <Stack gap={'14px'}>
                <Typography fontWeight={500}>
                  {t('Registration Date Range')}
                </Typography>
                <Stack
                  direction={{ sm: 'column', md: 'row' }}
                  gap={{ xs: '16px', md: '24px' }}
                >
                  <DatePicker
                    formik={formik}
                    name={`start_date`}
                    value={formik?.values?.start_date}
                    label='From Date'
                    maxDate={formik?.values?.end_date}
                    disablePast
                  />
                  <DatePicker
                    formik={formik}
                    name={`end_date`}
                    value={formik?.values?.end_date}
                    label='To Date'
                    minDate={formik?.values?.start_date}
                  />
                </Stack>
              </Stack>
            )}
            <Input formik={formik} type='text' name='subject' label='Subject' />
            <Stack gap={'14px'}>
              <Typography fontWeight={500}>
                {t('Mail Body')}
                <Typography
                  component={'span'}
                  variant='caption'
                  color='var(--placeholder-text-color)'
                  ml={'14px'}
                >
                  Dynamic Text: [First Name] [Event Name] [Event date] [Slot
                  Start time] [Slot End time] [Event Time Zone] [Address]
                </Typography>
              </Typography>
              <TextFormatter
                formik={formik}
                name={`message`}
                value={formik?.values?.message}
                height={'500px'}
                required
              />
            </Stack>

            <Input
              formik={formik}
              type='textarea'
              name='ics_message'
              label='Calender Description'
              maxRows={5}
              height={150}
              multiline
            />
            <SelectBox
              list={healthPlanList}
              onDropdownOpen={getHealthPlans}
              loading={healthLoading}
              formik={formik}
              name={`healthplanname`}
              value={formik?.values?.healthplanname}
              label='Select A Health Plan'
              optionKey='name'
              mb={'0'}
              multiple
              filterSelectedOptions
            />
            <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                loading={
                  loading ||
                  addLoading ||
                  isLoading ||
                  locLoading ||
                  deptLoading ||
                  userLoading ||
                  categoriesLoading
                }
                formik={formik}
                effect='progress'
                text={editId ? 'Update' : 'Save'}
                width={119}
              />
              <Button
                className='outline-primary'
                text='Cancel'
                onClick={() => {
                  router.push(ORG_ROUTE.EVENTS);
                }}
              />
            </Stack>
          </Fragment>
        )}
      </Stack>
    </PageContainer>
  );
};

export default WithRole(AddEvents, modulesAccess.event);
