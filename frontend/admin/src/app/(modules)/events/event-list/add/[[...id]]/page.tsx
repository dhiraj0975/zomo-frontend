'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect, useRef, Fragment } from 'react';
import { useFormik } from 'formik';
import { useSearchParams, useRouter, useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import moment from 'moment';
import _filter from 'lodash/filter';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _map from 'lodash/map';
import _debounce from 'lodash/debounce';
import _includes from 'lodash/includes';
import _slice from 'lodash/slice';

// Common Components
import SingleButton from '@/components/CheckBox/singleButton';
import Switch from '@/components/Switch';
import SelectBox from '@/components/SelectBox';
import DatePicker from '@/components/DatePicker';
import Input from '@/components/Input';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';
import ZipPostalCodeVerification from '@/components/ZipPostalCodeVerification';

// Utils
import ROLE from '@common/constants/roles';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  validEmail,
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  UNDEFINED,
  NULL,
  EMPTY_ARRAY,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { eventAdd } from '@/utils/breadcrumbList';
import {
  formatCurrency,
  formatCurrencyIntoNumber,
} from '@common/helpers/setCurrency';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { countryList } from '@common/mocks/defaults';
import { eligibilityList } from '@common/mocks/organizations';
import { eventCheckList } from '@common/mocks/events';
import {
  getMultipleSelectBoxIds,
  addHttpURL,
  getPlansList,
  isInvalidNumber,
} from '@common/helpers/defaults';
import {
  setDatePickerFormat,
  passDateFormatInRequest,
} from '@common/helpers/date';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Hook
import useAuth from '@/contexts/useAuth';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import {
  setOrganizationsList,
  setGlobalCoachOrganizationsList,
  setTimezonesList,
} from '@/redux/slices/commonSlice';
import { setEventsListRefetch } from '@/redux/slices/eventsSlice';

// API
import { useApiQueries } from '@/api';

// Icons
import AttachMoneyOutlinedIcon from '@mui/icons-material/AttachMoneyOutlined';

const reminderList = [
  { id: '1', name: 'Before 1 Day' },
  { id: '2', name: 'Before 2 Days' },
  { id: '3', name: 'Before 3 Days' },
  { id: '4', name: 'Before 4 Days' },
  { id: '5', name: 'Before 5 Days' },
  { id: '6', name: 'Before 6 Days' },
  { id: '7', name: 'Before 7 Days' },
  { id: '8', name: 'Before 8 Days' },
  { id: '9', name: 'Before 9 Days' },
  { id: '10', name: 'Before 10 Days' },
];

const eventTypeList = [
  { id: 0, name: 'Internal' },
  { id: 1, name: 'Internal (No Join Button)' },
  { id: 2, name: 'External (With External Link)' },
  { id: 3, name: 'Register without selecting a specific date and time' },
];

const AddEvent = () => {
  const params = useParams<{ id: string[] }>();
  const eventId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { getListQuery, getOneQuery, addUpdateQuery } = useApiQueries();
  const searchParams = useSearchParams();
  const { user, userRole }: any = useAuth();

  const dispatch = useDispatch();
  const { isLoading, organizationsList, timezonesList, tableFilter } =
    useSelector((state: RootState) => state.commonReducer);
  const {
    eventsList: { catId },
  } = useSelector((state: RootState) => state.eventsReducer);

  const isCopy: any = searchParams.get('isCopy');
  const isGlobalCoach = _includes([ROLE.GLOBAL_COACH], userRole);
  const isEditEvent = !isCopy && eventId;
  const hideFieldsForCopy = isCopy;

  useBreadcrumb(
    'Events',
    eventAdd(
      isGlobalCoach,
      !isCopy && eventId ? 'Edit Event' : 'Add Event',
      catId
    )
  );

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const basePath = catId ? `/events/event-list/${catId}` : `/events/event-list`;

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [organizationsSelectLoading, setOrganizationsSelectLoading] = useState<
    string | boolean
  >(false);
  const [status, setStatus] = useState(true);
  const [allLocations, setAllLocations] = useState(false);
  const [moreThanOneTimeSlot, setMoreThanOneTimeSlot] = useState(false);
  const [allDepartments, setAllDepartments] = useState(false);
  const [isGlobalEvent, setIsGlobalEvent] = useState(false);
  const [zipPostalCodeVerify, setZipPostalCodeVerify] = useState(false);
  const [locationsList, setLocationsList] = useState(EMPTY_ARRAY);
  const [departmentsList, setDepartmentsList] = useState(EMPTY_ARRAY);
  const [eventCategoriesList, setEventCategoriesList] = useState(EMPTY_ARRAY);
  const [healthPlansList, setHealthPlansList] = useState<any>(EMPTY_ARRAY);
  const [usersList, setUsersList] = useState(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    organizations: EMPTY_ARRAY,
    eventName: EMPTY_STRING,
    eventDescription: EMPTY_STRING,
    timezone: NULL,
    meetingRoom: EMPTY_STRING,
    address: EMPTY_STRING,
    country: countryList[0],
    state: EMPTY_STRING,
    stateCode: EMPTY_STRING,
    city: EMPTY_STRING,
    zipPostalCode: EMPTY_STRING,
    bookingPrice: EMPTY_STRING,
    locations: EMPTY_ARRAY,
    departments: EMPTY_ARRAY,
    eventCoordinator: NULL,
    eventCoordinatorEmail: EMPTY_STRING,
    eligibility: eligibilityList[0],
    reminders: EMPTY_ARRAY,
    eventType: eventTypeList[0],
    externalLink: EMPTY_STRING,
    totalRegister: EMPTY_STRING,
    selectCategory: NULL,
    fromDate: NULL,
    toDate: NULL,
    eventSignUpOption: eventCheckList.eventSignUpOption[0],
    maxNoOfSlotRegister: EMPTY_STRING,
    selectHealthPlans: EMPTY_ARRAY,
  });

  const resetMultipleSelectBoxValues = () => {
    setLocationsList(EMPTY_ARRAY);
    setDepartmentsList(EMPTY_ARRAY);
    setEventCategoriesList(EMPTY_ARRAY);
    setHealthPlansList(EMPTY_ARRAY);
    formik.setFieldValue('locations', EMPTY_ARRAY);
    formik.setFieldValue('departments', EMPTY_ARRAY);
    formik.setFieldValue('selectCategory', NULL);
    formik.setFieldValue('selectHealthPlans', EMPTY_ARRAY);
    formik.setFieldValue('eventCoordinator', NULL);
  };

  const delayedQuery = useRef(
    _debounce(async (orgs: any) => {
      if (_size(orgs) === 0) {
        return resetMultipleSelectBoxValues();
      }
      if (_size(orgs) === 1) {
        resetMultipleSelectBoxValues();
        await getLocationsList(orgs);
        await getDepartmentsList(orgs);
        await getEventCategoriesList(orgs);
      }
      await getHealthPlansList(orgs);
      await getUsersList(orgs);
    }, 1000)
  ).current;

  const getLocationsList = async (orgs: any) => {
    setOrganizationsSelectLoading('locations');
    try {
      const response: any = await getListQuery('/location/list', {
        company_id: getMultipleSelectBoxIds(orgs),
      });
      if (response?.data?.success) {
        setLocationsList(response?.data?.data);
        return setOrganizationsSelectLoading(false);
      }
      setOrganizationsSelectLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setOrganizationsSelectLoading(false);
      return serverErrorToast(error);
    }
  };

  const getDepartmentsList = async (orgs: any) => {
    setOrganizationsSelectLoading('departments');
    try {
      const response: any = await getListQuery('/department/list', {
        company_id: getMultipleSelectBoxIds(orgs),
      });
      if (response?.data?.success) {
        setDepartmentsList(response?.data?.data);
        return setOrganizationsSelectLoading(false);
      }
      setOrganizationsSelectLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setOrganizationsSelectLoading(false);
      return serverErrorToast(error);
    }
  };

  const getUsersList = async (orgs: any) => {
    setOrganizationsSelectLoading('users');
    try {
      const response: any = await getListQuery('/user/list', {
        org_id: getMultipleSelectBoxIds(orgs),
        role_id: [ROLE.ORGANIZATION_ADMIN, ROLE.GLOBAL_COACH, ROLE.COACH],
      });
      if (response?.data?.success) {
        setUsersList(response?.data?.data);
        return setOrganizationsSelectLoading(false);
      }
      setOrganizationsSelectLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setOrganizationsSelectLoading(false);
      return serverErrorToast(error);
    }
  };

  const getEventCategoriesList = async (orgs: any) => {
    setOrganizationsSelectLoading('eventCategories');
    try {
      const response: any = await getListQuery('/events/category/list', {
        c_companies_id: getMultipleSelectBoxIds(orgs),
      });
      if (response?.data?.success) {
        setEventCategoriesList(response?.data?.data);
        return setOrganizationsSelectLoading(false);
      }
      setOrganizationsSelectLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setOrganizationsSelectLoading(false);
      return serverErrorToast(error);
    }
  };

  const getHealthPlansList = async (orgs: any) => {
    setOrganizationsSelectLoading('healthPlans');
    try {
      const response: any = await getListQuery('/user/get-health-plan', {
        org_id: getMultipleSelectBoxIds(orgs),
      });
      if (response?.data?.success) {
        setHealthPlansList(getPlansList(response?.data?.data));
        return setOrganizationsSelectLoading(false);
      }
      setOrganizationsSelectLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setOrganizationsSelectLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery('/events/event/get-one', {
        id: eventId,
      });
      if (response?.data?.success) {
        let organizationsList;
        if (response?.data?.data?.organization_id === 0) {
          organizationsList = response?.data?.data?.companies;
          setIsGlobalEvent(true);
        } else if (response?.data?.data?.company) {
          organizationsList = [response?.data?.data?.company];
          formik.setFieldValue('locations', response?.data?.data?.locations);
          formik.setFieldValue(
            'departments',
            response?.data?.data?.departments
          );
          getLocationsList(organizationsList);
          getDepartmentsList(organizationsList);
          getEventCategoriesList(organizationsList);
        } else {
          organizationsList = EMPTY_ARRAY;
        }
        getHealthPlansList(organizationsList);
        getUsersList(organizationsList);
        setAllLocations(response?.data?.data?.all_locations ? true : false);
        setAllDepartments(response?.data?.data?.all_departments ? true : false);
        formik.setFieldValue('organizations', organizationsList);
        const selectedReminder = response?.data?.data?.reminder
          ? JSON.parse(response?.data?.data?.reminder)
          : EMPTY_ARRAY;
        formik.setFieldValue(
          'eventName',
          response?.data?.data?.event_name || EMPTY_STRING
        );
        formik.setFieldValue(
          'eventName',
          response?.data?.data?.event_name || EMPTY_STRING
        );
        formik.setFieldValue(
          'eventDescription',
          response?.data?.data?.event_description || EMPTY_STRING
        );
        formik.setFieldValue(
          'timezone',
          response?.data?.data?.event_timezone || NULL
        );
        formik.setFieldValue(
          'meetingRoom',
          response?.data?.data?.event_location || EMPTY_STRING
        );
        formik.setFieldValue(
          'address',
          response?.data?.data?.event_address || EMPTY_STRING
        );
        formik.setFieldValue(
          'state',
          response?.data?.data?.event_state || EMPTY_STRING
        );
        formik.setFieldValue(
          'stateCode',
          response?.data?.data?.event_statecode || EMPTY_STRING
        );
        formik.setFieldValue(
          'city',
          response?.data?.data?.event_city || EMPTY_STRING
        );
        formik.setFieldValue(
          'zipPostalCode',
          response?.data?.data?.event_zipcode || EMPTY_STRING
        );
        formik.setFieldValue(
          'bookingPrice',
          response?.data?.data?.booking_price
            ? formatCurrency(response?.data?.data?.booking_price)
            : EMPTY_STRING
        );
        formik.setFieldValue(
          'eventCoordinator',
          response.data?.data?.user_id
            ? { full_name: response?.data?.data?.user_id }
            : NULL
        );
        formik.setFieldValue(
          'eventCoordinatorEmail',
          response?.data?.data?.user_email || EMPTY_STRING
        );
        formik.setFieldValue(
          'eligibility',
          _find(eligibilityList, { id: response?.data?.data?.eligibility }) ||
            eligibilityList[0]
        );
        formik.setFieldValue(
          'reminders',
          _filter(reminderList, (list: any) =>
            _includes(selectedReminder, list?.id)
          ) || EMPTY_ARRAY
        );
        formik.setFieldValue(
          'eventType',
          _find(eventTypeList, { id: response?.data?.data?.event_type }) ||
            eventTypeList[0]
        );
        formik.setFieldValue(
          'externalLink',
          response?.data?.data?.external_link || EMPTY_STRING
        );
        formik.setFieldValue(
          'totalRegister',
          response?.data?.data?.tot_register || EMPTY_STRING
        );
        formik.setFieldValue(
          'selectCategory',
          response?.data?.data?.category || NULL
        );
        if (response?.data?.data?.event_type !== 3) {
          formik.setFieldValue(
            'fromDate',
            setDatePickerFormat(response?.data?.data?.start_date)
          );
          formik.setFieldValue(
            'toDate',
            setDatePickerFormat(response?.data?.data?.end_date)
          );
        }
        formik.setFieldValue(
          'eventSignUpOption',
          _find(eventCheckList.eventSignUpOption, {
            value: response?.data?.data?.signup_more_time,
          }) || eventCheckList.eventSignUpOption[0]
        );
        formik.setFieldValue(
          'maxNoOfSlotRegister',
          response?.data?.data?.register_count || EMPTY_STRING
        );
        formik.setFieldValue(
          'selectHealthPlans',
          getPlansList(response?.data?.data?.healthplanname)
        );
        setStatus(response?.data?.data?.status ? true : false);
        setZipPostalCodeVerify(
          response?.data?.data?.event_zipcode ? true : false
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
    if (eventId) setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    organizations: Yup.array()
      .required('Organization is required.')
      .min(1, 'Please select at least one organization.'),
    departments: Yup.array().when('$condition', (condition, schema) =>
      !allDepartments
        ? schema
            .required('Department is required.')
            .min(1, 'Please select at least one department.')
        : schema.notRequired()
    ),
    locations: Yup.array().when('$condition', (condition, schema) =>
      !allLocations
        ? schema
            .required('Location is required.')
            .min(1, 'Please select at least one location.')
        : schema.notRequired()
    ),
    eventName: Yup.string().required('Event name is required.'),
    eventDescription: Yup.string().required('Event description is required.'),
    address: Yup.string().required('Address is required.'),
    timezone: Yup.object().required('Timezone is required.'),
    zipPostalCode: Yup.string().test(
      'zip-code',
      'Please verify zip/postal code.',
      () => {
        return zipPostalCodeVerify;
      }
    ),
    bookingPrice: Yup.string()
      .notRequired()
      .test(
        'bookingPrice',
        'Booking price must be at least 1.',
        (value: any) => {
          if (!value) return true; // Allow empty values since it's not required
          const numericValue = parseFloat(value.replace(/,/g, '')); // Remove commas
          return !isInvalidNumber(numericValue) && numericValue >= 1;
        }
      ),
    eventCoordinator: Yup.object().required('Event coordinator is required.'),
    eventCoordinatorEmail: Yup.string()
      .matches(validEmail, 'Please enter a valid email address.')
      .required('Event coordinator email is required.'),
    maxNoOfSlotRegister: Yup.string().when(
      'eventSignUpOption',
      (condition, schema) =>
        condition[0]?.value === 2
          ? schema.required('Max no of slot register is required.')
          : schema.notRequired()
    ),
    totalRegister: Yup.string().when('eventType', (condition, schema) =>
      condition[0]?.id === 3
        ? schema.required('Total register users is required.')
        : schema.notRequired()
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          isEditEvent ? '/events/event/update' : '/events/event/create',
          {
            id: isEditEvent ? eventId : UNDEFINED,
            created_by_user_id: user?.id,
            organization_id: getMultipleSelectBoxIds(values?.organizations),
            event_name: values?.eventName,
            event_description: values?.eventDescription,
            event_timezone: values?.timezone?.id,
            event_location: values?.meetingRoom,
            event_address: values?.address,
            event_city: values?.city,
            event_state: values?.stateCode,
            event_zipcode: values?.zipPostalCode,
            booking_price: values?.bookingPrice
              ? formatCurrencyIntoNumber(values?.bookingPrice)
              : EMPTY_STRING,
            all_locations:
              allLocations ||
              _size(values?.organizations) > 1 ||
              _size(values?.locations) === 0
                ? 'all_loc'
                : getMultipleSelectBoxIds(values?.locations),
            all_departments:
              allDepartments ||
              _size(values?.organizations) > 1 ||
              _size(values?.departments) === 0
                ? 'all_dept'
                : getMultipleSelectBoxIds(values?.departments),
            user_id: values?.eventCoordinator?.full_name,
            user_email: values?.eventCoordinatorEmail,
            eligibility: values?.eligibility?.id,
            reminder:
              _size(values?.reminders) !== 0
                ? JSON.stringify(_map(values?.reminders, 'id'))
                : EMPTY_STRING,
            event_type: values?.eventType?.id,
            external_link:
              values?.eventType?.id === 2 ? values?.externalLink : UNDEFINED,
            tot_register:
              values?.eventType?.id === 3 ? values?.totalRegister : UNDEFINED,
            category_id:
              _size(values?.organizations) > 1
                ? UNDEFINED
                : values?.selectCategory?.id || NULL,
            start_date:
              values?.eventType?.id !== 3
                ? passDateFormatInRequest(values.fromDate)
                : EMPTY_STRING,
            end_date:
              values?.eventType?.id !== 3
                ? passDateFormatInRequest(values.toDate)
                : EMPTY_STRING,
            signup_more_time: hideFieldsForCopy
              ? moreThanOneTimeSlot
                ? 1
                : 0
              : values?.eventSignUpOption?.value,
            register_count:
              values?.eventSignUpOption?.value === 2
                ? values?.maxNoOfSlotRegister
                : UNDEFINED,
            healthplanname: _map(values?.selectHealthPlans, 'name'),
            status: status ? 1 : 0,
          },
          isEditEvent ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(response?.data?.message);
          dispatch(setEventsListRefetch(true));
          return router.push(
            `${basePath}${tableFilter?.events || EMPTY_STRING}`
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

  useEffect(() => {
    if (!eventId && formik?.values?.organizations) {
      if (_size(formik?.values?.organizations) > 1) {
        setAllDepartments(true);
        setAllLocations(true);
      } else {
        setAllDepartments(false);
        setAllLocations(false);
      }
    }
  }, [formik?.values?.organizations]);

  const setTouchedInMultiValuesFields = async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
    formik.setFieldTouched('locations', true);
    formik.setFieldTouched('departments', true);
  };

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta
        title={!isCopy && eventId ? 'Edit Event' : 'Add Event'}
        description=''
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {!isCopy && eventId ? 'Edit' : 'Add'} Event
            </Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            {eventId && (
              <Stack
                direction='row'
                alignItems='center'
                spacing={1.3}
                className='cursor-pointer'
              >
                <Switch
                  defaultChecked={status}
                  onChange={() => setStatus(!status)}
                />
                <Typography color='var(--color-title)'>Status</Typography>
              </Stack>
            )}
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text={!isCopy && eventId ? 'Update' : 'Create'}
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              loading={buttonLoading}
              onClick={setTouchedInMultiValuesFields}
              width={85}
            />
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Cancel'
              backgroundColor='var(--color-button-background-secondary)'
              textColor='var(--color-button-text-secondary)'
              borderColor='var(--color-button-background-secondary)'
              onClick={() =>
                router.push(`${basePath}${tableFilter?.events || EMPTY_STRING}`)
              }
              width={85}
            />
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <Typography marginBottom={2.5}>
            All fields listed below are required
          </Typography>
          {!hideFieldsForCopy && (
            <SelectBox
              list={organizationsList}
              formik={formik}
              name='organizations'
              label='Organizations'
              placeHolder='-Select Organizations-'
              onDropdownOpen={() => {
                if (isGlobalCoach) {
                  dispatch(
                    setGlobalCoachOrganizationsList(user?.id, getListQuery)
                  );
                } else {
                  dispatch(setOrganizationsList(getListQuery));
                }
              }}
              optionKey='company_name'
              onChange={(value: any) => !isGlobalEvent && delayedQuery(value)}
              loading={
                isLoading ===
                (isGlobalCoach ? 'globalCoachOrganizations' : 'organizations')
              }
              marginBottom={15}
              multiple
              required
            />
          )}
          <Input
            formik={formik}
            type='text'
            name='eventName'
            label='Event Name'
            marginBottom={15}
            required
          />
          <Input
            formik={formik}
            type='textarea'
            name='eventDescription'
            label='Event Description'
            maxRows={5}
            height={150}
            marginBottom={15}
            multiline
            required
          />
          {!hideFieldsForCopy && (
            <Fragment>
              <Typography variant='h2' marginTop={0.625} marginBottom={2.5}>
                Event Location Information
              </Typography>
              <SelectBox
                list={timezonesList}
                formik={formik}
                name='timezone'
                label='Select Timezone'
                placeHolder='-Select Timezone-'
                onDropdownOpen={() => dispatch(setTimezonesList(getListQuery))}
                optionKey='timezone_name'
                loading={isLoading === 'timezones'}
                marginBottom={15}
                required
              />
              <Typography marginBottom={1.25}>Event Location</Typography>
              <Input
                formik={formik}
                type='text'
                name='meetingRoom'
                label='Where Will the Event Take Place? (e.g. Conference Room / Meeting Room # / Auditorium)'
                placeHolder='Meeting Room'
                marginBottom={15}
              />
              <Input
                formik={formik}
                type='text'
                name='address'
                label='Address'
                marginBottom={15}
                required
              />
              <ZipPostalCodeVerification
                formik={formik}
                countryLabel='Country'
                stateLabel='State'
                cityLabel='City'
                label='Zip Code'
                countryFieldName='country'
                stateFieldName='state'
                stateCodeFieldName='stateCode'
                cityFieldName='city'
                zipPostalCodeFieldName='zipPostalCode'
                countryId={formik?.values?.country?.id}
                zipPostalCodeVerify={zipPostalCodeVerify}
                setZipPostalCodeVerify={setZipPostalCodeVerify}
                marginBottom={15}
              />
              <Input
                formik={formik}
                type='text'
                name='bookingPrice'
                label='Booking Price'
                showStartIcon={<AttachMoneyOutlinedIcon />}
                marginBottom={15}
                amount
              />
            </Fragment>
          )}
          {!isGlobalEvent &&
            _size(formik?.values?.organizations) === 1 &&
            _size(locationsList) > 0 && (
              <Box>
                <Typography variant='h2' marginTop={0.625} marginBottom={2}>
                  Location
                </Typography>
                <Typography marginBottom={1.25}>
                  Which location(s) can see the event
                </Typography>
                <SingleButton
                  title='Select All Locations'
                  checked={allLocations}
                  textColor='var(--color-common-text)'
                  onClick={() => setAllLocations(!allLocations)}
                  marginBottom={1.5}
                />
                {!allLocations && (
                  <SelectBox
                    list={locationsList}
                    formik={formik}
                    name='locations'
                    placeHolder='-Select Locations-'
                    optionKey='location_name'
                    loading={organizationsSelectLoading === 'locations'}
                    disabled={allLocations}
                    marginBottom={15}
                    required
                    multiple
                  />
                )}
              </Box>
            )}
          {!isGlobalEvent &&
            _size(formik?.values?.organizations) === 1 &&
            _size(departmentsList) > 0 && (
              <Box>
                <Typography variant='h2' marginTop={0.625} marginBottom={2}>
                  Department
                </Typography>
                <Typography marginBottom={1.25}>
                  Which department(s) can see the event
                </Typography>
                <SingleButton
                  title='Select All Departments'
                  checked={allDepartments}
                  textColor='var(--color-common-text)'
                  onClick={() => setAllDepartments(!allDepartments)}
                  marginBottom={1.5}
                />
                {!allDepartments && (
                  <SelectBox
                    list={departmentsList}
                    formik={formik}
                    name='departments'
                    placeHolder='-Select Departments-'
                    optionKey='dept_name'
                    loading={organizationsSelectLoading === 'departments'}
                    disabled={allDepartments}
                    marginBottom={15}
                    required
                    multiple
                  />
                )}
              </Box>
            )}
          <SelectBox
            list={usersList}
            formik={formik}
            name='eventCoordinator'
            label='Event Coordinator'
            placeHolder='-Select User-'
            onChange={(value: any) =>
              formik.setFieldValue('eventCoordinatorEmail', value?.email)
            }
            optionKey='full_name'
            loading={organizationsSelectLoading === 'users'}
            marginBottom={15}
            required
          />
          <Input
            formik={formik}
            type='text'
            name='eventCoordinatorEmail'
            label='Event Coordinator Email'
            placeHolder='Point of contact email for the Event'
            marginBottom={15}
            required
          />
          {!hideFieldsForCopy ? (
            <Fragment>
              <SelectBox
                list={eligibilityList}
                formik={formik}
                name='eligibility'
                label='Eligibility'
                placeHolder='-Select Eligibility-'
                optionKey='name'
                marginBottom={15}
                disableClearable
              />
              <SelectBox
                list={reminderList}
                formik={formik}
                name='reminders'
                label='Reminders'
                placeHolder='-Select Reminders-'
                optionKey='name'
                marginBottom={15}
                multiple
              />
              <SelectBox
                list={eventTypeList}
                formik={formik}
                name='eventType'
                label={`Event Type ${
                  eventId
                    ? `(Event type won't be editable after creation of events)`
                    : EMPTY_STRING
                }`}
                placeHolder='-Select Event Type-'
                optionKey='name'
                disabled={eventId}
                marginBottom={15}
                disableClearable
              />
              {formik?.values?.eventType?.id === 2 && (
                <Input
                  formik={formik}
                  type='text'
                  name='externalLink'
                  label='External Link'
                  onBlur={() =>
                    formik.setFieldValue(
                      'externalLink',
                      addHttpURL(formik?.values?.externalLink)
                    )
                  }
                  marginBottom={15}
                />
              )}
              {formik?.values?.eventType?.id === 3 && (
                <Input
                  formik={formik}
                  type='number'
                  name='totalRegister'
                  label='How many users can register for this event? (Only use if not creating any slots for this event)'
                  marginBottom={15}
                  required
                />
              )}
              {!isGlobalEvent && _size(formik?.values?.organizations) === 1 && (
                <SelectBox
                  list={eventCategoriesList}
                  formik={formik}
                  name='selectCategory'
                  label='Select Category'
                  placeHolder='-Select Category-'
                  optionKey='category_name'
                  loading={organizationsSelectLoading === 'eventCategories'}
                  marginBottom={15}
                />
              )}
              {formik?.values?.eventType?.id !== 3 && (
                <Box>
                  <Typography marginBottom={1.25}>
                    Registration Date Range
                  </Typography>
                  <Grid container columnSpacing={2.5}>
                    <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                      <DatePicker
                        formik={formik}
                        name='fromDate'
                        label='From'
                        maxDate={setDatePickerFormat(formik?.values?.toDate)}
                        marginBottom={15}
                        disablePast
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                      <DatePicker
                        formik={formik}
                        name='toDate'
                        label='To'
                        minDate={setDatePickerFormat(formik?.values?.fromDate)}
                        marginBottom={15}
                        disablePast
                      />
                    </Grid>
                  </Grid>
                </Box>
              )}
              {_includes([0, 3], formik?.values?.eventType?.id) && (
                <RadioGroupButtons
                  label='Event Signup Option'
                  list={
                    formik?.values?.eventType?.id === 3
                      ? _slice(eventCheckList?.eventSignUpOption, 0, 1)
                      : eventCheckList?.eventSignUpOption
                  }
                  checked={formik?.values?.eventSignUpOption}
                  onClick={(value: any) =>
                    formik.setFieldValue('eventSignUpOption', value)
                  }
                  marginBottom={2}
                  flexDirection
                />
              )}
              {formik?.values?.eventSignUpOption?.value === 2 && (
                <Input
                  formik={formik}
                  type='number'
                  name='maxNoOfSlotRegister'
                  label='Max No Of Slot Register'
                  minValue={1}
                  maxLength={4}
                  marginBottom={15}
                  required
                />
              )}
              <SelectBox
                list={healthPlansList}
                formik={formik}
                name='selectHealthPlans'
                label='Select a Health Plans'
                placeHolder='-Select Health Plans-'
                optionKey='name'
                loading={organizationsSelectLoading === 'healthPlans'}
                multiple
              />
            </Fragment>
          ) : (
            <SingleButton
              title='User can sign up for more than one timeslot'
              checked={moreThanOneTimeSlot}
              textColor='var(--color-common-text)'
              onClick={() => setMoreThanOneTimeSlot((prev) => !prev)}
            />
          )}
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(AddEvent, modulesAccess?.events?.eventList?.add);
