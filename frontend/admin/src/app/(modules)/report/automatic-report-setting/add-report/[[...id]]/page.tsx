'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import moment from 'moment';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _uniqBy from 'lodash/uniqBy';
import _debounce from 'lodash/debounce';
import _slice from 'lodash/slice';
import _includes from 'lodash/includes';
import _filter from 'lodash/filter';
import _keys from 'lodash/keys';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import SelectBox from '@/components/SelectBox';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import Input from '@/components/Input';
import TimePicker from '@/components/TimePicker';
import TextFormatter from '@/components/TextFormatter';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import CommonFields from '@/components/Report/commonFields';
import MultipleSelectButtons from '@/components/CheckBox/multipleSelectButtons';
import {
  getAutomaticReportData,
  setAutomaticReportData,
} from '@/components/Report/handlePagination';
import { getTimeFormat } from '@common/helpers/date';
import LoadingScreen from '@/components/Loader';
import { Form, StatusSectionStyled } from '@/styles/common';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  TIME_FORMATE,
  FREQUENCY_TYPE,
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  DAYS_TYPE,
  MONTH_SLOT_TYPE,
  MONTH_TYPE,
  EMPTY_STRING,
  EMPTY_ARRAY,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { addAutomaticReport } from '@/utils/breadcrumbList';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import {
  numberOfDays,
  getMultipleSelectBoxIds,
} from '@common/helpers/defaults';
import { reportModuleCheckList } from '@common/mocks/reports';
import { reportModuleShowFields } from '@/components/Report/mockData';
import { REPORT_TYPE } from '@/components/Report/mockData';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setTimezonesList } from '@/redux/slices/commonSlice';
import { setAutomaticReportListRefetch } from '@/redux/slices/reportSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const defaultTimezone = {
  id: 1,
  timezone_name: 'UTC',
  timezone_desc: 'UTC',
  timezone_value: 'UTC',
  alias: 'UTC',
  status: 1,
};

const AddReport = () => {
  const params = useParams<{ id: string[] }>();
  const reportId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { getListQuery, getPaginationQuery, getOneQuery, addUpdateQuery } =
    useApiQueries();

  const dispatch = useDispatch();
  const { isLoading, timezonesList, tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  useBreadcrumb('Add Report', addAutomaticReport);

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [reportList, setReportList] = useState<any>(EMPTY_ARRAY);
  const [predataFieldsList, setPredataFieldsList] = useState(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    report: NULL,
    organization: NULL,
    searchMember: EMPTY_STRING,
    allDepartments: false,
    departments: EMPTY_ARRAY,
    allLocations: false,
    locations: EMPTY_ARRAY,
    allCountries: false,
    counties: EMPTY_ARRAY,
    allStates: false,
    states: EMPTY_ARRAY,
    allCities: false,
    cities: EMPTY_ARRAY,
    reportType: reportModuleCheckList?.covidReportOptions[0],
    areYouVaccinated: reportModuleCheckList?.vaccinatedOptions[0],
    eligibleToComeToWork: reportModuleCheckList?.eligibleOptions[0],
    fromDate: NULL,
    toDate: NULL,
    secondFromDate: NULL,
    secondToDate: NULL,
    submissionDate: NULL,
    date: NULL,
    terminatedUser: reportModuleCheckList?.terminatedUser[1],
    allQuickLinks: false,
    quickLinks: EMPTY_ARRAY,
    allVideos: false,
    videos: EMPTY_ARRAY,
    allCampaigns: false,
    campaigns: EMPTY_ARRAY,
    campaign: NULL,
    activities: EMPTY_ARRAY,
    userType: reportModuleCheckList?.userType[0],
    onHealthPlan: reportModuleCheckList?.onHealthPlan[0],
    commonReportType: reportModuleCheckList?.commonReportType[0],
    allPlans: false,
    plans: EMPTY_ARRAY,
    engagementReport: false,
    challengeStatus: reportModuleCheckList?.challengeStatus[0],
    challenge: NULL,
    allGroupChallenges: false,
    groupChallenge: EMPTY_ARRAY,
    allTeamChallenges: false,
    teamChallenge: EMPTY_ARRAY,
    selectAccess: reportModuleCheckList?.selectAccess[0],
    loginType: reportModuleCheckList?.loginType[0],
    accessType: reportModuleCheckList?.accessType[0],
    detailReport: false,
    platformType: reportModuleCheckList?.platformType[0],
    deviceType: reportModuleCheckList?.deviceType[0],
    eventType: reportModuleCheckList?.eventType[0],
    allEvents: false,
    events: EMPTY_ARRAY,
    eventsSlotDate: EMPTY_ARRAY,
    medicalPlan: reportModuleCheckList?.medicalPlan[0],
    gender: reportModuleCheckList?.gender[0],
    age: reportModuleCheckList?.age[0],
    range: EMPTY_STRING,
    dataSource: reportModuleCheckList?.dataSource,
    biometricDataSource: reportModuleCheckList?.biometricDataSource,
    biometricDataSource2: true,
    displayData: reportModuleCheckList?.displayData[0],
    allUsers: false,
    users: EMPTY_ARRAY,
    quiz: NULL,
    reimbursementForm: NULL,
    reimbursementType: NULL,
    // Automatic Report Specific Fields
    notifyEmails: EMPTY_STRING,
    ccEmails: EMPTY_STRING,
    frequency: reportModuleCheckList?.frequency[0],
    weeklyDays: EMPTY_ARRAY,
    monthly: reportModuleCheckList?.monthly[0],
    dateBasic: NULL,
    monthSlot: NULL,
    day: NULL,
    month: NULL,
    numberOfDay: NULL,
    timezone: defaultTimezone,
    time: moment('06:00 AM', TIME_FORMATE.HH_MM_A),
    subject: EMPTY_STRING,
    template: EMPTY_STRING,
    defaultFields: EMPTY_ARRAY,
  });

  const setDefaultFields = (
    reportId: number,
    predataFieldsList: any,
    defaultSelected?: any
  ) => {
    const parseData = defaultSelected
      ? JSON.parse(defaultSelected)
      : EMPTY_ARRAY;
    const selectedFields = _keys(parseData);
    const defaultFields = predataFieldsList[reportId];
    if (_isEmpty(defaultFields))
      return formik.setFieldValue('defaultFields', EMPTY_ARRAY);
    const fields = [
      {
        id: 1,
        title: 'Select All',
        isChecked: _size(defaultFields) === _size(selectedFields),
        items: _map(defaultFields, (title: string, key: string) => ({
          id: key,
          key: key,
          title,
          isChecked: _includes(selectedFields, key),
        })),
      },
    ];
    formik.setFieldValue('defaultFields', fields);
  };

  const setDefaultValue = async (
    reportId: any,
    reportList: any,
    selectDefaultField: any
  ) => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        endpoints?.report?.automaticReport?.getOne,
        {
          id: reportId,
        }
      );
      if (response?.data?.success) {
        setAutomaticReportData(formik, response?.data?.data, reportList);
        setDefaultFields(
          response?.data?.data?.module_id,
          selectDefaultField,
          response?.data?.data?.report_fields
        );
        return setLoading(false);
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const getPredataField = async () => {
    setLoading(true);
    try {
      const response: any = await getListQuery(
        endpoints?.report?.automaticReport?.predataField
      );
      if (response?.data?.success) {
        const reportList = _map(
          response?.data?.data?.report_list,
          (title, id) => ({
            id: Number(id),
            title,
          })
        );
        setReportList(reportList);
        setPredataFieldsList(response?.data?.data?.selectDefaultField);
        formik.setFieldValue('template', response?.data?.data?.email_content);
        if (reportId) {
          return setDefaultValue(
            reportId,
            reportList,
            response?.data?.data?.selectDefaultField
          );
        }
        return setLoading(false);
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    getPredataField();
  }, []);

  const validationSchema = Yup.object().shape({
    report: Yup.object().required('Report is required.'),
    organization: Yup.object().when('report', (condition, schema) =>
      !_includes(reportModuleShowFields[condition[0]?.id], 'searchMember')
        ? schema.required('Organization is required.')
        : schema.notRequired()
    ),
    searchMember: Yup.string().when('report', (condition, schema) =>
      _includes(reportModuleShowFields[condition[0]?.id], 'searchMember')
        ? schema.required('Search member is required.')
        : schema.notRequired()
    ),
    reimbursementForm: Yup.object().when('report', (condition, schema) =>
      _includes(reportModuleShowFields[condition[0]?.id], 'reimbursementForm')
        ? schema.required('Reimbursement form is required.')
        : schema.notRequired()
    ),
    reimbursementType: Yup.object().when('report', (condition, schema) =>
      _includes(reportModuleShowFields[condition[0]?.id], 'reimbursementType')
        ? schema.required('Reimbursement type is required.')
        : schema.notRequired()
    ),
    challenge: Yup.object().when('report', (condition, schema) =>
      _includes(reportModuleShowFields[condition[0]?.id], 'challenge')
        ? schema.required('Challenge is required.')
        : schema.notRequired()
    ),
    plans: Yup.array().when(['report', 'allPlans'], (condition, schema) =>
      _includes(reportModuleShowFields[condition[0]?.id], 'plans') &&
      !condition[1]
        ? schema
            .required('Plan is required.')
            .min(1, 'Please select at least one plan.')
        : schema.notRequired()
    ),
    fromDate: Yup.date().when(['report', 'accessType'], (condition, schema) =>
      (_includes(
        [
          REPORT_TYPE.LOGIN,
          REPORT_TYPE.APP_DOWNLOAD,
          REPORT_TYPE.LOGIN_AGREEMENT,
        ],
        condition[0]?.id
      ) &&
        (condition[1]?.value === 2 || condition[1]?.value === 3)) ||
      _includes([REPORT_TYPE.ACTIVITY], condition[0]?.id)
        ? schema.required('From date is required.')
        : schema.notRequired()
    ),
    toDate: Yup.date().when(['report', 'accessType'], (condition, schema) =>
      (_includes(
        [
          REPORT_TYPE.LOGIN,
          REPORT_TYPE.APP_DOWNLOAD,
          REPORT_TYPE.LOGIN_AGREEMENT,
        ],
        condition[0]?.id
      ) &&
        condition[1]?.value === 3) ||
      _includes([REPORT_TYPE.ACTIVITY], condition[0]?.id)
        ? schema.required('To date is required.')
        : schema.notRequired()
    ),
    quiz: Yup.object().when('report', (condition, schema) =>
      _includes(reportModuleShowFields[condition[0]?.id], 'quizzes')
        ? schema.required('Quiz is required.')
        : schema.notRequired()
    ),
    campaign: Yup.mixed().when('report', (condition, schema) =>
      condition[0]?.id !== 1 &&
      _includes(reportModuleShowFields[condition[0]?.id], 'campaign')
        ? schema.required('Campaign is required.')
        : schema.notRequired()
    ),
    // Automatic Report Specific Fields
    notifyEmails: Yup.string().required('Notify emails is required.'),
    timezone: Yup.object().required('Timezone is required.'),
    subject: Yup.string().required('Subject is required.'),
    template: Yup.string().required('Template is required.'),
    weeklyDays: Yup.array().when('frequency', (condition, schema) =>
      _includes(
        [FREQUENCY_TYPE.WEEKLY, FREQUENCY_TYPE.BI_WEEKLY],
        condition[0]?.value
      )
        ? schema
            .required('Day is required.')
            .min(1, 'Please select at least one standard day.')
        : schema.notRequired()
    ),
    dateBasic: Yup.object().when(
      ['frequency', 'monthly'],
      (condition, schema) =>
        condition[0]?.value === FREQUENCY_TYPE.MONTHLY &&
        condition[1]?.value === 1
          ? schema.required('Day is required.')
          : schema.notRequired()
    ),
    monthSlot: Yup.object().when(
      ['frequency', 'monthly'],
      (condition, schema) =>
        condition[0]?.value === FREQUENCY_TYPE.MONTHLY &&
        condition[1]?.value === 2
          ? schema.required('Type is required.')
          : schema.notRequired()
    ),
    day: Yup.object().when(['frequency', 'monthly'], (condition, schema) =>
      condition[0]?.value === FREQUENCY_TYPE.MONTHLY &&
      condition[1]?.value === 2
        ? schema.required('Day is required.')
        : schema.notRequired()
    ),
    month: Yup.object().when('frequency', (condition, schema) =>
      condition[0]?.value === FREQUENCY_TYPE.YEARLY
        ? schema.required('Month is required.')
        : schema.notRequired()
    ),
    numberOfDay: Yup.object().when('frequency', (condition, schema) =>
      condition[0]?.value === FREQUENCY_TYPE.YEARLY
        ? schema.required('Date is required.')
        : schema.notRequired()
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      const filters: any = await getAutomaticReportData(values);
      const allFields = {
        ...filters,
        id: reportId || UNDEFINED,
        module_id: values?.report?.id,
        send_emails: values?.notifyEmails,
        send_cc_emails: values?.ccEmails,
        frequency_type: values?.frequency?.value,
        weekly_days: _includes(
          [FREQUENCY_TYPE.WEEKLY, FREQUENCY_TYPE.BI_WEEKLY],
          values?.frequency?.value
        )
          ? getMultipleSelectBoxIds(values?.weeklyDays)
          : UNDEFINED,
        monthly_basis:
          values?.frequency?.value === FREQUENCY_TYPE.MONTHLY
            ? values?.monthly?.value
            : UNDEFINED,
        monthly_date_basis:
          values?.frequency?.value === FREQUENCY_TYPE.MONTHLY &&
          values?.monthly?.value === 1
            ? values?.dateBasic?.id
            : UNDEFINED,
        monthly_basis_type:
          values?.frequency?.value === FREQUENCY_TYPE.MONTHLY &&
          values?.monthly?.value === 2
            ? values?.monthSlot?.id
            : UNDEFINED,
        monthly_basis_day:
          values?.frequency?.value === FREQUENCY_TYPE.MONTHLY &&
          values?.monthly?.value === 2
            ? values?.day?.id
            : UNDEFINED,
        year_basis_month:
          values?.frequency?.value === FREQUENCY_TYPE.YEARLY
            ? values?.month?.id
            : UNDEFINED,
        year_basis_day:
          values?.frequency?.value === FREQUENCY_TYPE.YEARLY
            ? values?.numberOfDay?.id
            : UNDEFINED,
        org_timezone: values?.timezone?.timezone_name,
        timezone_time: values?.time ? getTimeFormat(values.time) : UNDEFINED,
        email_subject: values?.subject,
        email_content: values?.template,
        report_fields: _map(
          _filter(values?.defaultFields[0]?.items, { isChecked: true }),
          'key'
        ),
      };
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          reportId
            ? endpoints?.report?.automaticReport?.update
            : endpoints?.report?.automaticReport?.create,
          allFields,
          reportId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            reportId
              ? 'Automatic report has been updated successfully.'
              : 'Automatic report has been created successfully.'
          );
          dispatch(setAutomaticReportListRefetch(true));
          return router.push(
            `/report/automatic-report-setting${
              tableFilter?.automaticReport || EMPTY_STRING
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

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title='Add Report' description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>Add Report</Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Box>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text={reportId ? 'Update' : 'Create'}
                backgroundColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                loading={buttonLoading}
                width={85}
              />
            </Box>
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Cancel'
                backgroundColor='var(--color-button-background-secondary)'
                textColor='var(--color-button-text-secondary)'
                borderColor='var(--color-button-background-secondary)'
                onClick={() =>
                  router.push(
                    `/report/automatic-report-setting${
                      tableFilter?.automaticReport || EMPTY_STRING
                    }`
                  )
                }
                width={85}
              />
            </Box>
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <SelectBox
            list={reportList}
            formik={formik}
            name='report'
            label='Reports'
            placeHolder='-Select Reports-'
            onChange={(value: any) => {
              setDefaultFields(value?.id, predataFieldsList);
              formik.setErrors({});
              formik.setTouched({});
            }}
            optionKey='title'
            marginBottom={15}
            disabled={reportId}
            required
          />
          <CommonFields formik={formik} automaticReport />
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <Input
                formik={formik}
                type='textarea'
                name='notifyEmails'
                label='Notify Emails (to)'
                maxRows={5}
                height={75}
                marginBottom={2}
                multiline
                required
              />
              <Typography color='var(--color-text-error)' marginBottom={2}>
                Enter a Multiple Emails with Comma(,) Separating. Ex - <br />
                abc@gmail.com,xyz@gmail.com
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <Input
                formik={formik}
                type='textarea'
                name='ccEmails'
                label='Cc Emails (cc)'
                maxRows={5}
                height={75}
                marginBottom={2}
                multiline
              />
              <Typography color='var(--color-text-error)' marginBottom={2}>
                Enter a Multiple Emails with Comma(,) Separating. Ex - <br />
                abc@gmail.com,xyz@gmail.com
              </Typography>
            </Grid>
          </Grid>
          <RadioGroupButtons
            label='Frequency'
            list={reportModuleCheckList?.frequency}
            checked={formik?.values?.frequency}
            onClick={(value: any) => formik.setFieldValue('frequency', value)}
            marginBottom={2}
          />
          {_includes(
            [FREQUENCY_TYPE.WEEKLY, FREQUENCY_TYPE.BI_WEEKLY],
            formik?.values?.frequency?.value
          ) && (
            <SelectBox
              list={DAYS_TYPE}
              formik={formik}
              name='weeklyDays'
              label='Days'
              placeHolder='-Select Days-'
              optionKey='title'
              marginBottom={15}
              multiple
              required
            />
          )}
          {formik?.values?.frequency?.value === FREQUENCY_TYPE.MONTHLY && (
            <Box>
              <RadioGroupButtons
                list={reportModuleCheckList?.monthly}
                checked={formik?.values?.monthly}
                onClick={(value: any) => formik.setFieldValue('monthly', value)}
                marginBottom={2}
              />
              {formik?.values?.monthly?.value === 1 && (
                <SelectBox
                  list={numberOfDays(1)}
                  formik={formik}
                  name='dateBasic'
                  label='Select Day'
                  placeHolder='-Select Date-'
                  optionKey='title'
                  marginBottom={15}
                  required
                />
              )}
              {formik?.values?.monthly?.value === 2 && (
                <Grid container columnSpacing={2.5}>
                  <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                    <SelectBox
                      list={MONTH_SLOT_TYPE}
                      formik={formik}
                      name='monthSlot'
                      label='Select Type'
                      placeHolder='-Select Type-'
                      optionKey='title'
                      marginBottom={15}
                      required
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                    <SelectBox
                      list={DAYS_TYPE}
                      formik={formik}
                      name='day'
                      label='Select Day'
                      placeHolder='-Select Day-'
                      optionKey='title'
                      marginBottom={15}
                      required
                    />
                  </Grid>
                </Grid>
              )}
            </Box>
          )}
          {formik?.values?.frequency?.value === FREQUENCY_TYPE.YEARLY && (
            <Grid container columnSpacing={2.5}>
              <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                <SelectBox
                  list={MONTH_TYPE}
                  formik={formik}
                  name='month'
                  label='Select Month'
                  placeHolder='-Select Month-'
                  optionKey='title'
                  marginBottom={15}
                  required
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                <SelectBox
                  list={numberOfDays(formik?.values?.month?.id)}
                  formik={formik}
                  name='numberOfDay'
                  label='Select Date'
                  placeHolder='-Select Date-'
                  optionKey='title'
                  marginBottom={15}
                  required
                />
              </Grid>
            </Grid>
          )}
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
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
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <TimePicker
                formik={formik}
                name='time'
                label='Time'
                placeHolder='HH:MM AM'
                marginBottom={15}
                disableClearable
              />
            </Grid>
          </Grid>
          <Input
            formik={formik}
            type='text'
            name='subject'
            label='Subject'
            marginBottom={15}
            required
          />
          <TextFormatter
            formik={formik}
            name='template'
            label='Template'
            marginBottom={2}
            height={500}
            required
          />
        </Box>
        {formik?.values?.report && !_isEmpty(formik?.values?.defaultFields) && (
          <Box>
            <Typography marginBottom={2}>Select Default Field</Typography>
            <MultipleSelectButtons
              data={formik?.values?.defaultFields}
              handleChange={(newList: any) =>
                formik.setFieldValue('defaultFields', newList)
              }
            />
          </Box>
        )}
      </Form>
    </Box>
  );
};

export default withRole(
  AddReport,
  modulesAccess?.report?.automaticReportSetting?.addReport
);
