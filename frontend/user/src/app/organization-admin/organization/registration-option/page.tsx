'use client';

import Button from '@/components/Button';
import Tabs from '@/components/Tabs';
import { BUTTON_TYPE, EMPTY_STRING, NULL } from '@common/constants/defaults';
import Stack from '@mui/material/Stack';
import { useEffect, useState } from 'react';
import RegistrationOption from './components/RegistrationOption';
import Spouse from './components/Spouse';
import PointsLeaderboard from './components/PointsLeaderboard';
import InformationPopup from './components/InformationPopup';
import { useFormik } from 'formik';
import { organizationCheckList } from '@common/mocks/organizations';
import useAuth from '@/contexts/useAuth';
import { useDispatch, useSelector } from '@/redux/store';
import {
  getOrganizationInformation,
  getOrganizationMeta,
  getOrganizationSettings,
  updateOrganization,
  updateOrganizationMeta,
  updateOrganizationSettings,
} from '@/redux/actions/oragnizationActions/organization';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';
import _forEach from 'lodash/forEach';
import {
  getCheckListValues,
  getCheckListValuesForArray,
  setCheckListValuesForArray,
} from '@common/helpers/defaults';
import { setDatePicker, getDateFormat } from '@common/helpers/date';
import _map from 'lodash/map';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import SSOPopup from './components/SSOPopup';
import PageContainer from '@/components/Container/pageContainer';
import useLangTranslation from '@/contexts/useLangTranslation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useRouter, useSearchParams } from 'next/navigation';
import moment from 'moment';
import _every from 'lodash/every';
import * as Yup from 'yup';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const RegistrationOptionPage = () => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'RegistrationOption'],
    },
  });
  const [activeTab, setActiveTab] = useState(0);
  const { user } = useAuth();
  const router = useRouter();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const params = useSearchParams();
  const tab = params.get('tab');

  const ORGANIZATION_REGISTRATION_TYPE = [
    'Registration Option',
    'Spouse',
    'SSO',
    'Points Leaderboard',
    'Information Popup',
  ];

  useEffect(() => {
    if (tab) {
      setActiveTab(parseInt(tab));
    }
  }, [tab]);

  const {
    orgDataLoading,
    orgData,
    orgDataError,
    orgMetaLoading,
    orgMeta,
    orgMetaError,
    orgSettingsLoading,
    orgSettings,
    orgSettingsError,
  } = useSelector((state) => state.organization);

  const setDefaultCheckList = (list: any, data: any) => {
    return _forEach(list, (item: any) => {
      if (data.hasOwnProperty(item.key)) {
        item.isCheck = data[item.key];
      }
    });
  };

  const handleTabChange = (newValue: number) => {
    setActiveTab(newValue);
    if (newValue) {
      router.push(`${ORG_ROUTE.REGISTRATION_OPTION}?tab=${newValue}`);
    } else {
      router.push(`${ORG_ROUTE.REGISTRATION_OPTION}`);
    }
  };

  const validationSchema = Yup.object().shape({
    start_date: Yup.date()
      .nullable()
      .test(
        'is-before-EndDate',
        'Beginning date must be before end date',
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
        'is-after-startDate',
        'End date must be after beginning date',
        (value, context) => {
          const { start_date } = context.parent;
          if (start_date && value) {
            return moment(value).isSameOrAfter(moment(start_date));
          }
          return true;
        }
      ),
    sso_dlink: Yup.string()
      .url('Invalid URL')
      .when('ssoOptions', (condition, schema) =>
        !_every(condition[0], (item: any) => item?.isCheck === 1)
          ? schema.required('Dynamic Link is required')
          : schema
      ),
  });

  const formik = useFormik({
    initialValues: {
      block_email: 0,
      allow_username: organizationCheckList?.registrationOptionRadio[0],
      lock_username: organizationCheckList?.registrationOptionBelowRadio[0],
      first_login_by: organizationCheckList?.registrationOptionFirstLoginBy[0],
      pre_first_login_by: EMPTY_STRING,
      allow_password: organizationCheckList?.registrationOption1,
      spouse_widget: organizationCheckList?.spouseWidgetOptions,
      spouse_option: organizationCheckList?.spouseRadio[0],
      spouseCheckOptions: organizationCheckList?.spouseCheckOptions,
      spouseEmailOptions: organizationCheckList?.spouseEmailOptions,
      agreement_text: EMPTY_STRING,
      ssoOptions: organizationCheckList?.ssoOptions,
      sso_dtext: EMPTY_STRING,
      sso_dlink: EMPTY_STRING,
      pointLeaderboardOptions: organizationCheckList?.pointLeaderboardOptions,
      campaign_id: NULL,
      pointsleaderboardmin: '0',
      dashboard_point_leaboard:
        organizationCheckList?.dashboardPointLeaboardRadio[0],
      enable_popup: organizationCheckList?.enablePopupRadio[0],
      enable_logo: organizationCheckList?.enablePopupRadio[0],
      start_date: NULL,
      end_date: NULL,
      frequency_type: organizationCheckList?.frequencyTypeRadio[0],
      selectedweeks: organizationCheckList?.weeklyOptions,
      selectedmonths: organizationCheckList?.monthlyOptions,
      title: EMPTY_STRING,
      setting_dic: EMPTY_STRING,
      logo_image: NULL,
      reset_password_mandatory: 0,
    },
    validationSchema,
    onSubmit: (values) => {
      handleRegistrationOptionSubmit(values);
    },
  });

  const tabPanel = () => {
    switch (activeTab) {
      case 1:
        return <Spouse formik={formik} />;
      case 2:
        return <SSOPopup formik={formik} />;
      case 3:
        return <PointsLeaderboard formik={formik} />;
      case 4:
        return <InformationPopup formik={formik} />;
      default:
        return <RegistrationOption formik={formik} />;
    }
  };

  useEffect(() => {
    if (_isEmpty(orgSettings))
      dispatch(getOrganizationSettings(getOneQuery, { org_id: user?.org_id }));
    if (_isEmpty(orgMeta))
      dispatch(getOrganizationMeta(getOneQuery, { org_id: user?.org_id }));
    if (_isEmpty(orgData))
      dispatch(
        getOrganizationInformation(getOneQuery, { code: user?.membership_code })
      );
  }, []);

  useEffect(() => {
    if (orgMeta && !orgMetaError) {
      formik.setFieldValue(
        'agreement_text',
        orgMeta.agreement_text || EMPTY_STRING
      );
      formik.setFieldValue('sso_dtext', orgMeta.sso_dtext || EMPTY_STRING);
      formik.setFieldValue('sso_dlink', orgMeta.sso_dlink || EMPTY_STRING);
      formik.setFieldValue('title', orgMeta.title || EMPTY_STRING);
      formik.setFieldValue('setting_dic', orgMeta.setting_dic || EMPTY_STRING);
      formik.setFieldValue(
        'selectedweeks',
        setCheckListValuesForArray(
          formik?.values?.selectedweeks,
          orgMeta.selectedweeks
        )
      );
      formik.setFieldValue(
        'selectedmonths',
        setCheckListValuesForArray(
          formik?.values?.selectedmonths,
          orgMeta.selectedmonths
        )
      );
    }
    if (orgSettings && !orgSettingsError) {
      formik.setFieldValue(
        'allow_username',
        _find(
          organizationCheckList?.registrationOptionRadio,
          (list) => list?.value === orgSettings.allow_username
        )
      );
      formik.setFieldValue(
        'lock_username',
        _find(
          organizationCheckList?.registrationOptionBelowRadio,
          (list) => list?.value === orgSettings.lock_username
        )
      );
      formik.setFieldValue(
        'first_login_by',
        _find(
          organizationCheckList?.registrationOptionFirstLoginBy,
          (list) => list?.value === orgSettings.first_login_by
        )
      );
      formik.setFieldValue(
        'pre_first_login_by',
        orgSettings.pre_first_login_by
      );
      formik.setFieldValue(
        'allow_password',
        setDefaultCheckList(formik?.values?.allow_password, orgSettings)
      );
      formik.setFieldValue(
        'allow_password',
        setDefaultCheckList(formik?.values?.allow_password, orgSettings)
      );
      formik.setFieldValue(
        'reset_password_mandatory',
        orgSettings.reset_password_mandatory
      );
      formik.setFieldValue(
        'spouse_option',
        _find(
          organizationCheckList?.spouseRadio,
          (list) => list?.value === orgSettings.spouse_option
        )
      );
      formik.setFieldValue(
        'spouseCheckOptions',
        setDefaultCheckList(formik?.values?.spouseCheckOptions, orgSettings)
      );
      formik.setFieldValue(
        'spouseEmailOptions',
        setDefaultCheckList(formik?.values?.spouseEmailOptions, orgSettings)
      );
      formik.setFieldValue(
        'ssoOptions',
        setDefaultCheckList(formik?.values?.ssoOptions, orgSettings)
      );
      formik.setFieldValue(
        'pointLeaderboardOptions',
        setDefaultCheckList(
          formik?.values?.pointLeaderboardOptions,
          orgSettings
        )
      );
      formik.setFieldValue('campaign_id', orgSettings.campaign || NULL);
      formik.setFieldValue(
        'pointsleaderboardmin',
        orgSettings.pointsleaderboardmin
      );
      formik.setFieldValue(
        'dashboard_point_leaboard',
        _find(
          organizationCheckList?.dashboardPointLeaboardRadio,
          (list) => list?.value === orgSettings.dashboard_point_leaboard
        )
      );
      formik.setFieldValue(
        'enable_popup',
        _find(
          organizationCheckList?.enablePopupRadio,
          (list) => list?.value === orgSettings.enable_popup
        )
      );
      formik.setFieldValue(
        'enable_logo',
        _find(
          organizationCheckList?.enablePopupRadio,
          (list) => list?.value === orgSettings.enable_logo
        )
      );
      formik.setFieldValue('start_date', setDatePicker(orgSettings.start_date));
      formik.setFieldValue('end_date', setDatePicker(orgSettings.end_date));
      formik.setFieldValue(
        'frequency_type',
        _find(
          organizationCheckList?.frequencyTypeRadio,
          (list) => list?.value === orgSettings.frequency_type
        )
      );

      formik.setFieldValue('logo_image', {
        file: NULL,
        fileView: orgSettings.logo_image,
      });
    }
    if (orgData && !orgDataError) {
      formik.setFieldValue('block_email', orgData.block_email);
    }
  }, [user, orgMeta, orgSettings, orgData]);

  const handleRegistrationOptionSubmit = async (values: any) => {
    setLoading(true);
    // for checkboxes value
    let collectAllCheckList = {
      ...getCheckListValues(values.allow_password),
      ...getCheckListValues(values.spouse_widget),
      ...getCheckListValues(values.spouseCheckOptions),
      ...getCheckListValues(values.spouseEmailOptions),
      ...getCheckListValues(values.ssoOptions),
      ...getCheckListValues(values.pointLeaderboardOptions),
      ...getCheckListValues(values.reset_password_mandatory),
    };

    const formData = new FormData();
    formData.append('org_id', user.org_id);
    _map(collectAllCheckList, (value, key) => {
      formData.append(key, value);
    });

    values?.allow_username &&
      formData.append('allow_username', values.allow_username?.value);
    formData.append('lock_username', values.lock_username.value);
    formData.append('first_login_by', values.first_login_by.value);
    formData.append('pre_first_login_by', values.pre_first_login_by);
    formData.append('spouse_option', values.spouse_option.value);
    if (values.campaign_id)
      formData.append('campaign_id', values.campaign_id?.id);
    formData.append('pointsleaderboardmin', values.pointsleaderboardmin);
    formData.append(
      'dashboard_point_leaboard',
      values.dashboard_point_leaboard.value
    );
    formData.append('enable_popup', values.enable_popup.value);
    formData.append('enable_logo', values.enable_logo.value);
    values.start_date &&
      formData.append('start_date', getDateFormat(values.start_date));
    values.end_date &&
      formData.append('end_date', getDateFormat(values.end_date));
    formData.append('frequency_type', values.frequency_type.value);
    formData.append(
      'reset_password_mandatory',
      values.reset_password_mandatory
    );

    if (values.logo_image?.file) {
      formData.append('logo_image', values.logo_image?.file);
    }

    const metaPayload = {
      org_id: user.org_id,
      agreement_text: values.agreement_text,
      title: values.title,
      setting_dic: values.setting_dic,
      selectedweeks: getCheckListValuesForArray(values.selectedweeks),
      selectedmonths: getCheckListValuesForArray(values.selectedmonths),
      sso_dtext: values.sso_dtext,
      sso_dlink: values.sso_dlink,
    };

    const orgDataPayload = {
      id: user.org_id,
      block_email: values.block_email,
    };
    // updateSettings
    const settingsRes = await updateOrganizationSettings(
      addUpdateQuery,
      formData
    );
    // updateMeta
    const metaRes = await updateOrganizationMeta(addUpdateQuery, metaPayload);
    const orgDataRes = await updateOrganization(addUpdateQuery, orgDataPayload);

    if (settingsRes?.success && metaRes?.success && orgDataRes?.success) {
      dispatch(getOrganizationSettings(getOneQuery, { org_id: user?.org_id }));
      dispatch(getOrganizationMeta(getOneQuery, { org_id: user?.org_id }));
      dispatch(
        getOrganizationInformation(getOneQuery, { code: user?.membership_code })
      );
      setLoading(false);
      successToast(
        settingsRes?.message || metaRes?.message || orgDataRes?.message
      );
    } else {
      if (metaRes.error) {
        serverErrorToast(metaRes);
      } else if (orgDataRes.error) {
        serverErrorToast(orgDataRes);
      } else {
        serverErrorToast(settingsRes);
      }
    }
    setLoading(false);
  };

  return (
    <PageContainer
      moduleTitle='Organization'
      pageTitle='Registration Options'
      loading={orgSettingsLoading || orgMetaLoading || orgDataLoading}
    >
      <Tabs
        list={ORGANIZATION_REGISTRATION_TYPE}
        activeTab={activeTab}
        handleTabChange={handleTabChange}
        Justifycontent='center'
        indicator
        fullBorderBottom={'1px solid #959CA9'}
        mb={'0'}
        mt={'0'}
      />

      <Stack direction={'column'} gap={'16px'}>
        {tabPanel()}
      </Stack>

      <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
        <Button
          type={BUTTON_TYPE.SUBMIT}
          onClick={formik.handleSubmit}
          loading={loading}
          text='Save Changes'
          formik={formik}
          effect='progress'
          width={119}
        />
        <Button
          className='outline-primary'
          text='Cancel'
          onClick={() => {
            router.push(ORG_ROUTE.DASHBOARD);
          }}
        />
      </Stack>
    </PageContainer>
  );
};

export default WithRole(RegistrationOptionPage, modulesAccess.organization);
