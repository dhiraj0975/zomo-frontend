'use client';

// Libraries
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _map from 'lodash/map';
import _slice from 'lodash/slice';
import _includes from 'lodash/includes';
import _filter from 'lodash/filter';
import _size from 'lodash/size';
import _cloneDeep from 'lodash/cloneDeep';

// Common Components
import HTMLText from '@/components/HTMLText';
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import { Form, StatusSectionStyled } from '@/styles/common';
import { downloadReport } from '@/components/Report/handlePagination';
import CommonFields from '@/components/Report/commonFields';
import { infoNotesList } from '@/components/Report/notes';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  EMPTY_ARRAY,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { addReport } from '@/utils/breadcrumbList';
import { useServerToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { reportModuleCheckList } from '@common/mocks/reports';
import {
  reportList,
  reportModuleShowFields,
} from '@/components/Report/mockData';
import { REPORT_TYPE } from '@/components/Report/mockData';

// Redux
import { useDispatch } from '@/redux/store';
import { clearActiveOrganizationsList } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';

// Hook
import useAuth from '@/contexts/useAuth';

const Filters = ({
  loading,
  apply,
  reset,
  setLoading,
  clearAllState,
  downloadFile,
}: any) => {
  const { userRole } = useAuth();
  const { getListQuery } = useApiQueries();
  const serverErrorToast = useServerToast();

  useBreadcrumb('Add Report', addReport);

  const dispatch = useDispatch();

  const [ehaOrganizationsList, setEhaOrganizationsList] =
    useState<boolean>(false);
  const [initialValues] = useState<any>({
    customFieldsList: EMPTY_ARRAY,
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
    customField: EMPTY_STRING,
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
    campaign: NULL,
    allActivities: false,
    activities: EMPTY_ARRAY,
    rewardWithActivities: EMPTY_ARRAY,
    userType: reportModuleCheckList?.userType[0],
    onHealthPlan: reportModuleCheckList?.onHealthPlan[0],
    commonReportType: reportModuleCheckList?.commonReportType[0],
    allPlans: false,
    plans: EMPTY_ARRAY,
    engagementReport: false,
    notificationEmail: EMPTY_STRING,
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
    medicalPlan: reportModuleCheckList?.medicalPlan[0],
    gender: reportModuleCheckList?.gender[0],
    age: reportModuleCheckList?.age[0],
    range: EMPTY_STRING,
    dataSource: _cloneDeep(reportModuleCheckList?.dataSource),
    biometricDataSource: _cloneDeep(reportModuleCheckList?.biometricDataSource),
    biometricDataSource2: true,
    displayData: reportModuleCheckList?.displayData[0],
    allUsers: false,
    users: EMPTY_ARRAY,
    quiz: NULL,
    reimbursementForm: NULL,
    reimbursementType: NULL,
    year: NULL,
  });

  const validationSchema = Yup.object().shape({
    organization: Yup.mixed().when('report', (condition, schema) =>
      !_includes(reportModuleShowFields[condition[0]?.id], 'searchMember')
        ? schema.required('Organization is required.')
        : schema.notRequired()
    ),
    searchMember: Yup.string().when('report', (condition, schema) =>
      _includes(reportModuleShowFields[condition[0]?.id], 'searchMember')
        ? schema.required('Please enter keyword.')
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
      _includes([REPORT_TYPE.ACTIVITY, REPORT_TYPE.CAMPAIGN], condition[0]?.id)
        ? schema.required('From date is required.')
        : schema
            .notRequired()
            .test(
              'is-required-if-toDate',
              'From date is required.',
              function (value) {
                const { toDate } = this.parent;
                if (toDate) {
                  return !!value;
                }
                return true;
              }
            )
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
      _includes([REPORT_TYPE.ACTIVITY, REPORT_TYPE.CAMPAIGN], condition[0]?.id)
        ? schema.required('To date is required.')
        : _includes(
            [
              REPORT_TYPE.LOGIN,
              REPORT_TYPE.APP_DOWNLOAD,
              REPORT_TYPE.LOGIN_AGREEMENT,
            ],
            condition[0]?.id
          ) && condition[1]?.value !== 3
        ? schema.notRequired()
        : schema
            .notRequired()
            .test(
              'is-required-if-fromDate',
              'To date is required.',
              function (value) {
                const { fromDate } = this.parent;
                if (fromDate) {
                  return !!value;
                }
                return true;
              }
            )
    ),
    date: Yup.date().when('report', (condition, schema) =>
      _includes(reportModuleShowFields[condition[0]?.id], 'date') &&
      !condition[1]
        ? schema.required('Date is required.')
        : schema.notRequired()
    ),
    quiz: Yup.object().when('report', (condition, schema) =>
      _includes(reportModuleShowFields[condition[0]?.id], 'quizzes')
        ? schema.required('Quiz is required.')
        : schema.notRequired()
    ),
    year: Yup.object().when('report', (condition, schema) =>
      _includes(reportModuleShowFields[condition[0]?.id], 'year')
        ? schema.required('Year is required.')
        : schema.notRequired()
    ),
    campaign: Yup.mixed().when('report', (condition, schema) =>
      !_includes(
        [REPORT_TYPE.INCENTIVE, REPORT_TYPE.HRA_COHORT],
        condition[0]?.id
      ) && _includes(reportModuleShowFields[condition[0]?.id], 'campaign')
        ? schema.required('Campaign is required.')
        : schema.notRequired()
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      if (
        _includes(shouldShowMultiSelectReport, values?.report?.id) &&
        !_includes(values?.report?.id, 'searchMember') &&
        _size(values?.organization) === 0
      ) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        formik.setFieldTouched('organization', true, false);
        formik.setFieldError('organization', 'Organization is required.');
        return;
      }
      if (showDownloadButton) {
        setLoading(true);
        try {
          const response: any = await downloadReport(values, getListQuery);
          if (response?.data?.success) {
            downloadFile(response?.data?.data);
            return setLoading(false);
          }
          setLoading(false);
          serverErrorToast(response);
        } catch (error) {
          setLoading(false);
          return serverErrorToast(error);
        }
        return;
      }
      apply({
        ...values,
        ...(values?.report?.id === REPORT_TYPE.MY_PLAN ||
        values?.report?.id === REPORT_TYPE.ANNUAL_COHORT ||
        values?.report?.id === REPORT_TYPE.HRA_COHORT
          ? { goto_back: true }
          : {}),
      });
    },
  });

  const shouldShowMultiSelectReport = [
    REPORT_TYPE.HCP_AGE_GENDER_PREVENTIVE_CARE,
    REPORT_TYPE.HCP_ENGAGEMENT,
    REPORT_TYPE.HCP_HEALTH,
    REPORT_TYPE.HCP_PHYSICIAN_TOBACCO_AFFIDAVIT_DETAIL,
    REPORT_TYPE.HCP_TOBACCO_AFFIDAVIT,
    REPORT_TYPE.HRA_DETAIL,
  ];

  const isMultiSelectReport = _includes(
    shouldShowMultiSelectReport,
    formik?.values?.report?.id
  );

  const clearValidation = (report: any) => {
    const isHraEhaReport = REPORT_TYPE.HRA_EHA === report?.id;
    clearAllState();
    formik.setErrors({}); // Clear all errors
    formik.setTouched({}); // Clear all touched fields
    formik.resetForm({
      values: {
        ...initialValues,
        report,
        organization: _includes(shouldShowMultiSelectReport, report?.id)
          ? EMPTY_ARRAY
          : NULL,
        campaign: _includes([1], report?.id) ? EMPTY_ARRAY : NULL,
        dataSource: _cloneDeep(reportModuleCheckList?.dataSource),
        biometricDataSource: _cloneDeep(
          reportModuleCheckList?.biometricDataSource
        ),
      },
    });
    if (isHraEhaReport || ehaOrganizationsList) {
      setEhaOrganizationsList(isHraEhaReport);
      dispatch(clearActiveOrganizationsList());
    }
  };

  const setTouchedInMultiValuesFields = async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
    formik.setFieldTouched('plans', true);
  };

  const showDownloadButton = _includes(
    [
      REPORT_TYPE.BILLBOARDS,
      REPORT_TYPE.ACTIVITY,
      REPORT_TYPE.ENGAGEMENT_COMPARISON,
      REPORT_TYPE.BIOMETRICS,
      REPORT_TYPE.LOGIN,
      REPORT_TYPE.APP_DOWNLOAD,
      REPORT_TYPE.LOGIN_AGREEMENT,
      REPORT_TYPE.HCP_ENGAGEMENT,
      REPORT_TYPE.CAMPAIGN,
    ],
    formik?.values?.report?.id
  );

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
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text={showDownloadButton ? 'Download' : 'Filter'}
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              onClick={setTouchedInMultiValuesFields}
              loading={loading}
              width={showDownloadButton ? 105 : 85}
            />
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Clear'
              backgroundColor='var(--color-button-background-secondary)'
              textColor='var(--color-button-text-secondary)'
              borderColor='var(--color-button-background-secondary)'
              onClick={() => {
                formik.resetForm({ values: initialValues });
                reset();
              }}
              width={85}
            />
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <SelectBox
            list={_filter(_slice(reportList, 1), (list) =>
              _includes(list?.authorized, userRole)
            )}
            formik={formik}
            name='report'
            label='Report'
            placeHolder='-Select Report-'
            groupBy='type'
            onChange={clearValidation}
            optionKey='title'
            marginBottom={15}
          />
          <CommonFields
            formik={formik}
            isMultiSelectReport={isMultiSelectReport}
          />
        </Box>
      </Form>
      {infoNotesList?.[formik?.values?.report?.id] && (
        <Box>
          <Typography className='text-decoration' marginBottom={1}>
            Note :
          </Typography>
          {_map(infoNotesList?.[formik?.values?.report?.id], (item: any) => (
            <Typography
              key={item?.id}
              fontWeight={400}
              marginBottom={1}
              sx={{
                '& .label': {
                  fontWeight: 500,
                },
                '&:last-child': { marginBottom: 0 },
              }}
            >
              <HTMLText text={item?.note} />
            </Typography>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default Filters;
