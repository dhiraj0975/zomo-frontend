'use client';

import Button from '@/components/Button';
import PageContainer from '@/components/Container/pageContainer';
import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import React, { Fragment, useEffect, useState } from 'react';
import Typography from '@mui/material/Typography';
import {
  BUTTON_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  LIMIT,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import _range from 'lodash/range';
import ReportFields from './components/ReportFields';
import { reportModuleCheckList, reportOptions } from '@common/mocks/reports';
import FilteredDataTable from './components/FilteredDataTable';
import SelectBox from '@/components/SelectBox';
import * as Yup from 'yup';
import { useTranslation } from '@/contexts/LangContext';
import useLangTranslation from '@/contexts/useLangTranslation';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import _includes from 'lodash/includes';
import { getDateFormat } from '@common/helpers/date';
import { downloadCSVFile, downloadXLSXFile } from '@common/helpers/document';
import { reportDownloadQuery } from '@/redux/actions/oragnizationActions/report';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { dispatch, RootState, useSelector } from '@/redux/store';
import {
  setReportTableData,
  setReportDownloadPaginateRefetch,
} from '@/redux/slices/organizationSlices/reportSlice';
import WithRole from '@/utils/withRole';
import moment from 'moment';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import { modulesAccess } from '@/utils/allowRoles';
import { decrypt } from '@/utils/crypto';
import _join from 'lodash/join';
import _filter from 'lodash/filter';
import _size from 'lodash/size';
import { useRouter } from 'next/navigation';
import { ORG_ROUTE, BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import _slice from 'lodash/slice';
import IconButtonStyled from '@/components/IconButton';
import HealthTable from './components/healthTable';
import { BackSvg } from '@/images/module';
import { getOneEhaSurveySettings } from '@/redux/actions/oragnizationActions/eha';

const DownloadRequest = () => {
  const { getOneQuery, addUpdateQuery } = useApiQueries();
  const { userRole, user } = useAuth();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Reports'],
    },
  });
  const { t } = useTranslation();
  const [showTable, setShowTable] = useState(false);
  const [reportModule, setReportModule] = useState<any>(NULL);
  const [loading, setLoading] = useState(false);
  const [downloadLoading, setDownloadLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);

  const { tableFilter } = useSelector((state: RootState) => state.commonSlice);
  const {
    reportTableData: { headerList },
  } = useSelector((state) => state.report);

  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const serverErrorToast = useServerToast();
  const {
    reportTableData: { detailsReport },
  } = useSelector((state) => state.report);
  const [filtered, setFiltered] = useState(false);
  const router = useRouter();

  const isBrokerAdmin = _includes(
    [ROLE.BROKER_ADMIN, ROLE.BROKER, ROLE.REGIONAL_ADMIN],
    userRole
  );

  const setEHAStatus = async () => {
    setLoading(true);
    const res = await getOneEhaSurveySettings(getOneQuery, {
      organization_id: user.org_id,
    });
    if (res?.success === 1) {
      if (res?.data) {
        formik.setFieldValue('EHAStatus', res?.data?.status);
      }

      setLoading(false);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const validationSchema = Yup.object().shape({
    module_id: Yup.object().required('Report is required.'),
    activity_id: Yup.object().when('module_id', {
      is: (module_id: any) => module_id?.id == 15, //Reimbursement
      then: (schema) => schema.required('Reimbursement Form is required.'),
      otherwise: (schema) => schema.notRequired(),
    }),
    form_id: Yup.object().when('module_id', {
      is: (module_id: any) => module_id?.id == 15, //Reimbursement
      then: (schema) => schema.required('Reimbursement Type is required.'),
      otherwise: (schema) => schema.notRequired(),
    }),
    schedule_id: Yup.object().when('module_id', {
      is: (module_id: any) => module_id?.id == 3, //Challenge
      then: (schema) => schema.required('Challenge is required.'),
      otherwise: (schema) => schema.notRequired(),
    }),
    plan_id: Yup.array().when(
      ['module_id', 'display_all'],
      (condition, schema) =>
        condition[0]?.id === 2 && !condition[1]
          ? schema
              .required('Plan is required.')
              .min(1, 'Please select at least one plan.')
          : schema.notRequired()
    ),
    start_date: Yup.date().when(
      ['module_id', 'access_type'],
      (condition, schema) =>
        (_includes([17, 18, 19], condition[0]?.id) &&
          (condition[1] === 2 || condition[1] === 3)) ||
        _includes([9, 10, 14], condition[0]?.id)
          ? schema.required(
              `${
                _includes([14], condition[0]?.id) ? 'Date' : 'From date'
              } is required.`
            )
          : schema.notRequired()
      // .test(
      //   'is-required-if-end_date',
      //   'From date is required.',
      //   function (value) {
      //     const { end_date } = this.parent;
      //     if (end_date) {
      //       return !!value;
      //     }
      //     return true;
      //   }
      // )
    ),
    end_date: Yup.date().when(
      ['module_id', 'access_type'],
      (condition, schema) =>
        (_includes([17, 18, 19], condition[0]?.id) && condition[1] === 3) ||
        _includes([9, 10], condition[0]?.id)
          ? schema.required('To date is required.')
          : schema.notRequired()
      // .test(
      //   'is-required-if-start_date',
      //   'To date is required.',
      //   function (value) {
      //     const { start_date } = this.parent;
      //     if (start_date) {
      //       return !!value;
      //     }
      //     return true;
      //   }
      // )
    ),
    quiz_id: Yup.object().when('module_id', {
      is: (module_id: any) => module_id?.id == 11, //Quiz
      then: (schema) => schema.required('Quiz is required.'),
      otherwise: (schema) => schema.notRequired(),
    }),
    campaign_id: Yup.object().when('module_id', (condition, schema) =>
      _includes([14], condition[0]?.id)
        ? schema.required('Campaign is required.')
        : schema.notRequired()
    ),
  });

  const showLoading = (type: number, loading: boolean) => {
    if (type === 1) {
      setTableLoading(loading);
    } else {
      setDownloadLoading(loading);
    }
  };

  const handleReportDownload = async (values: any, type: number) => {
    setFiltersData(values);
    const moduleName = values?.module_id?.name;
    showLoading(type, true);
    let cCustomFeild = {};
    if (moduleName === 'covid19' || moduleName === 'incentive') {
      const customFieldData = Object.keys(values)
        .filter((key) => key.startsWith('custom_field_')) // Only include fields that start with "custom_field_"
        .reduce<Record<string, any>>((acc, key) => {
          const fieldId = key.replace('custom_field_', ''); // Extract the ID from the field name
          acc[fieldId] = values[key]; // Add the ID-value pair to the object
          return acc;
        }, {});
      if (Object.keys(customFieldData).length > 0) {
        cCustomFeild = customFieldData;
      }
    }

    let payload: any = {
      result_type: type,
      page: type === 1 ? values?.page || 1 : UNDEFINED,
      limit: type === 1 ? values?.limit || LIMIT : UNDEFINED,
      search_str: values?.searchValue || '',
    };

    switch (moduleName) {
      case 'biometrics':
        break;
      case 'billboard':
        payload = {
          org_id: user.org_id,
          auto_request: 0,
          department_id: !values?.all_departments
            ? !_isEmpty(values?.department_id)
              ? _map(values?.department_id, 'id')
              : UNDEFINED
            : UNDEFINED,
          location_id: !values?.all_locations
            ? !_isEmpty(values?.location_id)
              ? _map(values?.location_id, 'id')
              : UNDEFINED
            : UNDEFINED,
          start_date: values?.start_date
            ? getDateFormat(values?.start_date, 'DD-MM-YYYY')
            : UNDEFINED,
          end_date: values?.end_date
            ? getDateFormat(values?.end_date, 'DD-MM-YYYY')
            : UNDEFINED,
          device_type: values?.source,
          terminated_users: values?.terminated_users,
        };
        break;
      case 'login':
        payload = {
          department_id: !values?.all_departments
            ? !_isEmpty(values?.department_id)
              ? _map(values?.department_id, 'id')
              : UNDEFINED
            : UNDEFINED,
          location_id: !values?.all_locations
            ? !_isEmpty(values?.location_id)
              ? _map(values?.location_id, 'id')
              : UNDEFINED
            : UNDEFINED,
          access: values?.access,
          access_type: values?.access_type,
          logintype: values?.logintype,
          terminated_users: values?.terminated_users,
          is_detail: values?.is_detail,
          start_date:
            values?.access_type === 2 || values?.access_type === 3
              ? getDateFormat(values?.start_date, 'DD-MM-YYYY')
              : UNDEFINED,
          end_date:
            values?.access_type === 3
              ? getDateFormat(values?.end_date, 'DD-MM-YYYY')
              : UNDEFINED,
        };
        break;
      case 'appdownload':
        payload = {
          access: 1,
          access_type: values?.access_type,
          terminated_users: values?.terminated_users,
          platform: values?.platform,
          start_date: getDateFormat(values?.start_date, 'DD-MM-YYYY'),
          end_date: getDateFormat(values?.end_date, 'DD-MM-YYYY'),
        };
        break;
      case 'loginagreement':
        payload = {
          org_id: user.org_id,
          department_id: !values?.all_departments
            ? !_isEmpty(values?.department_id)
              ? _map(values?.department_id, 'id')
              : UNDEFINED
            : UNDEFINED,
          location_id: !values?.all_locations
            ? !_isEmpty(values?.location_id)
              ? _map(values?.location_id, 'id')
              : UNDEFINED
            : UNDEFINED,
          access_type: values?.access_type,
          terminated_users: values?.terminated_users,
          start_date:
            values?.access_type === 2 || values?.access_type === 3
              ? getDateFormat(values?.start_date, 'DD-MM-YYYY')
              : UNDEFINED,
          end_date:
            values?.access_type === 3
              ? getDateFormat(values?.end_date, 'DD-MM-YYYY')
              : UNDEFINED,
        };
        break;
      case 'engagementcomparison':
        payload = {
          org_id: user.org_id,
          camp_id: values?.campaign_id?.id,
          department_ids: !values?.all_departments
            ? !_isEmpty(values?.department_id)
              ? _map(values?.department_id, 'id')
              : UNDEFINED
            : UNDEFINED,
          location_ids: !values?.all_locations
            ? !_isEmpty(values?.location_id)
              ? _map(values?.location_id, 'id')
              : UNDEFINED
            : UNDEFINED,
          user_type: values?.user_type || UNDEFINED,
          on_insurance_plan: values?.on_insurance_plan,
          date: values?.start_date
            ? getDateFormat(values?.start_date, 'DD-MM-YYYY')
            : UNDEFINED,
          terminated_users: values?.terminated_users,
        };
        break;
      case 'covid19':
        payload = {
          ...payload,
          org_id: user.org_id,
          department_id: !values?.all_departments
            ? !_isEmpty(values?.department_id)
              ? _map(values?.department_id, 'id')
              : UNDEFINED
            : UNDEFINED,
          location_id: !values?.all_locations
            ? !_isEmpty(values?.location_id)
              ? _map(values?.location_id, 'id')
              : UNDEFINED
            : UNDEFINED,
          country: !values?.all_work_countries
            ? !_isEmpty(values?.country)
              ? _map(values?.country, 'name')
              : UNDEFINED
            : UNDEFINED,
          state: !values?.all_work_states
            ? !_isEmpty(values?.state)
              ? _map(values?.state, 'state')
              : UNDEFINED
            : UNDEFINED,
          city: !values?.all_work_cities
            ? !_isEmpty(values?.city)
              ? _map(values?.city, 'city')
              : UNDEFINED
            : UNDEFINED,
          rtype: values?.rtype?.id,
          vaccinated: values?.vaccinated?.id,
          eligibletowork: values?.eligibletowork?.id,
          show_terminated_users: values?.terminated_users,
          custom_field: !_isEmpty(cCustomFeild)
            ? JSON.stringify(cCustomFeild)
            : UNDEFINED,
          start_date: getDateFormat(values?.start_date, 'DD-MM-YYYY'),
          end_date: getDateFormat(values?.end_date, 'DD-MM-YYYY'),
        };
        break;
      case 'quicklink':
        payload = {
          ...payload,
          org_id: user.org_id,
          qld_id: !values?.all_documentlink
            ? !_isEmpty(values?.qld_id)
              ? _map(values?.qld_id, 'id')
              : UNDEFINED
            : UNDEFINED,
          department_id: !values?.all_departments
            ? !_isEmpty(values?.department_id)
              ? _map(values?.department_id, 'id')
              : UNDEFINED
            : UNDEFINED,
          location_id: !values?.all_locations
            ? !_isEmpty(values?.location_id)
              ? _map(values?.location_id, 'id')
              : UNDEFINED
            : UNDEFINED,

          show_terminated_users: values?.terminated_users,
          start_date: getDateFormat(values?.start_date, 'DD-MM-YYYY'),
          end_date: getDateFormat(values?.end_date, 'DD-MM-YYYY'),
        };
        break;
      case 'emotionalwellbeing':
        payload = {
          ...payload,
          org_id: user.org_id,
          department_id: !values?.all_departments
            ? !_isEmpty(values?.department_id)
              ? _map(values?.department_id, 'id')
              : UNDEFINED
            : UNDEFINED,
          location_id: !values?.all_locations
            ? !_isEmpty(values?.location_id)
              ? _map(values?.location_id, 'id')
              : UNDEFINED
            : UNDEFINED,
          country: !values?.all_work_countries
            ? !_isEmpty(values?.country)
              ? _map(values?.country, 'name')
              : UNDEFINED
            : UNDEFINED,
          state: !values?.all_work_states
            ? !_isEmpty(values?.state)
              ? _map(values?.state, 'state')
              : UNDEFINED
            : UNDEFINED,
          city: !values?.all_work_cities
            ? !_isEmpty(values?.city)
              ? _map(values?.city, 'city')
              : UNDEFINED
            : UNDEFINED,
          show_terminated_users: values?.terminated_users,
          start_date: getDateFormat(values?.start_date, 'DD-MM-YYYY'),
          end_date: getDateFormat(values?.end_date, 'DD-MM-YYYY'),
        };
        break;
      case 'fitnessvideo':
        payload = {
          ...payload,
          org_id: user.org_id,
          department_id: !values?.all_departments
            ? !_isEmpty(values?.department_id)
              ? _map(values?.department_id, 'id')
              : UNDEFINED
            : UNDEFINED,
          location_id: !values?.all_locations
            ? !_isEmpty(values?.location_id)
              ? _map(values?.location_id, 'id')
              : UNDEFINED
            : UNDEFINED,
          v_id: !values?.all_videos
            ? !_isEmpty(values?.v_id)
              ? _map(values?.v_id, 'id')
              : UNDEFINED
            : UNDEFINED,
          show_terminated_users: values?.terminated_users,
          start_date: getDateFormat(values?.start_date, 'DD-MM-YYYY'),
          end_date: getDateFormat(values?.end_date, 'DD-MM-YYYY'),
        };
        break;
      case 'survey':
        payload = {
          ...payload,
          org_id: user?.org_id,
          department_id: !values?.all_departments
            ? !_isEmpty(values?.department_id)
              ? _map(values?.department_id, 'id')
              : UNDEFINED
            : UNDEFINED,
          location_id: !values?.all_locations
            ? !_isEmpty(values?.location_id)
              ? _map(values?.location_id, 'id')
              : UNDEFINED
            : UNDEFINED,
          country: !values?.all_work_countries
            ? !_isEmpty(values?.country)
              ? _map(values?.country, 'name')
              : UNDEFINED
            : UNDEFINED,
          state: !values?.all_work_states
            ? !_isEmpty(values?.state)
              ? _map(values?.state, 'state')
              : UNDEFINED
            : UNDEFINED,
          city: !values?.all_work_cities
            ? !_isEmpty(values?.city)
              ? _map(values?.city, 'city')
              : UNDEFINED
            : UNDEFINED,
          rtype: values?.rtype?.id,
          show_terminated_users: values?.terminated_users,
          start_date: getDateFormat(values?.start_date, 'DD-MM-YYYY'),
          end_date: getDateFormat(values?.end_date, 'DD-MM-YYYY'),
        };
        break;
      case 'activity':
        payload = {
          ...payload,
          org_id: user?.org_id,
          users: !_isEmpty(values?.users)
            ? _map(values?.users, 'id')
            : UNDEFINED,
          show_terminated_users: values?.terminated_users,
          start_date: getDateFormat(values?.start_date, 'DD-MM-YYYY'),
          end_date: getDateFormat(values?.end_date, 'DD-MM-YYYY'),
        };
        break;
      case 'reimbursement':
        payload = {
          ...payload,
          org_id: user.org_id,
          department_id: !values?.all_departments
            ? !_isEmpty(values?.department_id)
              ? _map(values?.department_id, 'id')
              : UNDEFINED
            : UNDEFINED,
          location_id: !values?.all_locations
            ? !_isEmpty(values?.location_id)
              ? _map(values?.location_id, 'id')
              : UNDEFINED
            : UNDEFINED,
          form_id: values?.form_id?.id,
          activity_id: values?.activity_id?.id,
          start_date: getDateFormat(values?.start_date, 'DD-MM-YYYY'),
          end_date: getDateFormat(values?.end_date, 'DD-MM-YYYY'),
        };
        break;
      case 'event':
        payload = {
          ...payload,
          org_id: user.org_id,
          department_id: !values?.all_departments
            ? !_isEmpty(values?.department_id)
              ? `${_join(_map(values?.department_id, 'id'), ',')}`
              : UNDEFINED
            : UNDEFINED,
          location_id: !values?.all_locations
            ? !_isEmpty(values?.location_id)
              ? `${_join(_map(values?.location_id, 'id'), ',')}`
              : UNDEFINED
            : UNDEFINED,
          event_id: !values?.all_events
            ? !_isEmpty(values?.event_id)
              ? `${_join(_map(values?.event_id, 'id'), ',')}`
              : UNDEFINED
            : UNDEFINED,
          event_type: values?.event_type,
          download: type === 2 ? 1 : 0,
          file_type: 'csv',
        };
        break;
      case 'challenge':
        payload = {
          ...payload,
          org_id: user.org_id,
          schedule_id: values?.schedule_id?.id,
          department_id: !values?.all_departments
            ? !_isEmpty(values?.department_id)
              ? `${_join(_map(values?.department_id, 'id'), ',')}`
              : UNDEFINED
            : UNDEFINED,
          location_id: !values?.all_locations
            ? !_isEmpty(values?.location_id)
              ? `${_join(_map(values?.location_id, 'id'), ',')}`
              : UNDEFINED
            : UNDEFINED,
          group_id: !values?.all_group_id
            ? !_isEmpty(values?.group_id)
              ? `${_join(_map(values?.group_id, 'id'), ',')}`
              : UNDEFINED
            : UNDEFINED,
          team_id: !values?.all_team_id
            ? !_isEmpty(values?.team_id)
              ? `${_join(_map(values?.team_id, 'id'), ',')}`
              : UNDEFINED
            : UNDEFINED,
          show_terminated_users: values?.terminated_users,
          file_type: 'csv',
          download: type === 2 ? 1 : 0,
          filter_by: values?.filter_by?.id,
        };
        break;
      case 'myplan':
        payload = {
          org_id: user?.org_id,
          camp_id: !values?.display_all
            ? !_isEmpty(values?.plan_id)
              ? `${_join(_map(values?.plan_id, 'id'), ',')}`
              : UNDEFINED
            : 0,
          user_role: userRole,
          membership_code: user?.membership_code || UNDEFINED,
          start_date_range:
            getDateFormat(values?.activity_start_date, 'YYYY-MM-DD') ||
            UNDEFINED,
          end_date_range:
            getDateFormat(values?.activity_end_date, 'YYYY-MM-DD') || UNDEFINED,
          department: !values?.all_departments
            ? !_isEmpty(values?.department_id)
              ? `${_join(_map(values?.department_id, 'id'), ',')}`
              : UNDEFINED
            : UNDEFINED,
          location: !values?.all_locations
            ? !_isEmpty(values?.location_id)
              ? `${_join(_map(values?.location_id, 'id'), ',')}`
              : UNDEFINED
            : UNDEFINED,
          country: !values?.all_work_countries
            ? !_isEmpty(values?.country)
              ? `${_join(_map(values?.country, 'name'), ',')}`
              : UNDEFINED
            : UNDEFINED,
          state: !values?.all_work_states
            ? !_isEmpty(values?.state)
              ? `${_join(_map(values?.state, 'state'), ',')}`
              : UNDEFINED
            : UNDEFINED,
          city: !values?.all_work_cities
            ? !_isEmpty(values?.city)
              ? `${_join(_map(values?.city, 'city'), ',')}`
              : UNDEFINED
            : UNDEFINED,

          email: values?.notify_email || UNDEFINED,
          engagement_report: values?.engagement_report || 0,
        };
        break;
      case 'quiz':
        payload = {
          ...payload,
          org_id: user.org_id,
          department_id: !values?.all_departments
            ? !_isEmpty(values?.department_id)
              ? `${_join(_map(values?.department_id, 'id'), ',')}`
              : UNDEFINED
            : UNDEFINED,
          location_id: !values?.all_locations
            ? !_isEmpty(values?.location_id)
              ? `${_join(_map(values?.location_id, 'id'), ',')}`
              : UNDEFINED
            : UNDEFINED,
          quiz_id: values?.quiz_id?.id,
          start_date: getDateFormat(values?.start_date, 'DD-MM-YYYY'),
          end_date: getDateFormat(values?.end_date, 'DD-MM-YYYY'),
        };
        break;
      case 'incentive':
        payload = {
          ...payload,
          type: type === 2 ? 'create' : 'filter',
          company_id: user?.org_id,
          campaign_id: !values?.all_campaigns
            ? !_isEmpty(values?.camp_id)
              ? _map(values?.camp_id, 'id')
              : UNDEFINED
            : UNDEFINED,
          on_insurance_plan: values?.on_insurance_plan,
          departments: !values?.all_departments
            ? !_isEmpty(values?.department_id)
              ? _map(values?.department_id, 'id')
              : UNDEFINED
            : UNDEFINED,
          locations: !values?.all_locations
            ? !_isEmpty(values?.location_id)
              ? _map(values?.location_id, 'id')
              : UNDEFINED
            : UNDEFINED,
          countrys: !values?.all_work_countries
            ? !_isEmpty(values?.country)
              ? _map(values?.country, 'name')
              : UNDEFINED
            : UNDEFINED,
          states: !values?.all_work_states
            ? !_isEmpty(values?.state)
              ? _map(values?.state, 'state')
              : UNDEFINED
            : UNDEFINED,
          citys: !values?.all_work_cities
            ? !_isEmpty(values?.city)
              ? _map(values?.city, 'city')
              : UNDEFINED
            : UNDEFINED,
          report_type: values?.report_type?.id || UNDEFINED,
          census_custom_field: !_isEmpty(cCustomFeild)
            ? JSON.stringify(cCustomFeild)
            : UNDEFINED,
          notification_email: values?.notify_email || UNDEFINED,
          start_date: getDateFormat(values?.start_date, 'DD-MM-YYYY'),
          end_date: getDateFormat(values?.end_date, 'DD-MM-YYYY'),
          terminated_users: values?.terminated_users,
        };
        break;
      case 'health':
        payload = {
          ...payload,
          flag: values?.EHAStatus === 1 ? 3 : 2,
          type: 'health_report',
          auto_request: 0,
          org_id: [user?.org_id],
          department_id: !values?.all_departments
            ? !_isEmpty(values?.department_id)
              ? _map(values?.department_id, 'id')
              : UNDEFINED
            : UNDEFINED,
          location_id: !values?.all_locations
            ? !_isEmpty(values?.location_id)
              ? _map(values?.location_id, 'id')
              : UNDEFINED
            : UNDEFINED,
          country: !values?.all_work_countries
            ? !_isEmpty(values?.country)
              ? _map(values?.country, 'name')
              : UNDEFINED
            : UNDEFINED,
          state: !values?.all_work_states
            ? !_isEmpty(values?.state)
              ? _map(values?.state, 'state')
              : UNDEFINED
            : UNDEFINED,
          city: !values?.all_work_cities
            ? !_isEmpty(values?.city)
              ? _map(values?.city, 'city')
              : UNDEFINED
            : UNDEFINED,
          start_date: getDateFormat(values?.start_date, 'DD-MM-YYYY'),
          end_date: getDateFormat(values?.end_date, 'DD-MM-YYYY'),
          source_option: _map(_filter(values?.source, { isCheck: 1 }), 'key'),
          show_terminated_users: values?.terminated_users,
        };
        break;
      case 'campaignannual':
        payload = {
          org_id: user.org_id,
        };
        break;
      default:
        break;
    }

    const res = await reportDownloadQuery(
      addUpdateQuery,
      payload,
      moduleName,
      values?.requestId ? true : false
    );

    if (res?.success === 1) {
      if (type === 1) {
        dispatch(
          setReportTableData({
            detailsReport: res?.data || NULL,
            challengeDetails: res?.data?.details || NULL,
            headerList:
              _size(res?.data?.header) === 0 ? headerList : res?.data?.header,
            list: res?.data?.list,
            paginate: {
              page: res?.data?.page,
              pages: res?.data?.pages,
              limit: res?.data?.limit,
              total: res?.data?.total,
            },
          })
        );
        const shouldShowTable =
          (moduleName === 'health' && !!res?.data) ||
          !_isEmpty(res?.data?.list) ||
          !!values?.searchValue;
        setShowTable(shouldShowTable);
      } else {
        if (
          type === 2 &&
          (moduleName === 'myplan' ||
            moduleName === 'campaignannual' ||
            moduleName === 'incentive')
        ) {
          dispatch(setReportDownloadPaginateRefetch(true));
          successToast(res.message);
          router.push(
            `${ORG_ROUTE.REPORT_DOWNLOAD}?report=${values?.module_id?.id}&page=1&limit=10`
          );
        } else if (res?.data?.file_data && res?.data?.file_name) {
          if (res?.data?.extension === 'csv') {
            const decrypted = decrypt(res?.data?.file_data);
            downloadCSVFile(
              decrypted,
              res?.data?.file_name,
              res?.data?.extension
            );
          } else {
            downloadXLSXFile(
              res?.data?.file_data,
              res?.data?.file_name,
              res?.data?.extension
            );
          }
        } else {
          errorToast("File Not Found. Can't Download PDF.");
        }
      }
    } else {
      if (type === 1) {
        dispatch(
          setReportTableData({
            detailsReport: NULL,
            challengeDetails: NULL,
            headerList: NULL,
            list: [],
            paginate: {
              page: 1,
              pages: 0,
              limit: LIMIT,
              total: 0,
            },
          })
        );
      }
      serverErrorToast(res);
    }
    showLoading(type, false);
    setLoading(false);
  };

  const formik = useFormik({
    initialValues: {
      module_id: NULL,
      department_id: EMPTY_ARRAY,
      location_id: EMPTY_ARRAY,
      country: EMPTY_ARRAY,
      state: EMPTY_ARRAY,
      city: EMPTY_ARRAY,
      report_type: NULL,
      start_date: NULL,
      end_date: NULL,
      rtype: NULL,
      quiz_id: NULL,
      challengestatus: { title: 'All Challenge', id: 2 },
      group_id: EMPTY_ARRAY,
      team_id: EMPTY_ARRAY,
      terminated_users: reportModuleCheckList.terminatedUserRadio[1]?.value,
      EHAStatus: NULL,
      camp_id: EMPTY_ARRAY,
      campaign_id: NULL,

      // plans
      display_all: 0,
      plan_id: EMPTY_ARRAY,

      // login report
      is_detail: 0,
      access: reportModuleCheckList.selectAccess[0]?.value,
      logintype: reportModuleCheckList.loginType[0]?.value,
      access_type: reportModuleCheckList.accessType[0]?.value,

      // app download report
      platform: reportModuleCheckList.platformType[0]?.value,

      // covid report
      vaccinated: reportModuleCheckList.vaccinatedOptions[0],
      eligibletowork: reportModuleCheckList.eligibleOptions[0],
      custom_field: EMPTY_STRING,

      // quicklinks, fitnessvideo
      qld_id: EMPTY_ARRAY,
      v_id: EMPTY_ARRAY,

      //activity
      users: EMPTY_ARRAY,
      activity_start_date: '',
      activity_end_date: '',

      //reimbursement
      activity_id: NULL,
      form_id: NULL,

      all_locations: 0,
      all_departments: 0,
      all_documentlink: 0,
      all_group_id: 0,
      all_team_id: 0,
      all_events: 0,
      all_videos: 0,
      all_campaigns: 0,
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      const moduleName = values?.module_id?.['name'];
      setLoading(true);
      handleReportDownload(
        values,
        moduleName !== 'myplan' &&
          moduleName !== 'campaignannual' &&
          moduleName !== 'biometrics' &&
          moduleName !== 'login' &&
          moduleName !== 'billboard' &&
          moduleName !== 'appdownload' &&
          moduleName !== 'loginagreement' &&
          moduleName !== 'activity' &&
          moduleName !== 'engagementcomparison'
          ? 1
          : 2
      );
      setFiltered(
        moduleName !== 'myplan' &&
          moduleName !== 'campaignannual' &&
          moduleName !== 'biometrics' &&
          moduleName !== 'login' &&
          moduleName !== 'billboard' &&
          moduleName !== 'appdownload' &&
          moduleName !== 'loginagreement' &&
          moduleName !== 'activity' &&
          moduleName !== 'engagementcomparison'
      );
    },
  });

  const handleReset = () => {
    setShowTable(false);
    formik.resetForm();
    setReportModule(NULL);
    setFiltered(false);
    setLoading(false);
    dispatch(
      setReportTableData({
        detailsReport: NULL,
        challengeDetails: NULL,
        headerList: NULL,
        list: [],
        paginate: {
          page: 1,
          pages: 0,
          limit: LIMIT,
          total: 0,
        },
      })
    );
  };

  const goBack = () => {
    handleReset();
    if (isBrokerAdmin) {
      router.push(
        `${BROKER_ADMIN_ROUTE.REPORT_DOWNLOAD}/${
          tableFilter.reports || EMPTY_STRING
        }`
      );
    } else {
      router.push(
        `${ORG_ROUTE.REPORT_DOWNLOAD}/${tableFilter.reports || EMPTY_STRING}`
      );
    }
  };

  const setTouchedInMultiValuesFields = async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
    formik.setFieldTouched('plan_id', true);
  };

  return (
    <Fragment>
      <PageContainer
        moduleTitle='Report'
        pageTitle={`Report Download Request ${
          reportModule?.label ? `- ${reportModule?.label}` : ''
        }`}
        startIcon={
          <Fragment>
            <IconButtonStyled onClick={goBack}>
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
          {reportModule?.name === 'biometrics' ? (
            <Typography variant='caption' fontWeight={400}>
              {t(
                'Please click on the download button for the Healthy Biometrics Program report.'
              )}
            </Typography>
          ) : (
            <Fragment>
              <SelectBox
                list={
                  isBrokerAdmin
                    ? [
                        { id: 3, name: 'challenge', label: 'Challenge' },
                        {
                          id: 14,
                          name: 'engagementcomparison',
                          label: 'Engagement Comparison',
                        },
                        { id: 8, name: 'event', label: 'Event' },
                        { id: 9, name: 'health', label: 'Health' },
                      ]
                    : userRole === ROLE.CHAMPION
                    ? [
                        {
                          id: 20,
                          name: 'campaignannual',
                          label: 'Annual Cohort',
                        },
                        { id: 3, name: 'challenge', label: 'Challenge' },
                        { id: 4, name: 'covid19', label: 'Covid19' },
                        { id: 8, name: 'event', label: 'Event' },
                        { id: 1, name: 'incentive', label: 'Incentive' },
                        { id: 17, name: 'login', label: 'Login' },
                        {
                          id: 19,
                          name: 'loginagreement',
                          label: 'Login Agreement',
                        },
                        {
                          id: 15,
                          name: 'reimbursement',
                          label: 'Reimbursements',
                        },
                        {
                          id: 10,
                          name: 'activity',
                          label: 'Tracker Activity',
                        },
                      ]
                    : [
                        // ...reportModuleCheckList.reportModuleOptions,
                        ..._slice(reportOptions, 1),
                        { id: 18, name: 'appdownload', label: 'App Download' },
                        { id: 17, name: 'login', label: 'Login' },
                        {
                          id: 19,
                          name: 'loginagreement',
                          label: 'Login Agreement',
                        },
                      ]
                }
                formik={formik}
                name={`module_id`}
                value={formik?.values?.module_id}
                onChange={(module: any) => {
                  setReportModule(module);
                  setShowTable(false);
                  setFiltered(false);
                  // reset formik values on module change
                  formik.setValues({
                    ...formik.initialValues,
                    module_id: module,
                  });
                  if (module?.id === 9 && !formik?.values?.EHAStatus) {
                    setEHAStatus();
                  }
                }}
                label='Reports'
                optionKey='label'
                mb={'0'}
                maxWidth={{ lg: 'calc(50% - 12px)' }}
                placeHolder='Select Report'
                required
              />
              <ReportFields formik={formik} reportModule={reportModule?.name} />
            </Fragment>
          )}
          <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
            <Button
              type={BUTTON_TYPE.SUBMIT}
              loading={loading}
              formik={formik}
              effect='progress'
              onClick={setTouchedInMultiValuesFields}
              text={
                reportModule?.name === 'myplan' ||
                reportModule?.name === 'campaignannual' ||
                reportModule?.name === 'biometrics' ||
                reportModule?.name === 'login' ||
                reportModule?.name === 'billboard' ||
                reportModule?.name === 'appdownload' ||
                reportModule?.name === 'loginagreement' ||
                reportModule?.name === 'activity' ||
                reportModule?.name === 'billboard' ||
                reportModule?.name === 'engagementcomparison'
                  ? 'Download'
                  : 'Filter'
              }
            />
            <Button
              className='outline-primary'
              text='Clear'
              onClick={() => {
                handleReset();
              }}
            />
          </Stack>
        </Stack>
      </PageContainer>
      {showTable ? (
        <Fragment>
          {detailsReport && reportModule?.name === 'health' ? (
            <HealthTable
              loading={tableLoading}
              downloadLoading={downloadLoading}
              detailsReport={detailsReport}
              filtersData={filtersData}
              handleReportDownload={handleReportDownload}
            />
          ) : (
            <PageContainer moduleTitle='' pageTitle={``}>
              <FilteredDataTable
                downloadLoading={downloadLoading}
                tableLoading={tableLoading}
                formik={formik}
                filtersData={filtersData}
                handleReportDownload={handleReportDownload}
                reportModule={reportModule?.name}
              />
            </PageContainer>
          )}
        </Fragment>
      ) : (
        !loading &&
        filtered && (
          <PageContainer moduleTitle='' pageTitle={``}>
            <Typography
              variant='body1'
              textAlign='center'
              mt={4}
              color='text.secondary'
            >
              {t('No Record Found')}
            </Typography>
          </PageContainer>
        )
      )}
    </Fragment>
  );
};

export default WithRole(DownloadRequest, modulesAccess.reports);
