'use client';

import Button from '@/components/Button';
import PageContainer from '@/components/Container/pageContainer';
import { ORG_ROUTE, BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import { useParams, useRouter } from 'next/navigation';
import { reportModuleCheckList } from '@common/mocks/reports';
import { organizationCheckList } from '@common/mocks/organizations';
import CommonFields from './components/CommonFields';
import * as Yup from 'yup';
import { useEffect, useState, Fragment } from 'react';
import moment from 'moment';
import {
  TIME_FORMATE,
  DATE_FORMATE,
  FREQUENCY_TYPE,
  DATE_TYPE,
  DAYS_TYPE,
  MONTH_TYPE,
  MONTH_SLOT_TYPE,
  BUTTON_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import _range from 'lodash/range';
import _isEmpty from 'lodash/isEmpty';
import _filter from 'lodash/filter';
import _split from 'lodash/split';
import _trim from 'lodash/trim';
import _keys from 'lodash/keys';

import SelectDefaultField from './components/SelectDefaultField';
import ReportFields from './components/ReportFields';
import useLangTranslation from '@/contexts/useLangTranslation';
import IconButtonStyled from '@/components/IconButton';
import WithRole from '@/utils/withRole';
import {
  addUpdateAutomaticReport,
  automaticReportPreLoadedContent,
  getOneAutomaticReport,
} from '@/redux/actions/oragnizationActions/report';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import useAuth from '@/contexts/useAuth';
import {
  setAutomaticReportDataRefetch,
  setPreloadedContent,
} from '@/redux/slices/organizationSlices/reportSlice';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _map from 'lodash/map';
import _includes from 'lodash/includes';
import ROLE from '@common/constants/roles';
import {
  getDateFormat,
  getTimeFormat,
  setDatePickerFormat,
} from '@common/helpers/date';
import FocusError from '@/components/FocusError';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';
import { convertStringToArray } from '@common/helpers/defaults';
import { BackSvg } from '@/images/module';

const defaultTimezone = {
  id: 1,
  timezone_name: 'UTC',
  timezone_desc: 'UTC',
  timezone_value: 'UTC',
  alias: 'UTC',
  status: 1,
};

const AddReport = () => {
  const { getOneQuery, addUpdateQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Reports'],
    },
  });
  const { id } = useParams<any>();

  const editId = _size(id) > 0 ? id[0] : NULL;
  const { user, userRole } = useAuth();
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const { preloadedContent } = useSelector((state: RootState) => state.report);

  const isBrokerAdmin = _includes(
    [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
    userRole
  );

  useEffect(() => {
    if (editId && !_isEmpty(preloadedContent)) {
      setDefaultValues(editId);
    }
  }, [editId, preloadedContent]);

  const setDefaultReportFields = (moduleId: number, selectedFields?: any[]) => {
    const checkBoxs = preloadedContent?.selectDefaultField?.[moduleId] || [];
    const defaultFields = _map(checkBoxs, (item: any, key: any) => ({
      key: key,
      name: item,
      isCheck: _includes(selectedFields, key) ? 1 : 0,
    }));
    formik.setFieldValue('report_fields', defaultFields || EMPTY_ARRAY);
  };

  const reportType: Record<number, any> = {
    0: [],
    1: reportModuleCheckList.reportTypeOptions,
    4: reportModuleCheckList.covidReportOptions,
    13: reportModuleCheckList.covidReportOptions,
    14: reportModuleCheckList.userTypeReportOptions,
  };

  const setDefaultValues = async (editId: any) => {
    setLoading(true);
    const res = await getOneAutomaticReport(getOneQuery, {
      id: editId,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      const reportArray =
        _map(preloadedContent?.report_list, (item, key) => ({
          id: parseInt(key),
          label: item,
        })) || [];
      const checkBoxs =
        preloadedContent?.selectDefaultField?.[res?.data.module_id] || [];
      const reportFields = JSON.parse(res?.data.report_fields) || [];
      const selectedFields = _keys(reportFields);
      setDefaultReportFields(res?.data.module_id, selectedFields);
      const otherOptions = res?.data.otheroptions
        ? JSON.parse(res?.data.otheroptions)
        : {};
      formik.setFieldValue(
        'allow_check',
        _size(checkBoxs) === _size(reportFields) ? 1 : 0
      );
      formik.setFieldValue(
        'module_id',
        _find(reportArray, { id: res?.data.module_id }) || NULL
      );
      formik.setFieldValue(
        'email_content',
        res?.data.email_content || EMPTY_STRING
      );
      formik.setFieldValue(
        'send_emails',
        res?.data.send_emails || EMPTY_STRING
      );
      formik.setFieldValue(
        'send_cc_emails',
        res?.data.send_cc_emails || EMPTY_STRING
      );
      formik.setFieldValue(
        'frequency_type',
        res?.data.frequency_type ||
          reportModuleCheckList.frequencyRadio[0]?.value
      );
      formik.setFieldValue(
        'org_timezone',
        _size(res?.data.time_zone_details) !== 0
          ? res?.data?.time_zone_details?.[0]
          : defaultTimezone
      );
      formik.setFieldValue(
        'timezone_time',
        setDatePickerFormat(res?.data?.timezone_time, true)
      );
      formik.setFieldValue(
        'email_subject',
        res?.data.email_subject || EMPTY_STRING
      );
      if (
        _includes(
          [FREQUENCY_TYPE.WEEKLY, FREQUENCY_TYPE.BI_WEEKLY],
          res?.data.frequency_type
        )
      ) {
        const selectedDayIds = convertStringToArray(
          res?.data.weekly_days,
          String
        );
        formik.setFieldValue(
          'weekly_days',
          _map(organizationCheckList?.weeklyOptions, (item: any) => ({
            ...item,
            isCheck: _includes(selectedDayIds, item.key) ? 1 : 0,
          }))
        );
      }
      if (res?.data.frequency_type === FREQUENCY_TYPE.MONTHLY) {
        formik.setFieldValue(
          'monthly_basis',
          res?.data.monthly_basis ||
            reportModuleCheckList.monthlyBasisRadio[0]?.value
        );
        if (res?.data.monthly_basis === 1) {
          formik.setFieldValue(
            'monthly_date_basis',
            _find(DATE_TYPE, { id: res?.data.monthly_date_basis }) || NULL
          );
        }
        if (res?.data.monthly_basis === 2) {
          formik.setFieldValue(
            'monthly_basis_type',
            _find(MONTH_SLOT_TYPE, { id: res?.data.monthly_basis_type }) || NULL
          );
          formik.setFieldValue(
            'monthly_basis_day',
            _find(DAYS_TYPE, { id: parseInt(res?.data.monthly_basis_day) }) ||
              NULL
          );
        }
      }
      if (res?.data.frequency_type === FREQUENCY_TYPE.YEARLY) {
        formik.setFieldValue(
          'year_basis_day',
          _find(DATE_TYPE, { id: res?.data.year_basis_day }) || NULL
        );
        formik.setFieldValue(
          'year_basis_month',
          _find(MONTH_TYPE, { id: parseInt(res?.data.year_basis_month) }) ||
            NULL
        );
      }
      formik.setFieldValue(
        'all_module_items',
        _size(res?.data.f_module_items_value) === 0 ? 1 : 0
      );
      formik.setFieldValue(
        'f_module_items',
        res?.data.f_module_items_value || EMPTY_ARRAY
      );
      formik.setFieldValue(
        'f_health_plans',
        _find(reportModuleCheckList.onHealthPlan, {
          id: res?.data.f_health_plans,
        }) || reportModuleCheckList.onHealthPlan[0]
      );
      if (res?.data.f_module_report_type) {
        let reportTypeId =
          res?.data.module_id === 1
            ? res?.data.f_module_report_type
            : parseInt(res?.data.f_module_report_type);
        formik.setFieldValue(
          'f_module_report_type',
          _find(reportType[res?.data.module_id || 0], {
            id: reportTypeId,
          }) || reportType[res?.data.module_id || 0]?.[0]
        );
      }
      formik.setFieldValue(
        'f_department',
        res?.data.department_details || EMPTY_ARRAY
      );
      formik.setFieldValue(
        'f_location',
        res?.data.location_details || EMPTY_ARRAY
      );
      formik.setFieldValue(
        'f_country',
        _map(
          res?.data.f_country ? _split(res?.data.f_country, ',') : [],
          (item) => {
            const value = _trim(item);
            return {
              id: value,
              name: value,
            };
          }
        )
      );
      formik.setFieldValue(
        'f_state',
        _map(
          res?.data.f_state ? _split(res?.data.f_state, ',') : [],
          (item, index) => {
            const value = _trim(item);
            return {
              id: index + 1,
              state: value,
              stateName: value,
            };
          }
        )
      );
      formik.setFieldValue(
        'f_city',
        _map(
          res?.data.f_city ? _split(res?.data.f_city, ',') : [],
          (item, index) => {
            const value = _trim(item);
            return {
              id: index + 1,
              city: value,
            };
          }
        )
      );
      formik.setFieldValue(
        'f_from_date',
        setDatePickerFormat(res?.data.f_from_date) || NULL
      );
      formik.setFieldValue(
        'f_to_date',
        setDatePickerFormat(res?.data.f_to_date) || NULL
      );
      formik.setFieldValue(
        'f_terminated_users',
        res?.data.f_terminated_users ||
          reportModuleCheckList.terminatedUserRadio[1]?.value
      );
      formik.setFieldValue(
        'f_engagement_report',
        res?.data.f_engagement_report || NULL
      );
      formik.setFieldValue(
        'challenge_status',
        _find(reportModuleCheckList?.challengeStatusOptions, {
          id: parseInt(otherOptions?.challenge_status),
        }) || reportModuleCheckList?.challengeStatusOptions[0]
      );
      // formik.setFieldValue('challenge_type', res?.data.challenge_type || NULL);
      formik.setFieldValue(
        'are_you_caccinated',
        _find(reportModuleCheckList?.vaccinatedOptions, {
          id: parseInt(otherOptions?.are_you_caccinated),
        }) || reportModuleCheckList?.vaccinatedOptions[0]
      );
      formik.setFieldValue(
        'eligible_to_come_to_word',
        _find(reportModuleCheckList?.eligibleOptions, {
          id: parseInt(otherOptions?.eligible_to_come_to_word),
        }) || reportModuleCheckList?.eligibleOptions[0]
      );
      formik.setFieldValue(
        'deviced_type',
        _find(reportModuleCheckList?.deviceTypeRadio, {
          value: parseInt(otherOptions?.deviced_type),
        })?.value ?? reportModuleCheckList?.deviceTypeRadio[0]?.value
      );
      formik.setFieldValue(
        'event_type',
        res?.data.event_type || reportModuleCheckList.eventTypeRadio[0]?.value
      );
      formik.setFieldValue('event_list', res?.data.event_list || EMPTY_ARRAY);
      formik.setFieldValue('event_dates', res?.data.event_dates || EMPTY_ARRAY);
      reportModuleCheckList.dataSourcOptionsCheck;
      formik.setFieldValue(
        'data_source',
        _map(reportModuleCheckList.dataSourcOptionsCheck, (item) => {
          return {
            ...item,
            isCheck: _includes(otherOptions?.data_source, String(item?.key))
              ? 1
              : 0,
          };
        })
      );
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (_isEmpty(preloadedContent)) {
      preLoadedData();
    }
    if (!_isEmpty(preloadedContent)) {
      formik.setFieldValue(
        'email_content',
        preloadedContent?.email_content || EMPTY_STRING
      );
    }
  }, [preloadedContent]);

  const preLoadedData = async () => {
    setLoading(true);
    const payload = {
      org_id: user.org_id,
    };
    const res = await automaticReportPreLoadedContent(getOneQuery, payload);
    if (res?.success === 1) {
      dispatch(setPreloadedContent(res?.data));
    } else {
      dispatch(setPreloadedContent(NULL));
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const validationSchema = Yup.object().shape({
    email_subject: Yup.string().required('Email Subject is required'),
    module_id: Yup.object().required('Report is required'),
    email_content: Yup.string().required('Template is required'),
    frequency_type: Yup.string().required('Frequency type is required'),
    org_timezone: Yup.object().required('Timezone is required'),
    send_emails: Yup.string().required('Notify Emails is required'),
    weekly_days: Yup.array().when('frequency_type', (condition, schema) =>
      condition[0] === FREQUENCY_TYPE.WEEKLY ||
      condition[0] === FREQUENCY_TYPE.BI_WEEKLY
        ? schema
            .required('Day is required')
            .min(1, 'Please select at least one day')
        : schema.notRequired()
    ),
    monthly_date_basis: Yup.object().when(
      ['frequency_type', 'monthly_basis'],
      (condition, schema) =>
        condition[0] === FREQUENCY_TYPE.MONTHLY && condition[1] === 1
          ? schema.required('Date is required')
          : schema.notRequired()
    ),
    monthly_basis_type: Yup.object().when(
      ['frequency_type', 'monthly_basis'],
      (condition, schema) =>
        condition[0] === FREQUENCY_TYPE.MONTHLY && condition[1] === 2
          ? schema.required('Please select a type of week')
          : schema.notRequired()
    ),
    monthly_basis_day: Yup.object().when(
      ['frequency_type', 'monthly_basis'],
      (condition, schema) =>
        condition[0] === FREQUENCY_TYPE.MONTHLY && condition[1] === 2
          ? schema.required('Please select a day of week')
          : schema.notRequired()
    ),
    year_basis_day: Yup.object().when('frequency_type', (condition, schema) =>
      condition[0] === FREQUENCY_TYPE.YEARLY
        ? schema.required('Year Basis Day is required')
        : schema.notRequired()
    ),
    year_basis_month: Yup.object().when('frequency_type', (condition, schema) =>
      condition[0] === FREQUENCY_TYPE.YEARLY
        ? schema.required('Year Basis Month is required')
        : schema.notRequired()
    ),
    // challenge_type: Yup.object().when('module_id', (condition, schema) =>
    //   condition[0]?.id === 3
    //     ? schema.required('Challenge Type is required')
    //     : schema.notRequired()
    // ),
    f_from_date: Yup.object().when('module_id', (condition, schema) =>
      _includes([9, 10], condition[0]?.id)
        ? schema.required('From date is required.')
        : schema
            .notRequired()
            .test(
              'is-required-if-f_to_date',
              'From date is required.',
              function (value) {
                const { f_to_date } = this.parent;
                if (f_to_date) {
                  return !!value;
                }
                return true;
              }
            )
    ),
    f_to_date: Yup.object().when('module_id', (condition, schema) =>
      _includes([9, 10], condition[0]?.id)
        ? schema.required('To date is required.')
        : schema
            .notRequired()
            .test(
              'is-required-if-f_from_date',
              'To date is required.',
              function (value) {
                const { f_from_date } = this.parent;
                if (f_from_date) {
                  return !!value;
                }
                return true;
              }
            )
    ),
    f_module_items: Yup.array().when('module_id', (module, schema) => {
      const moduleId = module?.[0]?.id;
      const messageMap: Record<number, { required: string; min: string }> = {
        3: {
          required: 'Challenge is required',
          min: 'Please select at least one challenge',
        },
        11: {
          required: 'Quiz is required',
          min: 'Please select at least one quiz',
        },
        15: {
          required: 'Reimbursement form is required.',
          min: 'Please select at least one reimbursement form',
        },
      };
      if ([3, 11, 15].includes(moduleId)) {
        const messages = messageMap[moduleId];
        if (messages) {
          return schema
            .required(messages.required)
            .min(1, messages.min)
            .max(1, 'You can select only one item');
        } else {
          return schema;
        }
      }
      if (moduleId === 14) {
        return schema.notRequired().max(1, 'You can select only one item');
      }
      return schema.notRequired();
    }),
    activity_id: Yup.object().when('module_id', (condition, schema) =>
      condition[0]?.id === 15
        ? schema.required('Reimbursement Type is required')
        : schema.notRequired()
    ),
  });

  const handleAutomaticReport = async (values: any) => {
    setLoading(true);
    const reportFields = _map(
      _filter(values.report_fields, { isCheck: 1 }),
      (item) => item.key
    );
    let payload: any = {
      id: editId || UNDEFINED,
      org_id: user.org_id,
      module_id: values.module_id?.id,
      send_emails: values.send_emails,
      send_cc_emails: values.send_cc_emails,
      org_timezone: values.org_timezone?.timezone_name,
      timezone_time: getTimeFormat(values.timezone_time) || UNDEFINED,
      email_subject: values.email_subject,
      email_content: values.email_content,
      frequency_type: values.frequency_type,
      weekly_days: _includes([2, 3], values.frequency_type)
        ? _map(_filter(values.weekly_days, { isCheck: 1 }), 'key')?.join(',')
        : UNDEFINED,
      monthly_basis: values.monthly_basis || UNDEFINED,
      monthly_date_basis: values.monthly_date_basis?.id || UNDEFINED,
      monthly_basis_day: values.monthly_basis_day?.id || UNDEFINED,
      monthly_basis_type: values.monthly_basis_type?.id || UNDEFINED,
      year_basis_day: values.year_basis_day?.id || UNDEFINED,
      year_basis_month: values.year_basis_month?.id || UNDEFINED,
      f_module_items: !values?.all_module_items
        ? _map(values.f_module_items, 'id')
        : UNDEFINED,
      f_department:
        JSON.stringify(_map(values.f_department, 'id')) || UNDEFINED,
      f_location: JSON.stringify(_map(values.f_location, 'id')) || UNDEFINED,
      f_country: JSON.stringify(_map(values.f_country, 'name')) || UNDEFINED,
      f_state: JSON.stringify(_map(values.f_state, 'state')) || UNDEFINED,
      f_city: JSON.stringify(_map(values.f_city, 'city')) || UNDEFINED,
      f_module_report_type: values.f_module_report_type?.id || UNDEFINED,
      f_health_plans: values.f_health_plans?.id || UNDEFINED,
      f_from_date:
        getDateFormat(values.f_from_date, DATE_FORMATE.DD_MM_YYYY) || UNDEFINED,
      f_to_date:
        getDateFormat(values.f_to_date, DATE_FORMATE.DD_MM_YYYY) || UNDEFINED,
      f_terminated_users: values.f_terminated_users || UNDEFINED,

      report_fields: reportFields,
    };

    if (values.module_id?.id === 2) {
      payload = {
        ...payload,
        f_engagement_report: values.f_engagement_report,
      };
    }

    if (values.module_id?.id === 3) {
      payload = {
        ...payload,
        // challenge_type: values.challenge_type?.id,
        challenge_status: values.challenge_status?.id,
      };
    }

    if (values.module_id?.id === 4) {
      payload = {
        ...payload,
        are_you_caccinated: values.are_you_caccinated?.id,
        eligible_to_come_to_word: values.eligible_to_come_to_word?.id,
      };
    }

    if (values.module_id?.id === 7) {
      payload = {
        ...payload,
        deviced_type: values.deviced_type,
      };
    }
    if (values.module_id?.id === 8) {
      payload = {
        ...payload,
        event_type: values.event_type,
        event_list: _map(values.event_list, 'id') || UNDEFINED,
        event_dates: _map(values.event_dates, 'Dayid') || UNDEFINED,
      };
    }
    if (values.module_id?.id === 9) {
      payload = {
        ...payload,
        data_source: _map(
          _filter(values?.data_source, { isCheck: 1 }),
          (item) => item.key
        ),
      };
    }
    if (values.module_id?.id === 15) {
      payload = {
        ...payload,
        f_module_report_type: values.activity_id?.id,
      };
    }

    const res = await addUpdateAutomaticReport(addUpdateQuery, payload, editId);
    if (res?.success === 1) {
      successToast(res?.message);
      dispatch(setAutomaticReportDataRefetch(true));
      router.push(ORG_ROUTE.AUTOMATIC_REPORT_SETTING);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const reportFields = {
    all_module_items: 0,
    f_module_items: EMPTY_ARRAY,
    f_health_plans: reportModuleCheckList.onHealthPlan[0],
    f_module_report_type: NULL,
    f_department: EMPTY_ARRAY,
    f_location: EMPTY_ARRAY,
    f_country: EMPTY_ARRAY,
    f_state: EMPTY_ARRAY,
    f_city: EMPTY_ARRAY,
    f_from_date: NULL,
    f_to_date: NULL,
    f_terminated_users: reportModuleCheckList.terminatedUserRadio[1]?.value,
    f_engagement_report: 0,
    challenge_status: reportModuleCheckList.challengeStatusOptions[0],
    // challenge_type: NULL,
    activity_id: NULL,
    are_you_caccinated: reportModuleCheckList.vaccinatedOptions[0],
    eligible_to_come_to_word: reportModuleCheckList.eligibleOptions[0],
    deviced_type: reportModuleCheckList.deviceTypeRadio[0]?.value,
    event_type: reportModuleCheckList.eventTypeRadio[0]?.value,
    event_list: EMPTY_ARRAY,
    event_dates: EMPTY_ARRAY,
    data_source: reportModuleCheckList.dataSourcOptionsCheck,
    allow_check: 0,
  };

  const formik = useFormik({
    initialValues: {
      module_id: NULL,
      email_content: '',
      send_emails: '',
      send_cc_emails: '',
      frequency_type: reportModuleCheckList.frequencyRadio[0]?.value,
      org_timezone: defaultTimezone,
      timezone_time: moment('06:00 AM', TIME_FORMATE.HH_MM_A),
      email_subject: '',
      weekly_days: organizationCheckList?.weeklyOptions,
      monthly_basis: reportModuleCheckList.monthlyBasisRadio[0]?.value,
      monthly_date_basis: NULL,
      monthly_basis_type: NULL,
      monthly_basis_day: NULL,
      year_basis_day: NULL,
      year_basis_month: NULL,
      report_fields: EMPTY_ARRAY,
      ...reportFields,
    },
    validationSchema,
    onSubmit: handleAutomaticReport,
  });

  useEffect(() => {
    if (editId) return;
    formik.setFieldValue(
      'f_module_report_type',
      reportType[formik.values.module_id?.['id'] || 0]?.[0] || NULL
    );
  }, [formik.values.module_id]);

  return (
    <PageContainer
      moduleTitle='Add Report'
      pageTitle='Add New Report'
      startIcon={
        <Fragment>
          <IconButtonStyled onClick={() => router.back()}>
            <BackSvg fillColor='var(--icon-opacity)' />
          </IconButtonStyled>{' '}
        </Fragment>
      }
    >
      <Stack
        component={'form'}
        onSubmit={formik.handleSubmit}
        direction={'column'}
        gap={'16px'}
      >
        <FocusError formik={formik} />
        <ReportFields
          reportFields={reportFields}
          formik={formik}
          loading={loading}
          editId={editId}
          setDefaultReportFields={setDefaultReportFields}
        />
        <CommonFields formik={formik} loading={loading} />
        {formik.values.module_id && !_isEmpty(formik.values.report_fields) && (
          <SelectDefaultField formik={formik} loading={loading} />
        )}
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            formik={formik}
            effect='progress'
            loading={loading}
            text={editId ? 'Update' : 'Save'}
          />
          <Button
            className='outline-primary'
            text='Cancel'
            onClick={() => {
              router.push(ORG_ROUTE.AUTOMATIC_REPORT_SETTING);
            }}
          />
        </Stack>
      </Stack>
    </PageContainer>
  );
};

export default WithRole(AddReport, modulesAccess.reports);
