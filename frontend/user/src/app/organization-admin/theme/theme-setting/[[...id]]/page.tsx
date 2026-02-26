'use client';

import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Fragment, useEffect, useState } from 'react';
import Tabs from '@/components/Tabs';
import {
  BUTTON_TYPE,
  NULL,
  UNDEFINED,
  validColorCode,
} from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import ThemeSetting from './components/ThemeSetting';
import AdvanceThemeSetting from './components/AdvanceThemeSetting';
import { useDispatch, useSelector } from '@/redux/store';
import { useFormik } from 'formik';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import {
  getThemeSettings,
  updateThemeSettings,
} from '@/redux/actions/oragnizationActions/themeSettings';
import PreviewContainer from './components/PreviewContainer';
import Button from '@/components/Button';
import HraAndBioThemeSettings from './components/HraAndBioThemeSettings';
import { setThemeVariables } from '@/utils/theme';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import PageContainer from '@/components/Container/pageContainer';
import { useTranslation } from '@/contexts/LangContext';
import useLangTranslation from '@/contexts/useLangTranslation';
import Grid from '@mui/material/Grid';
import * as Yup from 'yup';
import { themeSettingsSuccess } from '@/redux/slices/organizationSlices/themeSettingsSlice';
import _isEmpty from 'lodash/isEmpty';
import { getUserMeta, setUserMeta } from '@/utils/localStorage';
import WithRole from '@/utils/withRole';
import CustomizedSwitch from '@/components/Switch/Switch';
import { useApiQueries } from '@/api';
import { useParams } from 'next/navigation';
import _size from 'lodash/size';
import ChampionAssignedTab from '@/components/ChampionRole/ChampionAssignedTab';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { modulesAccess } from '@/utils/allowRoles';

const THEME_COLOR = {
  theme_color: '#209985',
  button_color: '#209985',
  header_color: '#209985',
  icons_color: '#209985',
  link_color: '#209985',
  progress_color: '#209985',
  progress_hra_low_color: '#6CA540',
  progress_hra_mod_color: '#ffb848',
  progress_hra_high_color: '#ff8b38',
  progress_hra_very_high_color: '#b76931',
  progress_very_high_color: '#734702',
  table_color: '#209985',
};

const ThemeSettings = ({ editId }: any) => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'ThemeSettings'],
    },
  });
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState(0);
  const [initialValues, setInitialValues] = useState({
    theme_color: THEME_COLOR.theme_color,
    progress_color: THEME_COLOR.progress_color,
    link_color: THEME_COLOR.link_color,
    button_color: THEME_COLOR.button_color,
    header_color: THEME_COLOR.header_color,
    icons_color: THEME_COLOR.icons_color,
    table_color: THEME_COLOR.table_color,
    progress_hra_low_color: THEME_COLOR.progress_hra_low_color,
    progress_hra_mod_color: THEME_COLOR.progress_hra_mod_color,
    progress_hra_high_color: THEME_COLOR.progress_hra_high_color,
    progress_hra_very_high_color: THEME_COLOR.progress_hra_very_high_color,
    progress_very_high_color: THEME_COLOR.progress_very_high_color,
  });
  const { theme } = useSelector((state) => state.commonSlice);
  const {
    themeSettingsLoading,
    themeSettings: orgThemeSettings,
    themeSettingsAssignedByChampion,
    themeSettingsError,
  } = useSelector((state) => state.themeSettings);

  const [resetLoading, setResetLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const SuccessToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const { user, userRole } = useAuth();
  const dispatch = useDispatch();
  const [resetConfirmModal, setResetConfirmModal] = useState(false);
  const [enableDarkModal, setEnableDarkModal] = useState(false);
  const [darkMode, setDarkMode] = useState(0);
  const [darkModeLoading, setDarkModeLoading] = useState(false);
  const themeSettings =
    userRole === ROLE.CHAMPION
      ? themeSettingsAssignedByChampion
      : orgThemeSettings;

  const themeSettingTab = [
    { label: 'Theme Setting' },
    { label: 'Advance Theme Setting' },
    { label: 'HRA/EHA & Biometric Theme Setting' },
  ];

  const setThemeDataToStorage = (data: any) => {
    if (userRole === ROLE.CHAMPION) return;
    const userMeta = getUserMeta();
    setUserMeta({
      ...userMeta,
      company: {
        ...userMeta.company,
        theme_setting: {
          ...userMeta?.company?.theme_setting,
          ...data,
        },
      },
    });
    dispatch(
      themeSettingsSuccess({
        ...userMeta?.company?.theme_setting,
        ...data,
      })
    );
  };

  const handleThemeSubmit = async (values: any) => {
    setLoading(true);
    let payload = {};
    if (activeTab === 0) {
      payload = {
        ...values,
        org_id: user.org_id,
        theme_color: values.theme_color,
        header_color: values.theme_color,
        link_color: values.theme_color,
        icons_color: values.theme_color,
        button_color: values.theme_color,
        progress_color: values.theme_color,
        table_color: values.theme_color,
        reference_id: editId || UNDEFINED,
      };
    }
    if (activeTab === 1) {
      payload = {
        ...values,
        org_id: user.org_id,
        theme_color: values.theme_color,
        header_color: values.header_color,
        link_color: values.link_color,
        icons_color: values.icons_color,
        button_color: values.button_color,
        progress_color: values.progress_color,
        table_color: values.table_color,
        reference_id: editId || UNDEFINED,
      };
    }
    if (activeTab === 2) {
      payload = {
        ...values,
        org_id: user.org_id,
        progress_hra_low_color: values.progress_hra_low_color,
        progress_hra_mod_color: values.progress_hra_mod_color,
        progress_hra_high_color: values.progress_hra_high_color,
        progress_hra_very_high_color: values.progress_hra_very_high_color,
        progress_very_high_color: values.progress_very_high_color,
        reference_id: editId || UNDEFINED,
      };
    }
    const res = await updateThemeSettings(addUpdateQuery, payload);
    if (res?.success === 1) {
      SuccessToast(res.message);
      setThemeDataToStorage(payload);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const validationMessage =
    'Please enter a valid hex color code, like #RRGGBB or #RGB.';

  const themeValidationSchema = Yup.object().shape({
    theme_color: Yup.string()
      .matches(validColorCode, validationMessage)
      .required('Theme color is required.'),
  });

  const AdvanceThemeValidationSchema = Yup.object().shape({
    theme_color: Yup.string()
      .matches(validColorCode, validationMessage)
      .required('Primary color is required.'),
    progress_color: Yup.string()
      .matches(validColorCode, validationMessage)
      .required('Progress bar color is required.'),
    link_color: Yup.string()
      .matches(validColorCode, validationMessage)
      .required('Link color is required.'),
    button_color: Yup.string()
      .matches(validColorCode, validationMessage)
      .required('Button color is required.'),
    header_color: Yup.string()
      .matches(validColorCode, validationMessage)
      .required('Heading color is required.'),
    icons_color: Yup.string()
      .matches(validColorCode, validationMessage)
      .required('Icon color is required.'),
    table_color: Yup.string()
      .matches(validColorCode, validationMessage)
      .required('Table color is required.'),
  });

  const HraAndBioValidationSchema = Yup.object().shape({
    progress_hra_low_color: Yup.string()
      .matches(validColorCode, validationMessage)
      .required('Low color is required.'),
    progress_hra_mod_color: Yup.string()
      .matches(validColorCode, validationMessage)
      .required('Mod color is required.'),
    progress_hra_high_color: Yup.string()
      .matches(validColorCode, validationMessage)
      .required('High color is required.'),
    progress_hra_very_high_color: Yup.string()
      .matches(validColorCode, validationMessage)
      .required('Very high color is required.'),
  });

  const formik = useFormik({
    initialValues,
    enableReinitialize: true,
    validationSchema:
      activeTab === 0
        ? themeValidationSchema
        : activeTab === 1
        ? AdvanceThemeValidationSchema
        : HraAndBioValidationSchema,
    onSubmit: handleThemeSubmit,
  });

  useEffect(() => {
    if (!themeSettingsLoading && themeSettings && !themeSettingsError) {
      setDarkMode(themeSettings?.enable_theme_mode || 0);
      setInitialValues({
        theme_color: themeSettings?.theme_color,
        progress_color: themeSettings?.progress_color,
        link_color: themeSettings?.link_color,
        button_color: themeSettings?.button_color,
        header_color: themeSettings?.header_color,
        icons_color: themeSettings?.icons_color,
        progress_hra_low_color: themeSettings?.progress_hra_low_color,
        progress_hra_mod_color: themeSettings?.progress_hra_mod_color,
        progress_hra_high_color: themeSettings?.progress_hra_high_color,
        progress_hra_very_high_color:
          themeSettings?.progress_hra_very_high_color,
        progress_very_high_color: themeSettings?.progress_very_high_color,
        table_color: themeSettings?.table_color || THEME_COLOR.table_color,
      });
      setThemeVariables(themeSettings);
    }
    if (themeSettingsError) {
      formik.resetForm();
      serverErrorToast(themeSettingsError);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [themeSettingsError, themeSettingsLoading, themeSettings]);

  const handleReset = async () => {
    setResetLoading(true);
    const payload = {
      org_id: user.org_id,
      ...THEME_COLOR,
      reference_id: editId || UNDEFINED,
    };
    const res = await updateThemeSettings(addUpdateQuery, payload);
    if (res?.success === 1) {
      SuccessToast(res.message);
      setThemeDataToStorage(payload);
      setResetConfirmModal(!resetConfirmModal);
    } else {
      serverErrorToast(res);
    }
    setResetLoading(false);
  };

  const handleEnableDarkMode = async () => {
    setDarkModeLoading(true);
    const payload = {
      org_id: user.org_id,
      enable_theme_mode: darkMode === 1 ? 0 : 1,
      reference_id: editId || UNDEFINED,
    };
    const res = await updateThemeSettings(addUpdateQuery, payload);
    if (res?.success === 1) {
      setDarkMode(darkMode === 1 ? 0 : 1);
      SuccessToast(res.message);
      setThemeDataToStorage(payload);
      setEnableDarkModal(false);
    } else {
      serverErrorToast(res);
    }
    setDarkModeLoading(false);
  };

  useEffect(() => {
    switch (userRole) {
      case ROLE.ORGANIZATION_ADMIN:
        if (_isEmpty(themeSettings))
          dispatch(
            getThemeSettings(
              getOneQuery,
              {
                org_id: user?.org_id,
              },
              userRole
            )
          );
        break;
      case ROLE.CHAMPION:
        editId &&
          dispatch(
            getThemeSettings(
              getOneQuery,
              {
                org_id: user?.org_id,
                reference_id: editId || UNDEFINED,
              },
              userRole
            )
          );
        break;
      default:
        break;
    }
  }, [editId]);

  return (
    <Fragment>
      <ConfirmationModal
        openModal={resetConfirmModal}
        title={'Reset Theme Setting'}
        loading={resetLoading}
        toggle={() => setResetConfirmModal(!resetConfirmModal)}
        description='Are you sure you want to reset the theme settings to default?'
        action={handleReset}
      />
      <ConfirmationModal
        openModal={enableDarkModal}
        title={'Hide/Show theme toggle button'}
        loading={darkModeLoading}
        toggle={() => setEnableDarkModal(!enableDarkModal)}
        description='Are you sure you want to hide/show theme toggle button for users?'
        action={handleEnableDarkMode}
      />
      <PageContainer
        moduleTitle='Themes'
        pageTitle='Theme Setting'
        action={
          theme === 'light' && (
            <Fragment>
              <Stack
                direction={'row'}
                gap={1}
                justifyContent={'center'}
                alignItems={'center'}
                mr={{ xs: 2, md: 3 }}
              >
                <Typography>
                  {t('Hide/Show theme toggle button for users.')}
                </Typography>
                <CustomizedSwitch
                  defaultChecked={darkMode === 1 ? true : false}
                  onChange={() => {
                    setEnableDarkModal(true);
                  }}
                />
              </Stack>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                text={
                  userRole === ROLE.CHAMPION
                    ? 'Reset to org theme'
                    : 'Reset To Default'
                }
                loading={resetLoading}
                effect='progress'
                onClick={() => setResetConfirmModal(!resetConfirmModal)}
                minwidth={'fit-content'}
              />
            </Fragment>
          )
        }
        plugin={'Themes'}
        loading={themeSettingsLoading}
      >
        {theme === 'dark' && (
          <Alert variant='filled' severity='error'>
            {t('You can not change the theme setting in dark mode.')}
          </Alert>
        )}

        {theme === 'light' && (
          <Fragment>
            <Tabs
              list={themeSettingTab}
              activeTab={activeTab}
              handleTabChange={(newValue) => setActiveTab(newValue)}
              Justifycontent='center'
              indicator={true}
              fullBorderBottom={'1px solid #959CA9'}
              mb={'0'}
              mt={'0'}
            />

            {activeTab === 0 && (
              <Grid
                container
                marginTop={0}
                marginLeft={0}
                width={'100%'}
                justifyContent='center'
                spacing={{ xs: '24px', sm: '32px', md: '48px', lg: '72px' }}
                columns={{ xs: 4, sm: 12 }}
              >
                <Grid size={{ xs: 6 }}>
                  <ThemeSetting formik={formik} loading={loading} />
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <PreviewContainer activeTab={activeTab} formik={formik} />
                </Grid>
              </Grid>
            )}
            {activeTab === 1 && (
              <Grid
                container
                marginTop={0}
                marginLeft={0}
                width={'100%'}
                justifyContent='center'
                spacing={{ xs: '24px', sm: '32px', md: '48px', lg: '72px' }}
                columns={{ xs: 4, sm: 12 }}
              >
                <Grid size={{ xs: 6 }}>
                  <AdvanceThemeSetting formik={formik} loading={loading} />
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <PreviewContainer activeTab={activeTab} formik={formik} />
                </Grid>
              </Grid>
            )}

            {activeTab === 2 && (
              <Grid
                container
                marginTop={0}
                marginLeft={0}
                width={'100%'}
                justifyContent='center'
                spacing={{ xs: '24px', sm: '32px', md: '48px', lg: '72px' }}
                columns={{ xs: 4, sm: 12 }}
              >
                <HraAndBioThemeSettings formik={formik} loading={loading} />
              </Grid>
            )}
          </Fragment>
        )}
      </PageContainer>
    </Fragment>
  );
};

const ThemeSettingsRoleCondition = () => {
  const { userRole } = useAuth();
  const { id } = useParams<any>();
  const paramsId = _size(id) > 0 ? parseInt(id?.[0]) : NULL;

  return paramsId || userRole === ROLE.ORGANIZATION_ADMIN ? (
    <ThemeSettings editId={paramsId} />
  ) : (
    <PageContainer moduleTitle='Theme' pageTitle={'Assigned User'}>
      <ChampionAssignedTab route={ORG_ROUTE.THEME_SETTING} />
    </PageContainer>
  );
};

export default WithRole(
  ThemeSettingsRoleCondition,
  modulesAccess.theme.themeSettings
);
