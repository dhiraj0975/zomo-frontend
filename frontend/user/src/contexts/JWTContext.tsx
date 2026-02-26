'use client';

// Libraries
import { createContext, useEffect, useReducer } from 'react';

// Utils
import axios, { setLangHeaders, setSession } from '@/utils/axiosInstance';
import {
  getAccessToken,
  clearAllLocalStorage,
  setUserMeta,
  setLoginResponse,
  getCompanySettings,
  getUserMeta,
  getRefreshToken,
  getActivePlugins,
  getSidemenu,
  fetchHealthForms,
  fetchCategoryData,
  fetchChampionSettings,
  setCompanySettings,
  setChampionSettings,
  setLanguageStore,
} from '@/utils/localStorage';
import { NULL, EMPTY_ARRAY, RESET_STORE } from '@common/constants/defaults';
import ROLE from '@common/constants/roles';

import { dispatch as dispatchData, store } from '@/redux/store';
import { initializeNotifications } from '@/utils/firebase';
import { themeSettingsSuccess } from '@/redux/slices/organizationSlices/themeSettingsSlice';
import {
  setActivePlugins,
  setChampionSettingsData,
  setChampionSettingsLoading,
  setCompanySettingsdata,
  setSideMenuSetting,
} from '@/redux/slices/commonSlice';
import SocketService from '@/utils/socket';
import {
  getPlugins,
  healthForm,
  setpluginDataData,
  setsideMenuData,
  sethealthFormData,
  fetchSidemenu,
  setHeaderLoading,
  getEmotionalCategoryList,
  getMediaCategoryList,
  setCategoryCounts,
  fetchTabSetting,
  sideMenuSetting,
} from '@/redux/slices/pluginSlice';
import { dispatch as dispatchs } from '@/redux/store';
import { removeThemeVariables } from '@/utils/theme';
import { checkRole } from '@common/helpers/defaults';
import _isEmpty from 'lodash/isEmpty';
import _some from 'lodash/some';
import _includes from 'lodash/includes';
import _forEach from 'lodash/forEach';
import { useApiQueries } from '@/api';
import { useServerToast } from '@/utils/serverError';

interface InitialState {
  isAuthenticated: boolean;
  isInitialized: boolean;
  user: object | any;
  userRole: number | null;
  companySettings: object | any;
  logoutFlag: boolean;
}

const initialState: InitialState = {
  isAuthenticated: false,
  isInitialized: false,
  user: NULL,
  userRole: NULL,
  companySettings: NULL,
  logoutFlag: false,
};

const handlers: any = {
  INITIALIZE: (state: any, action: any) => {
    const { isAuthenticated, user, userRole, companySettings } = action.payload;
    return {
      ...state,
      isAuthenticated,
      isInitialized: true,
      user,
      userRole,
      companySettings,
      logoutFlag: false,
    };
  },
  UPDATE_USER_PROFILE: (state: any, action: any) => {
    const { user } = action.payload;
    return {
      ...state,
      user,
    };
  },
  LOGOUT: (state: any, action: any) => {
    const { logoutFlag } = action.payload;
    return {
      ...state,
      isAuthenticated: false,
      isInitialized: true,
      user: NULL,
      userRole: NULL,
      logoutFlag,
    };
  },
};

const reducer = (state: any, action: any) =>
  handlers[action.type] ? handlers[action.type](state, action) : state;

const AuthContext = createContext({
  ...initialState,
  method: 'jwt',
  initialize: () => Promise.resolve(),
  login: (email: string, password: string, remember_me: number, token?: any) =>
    Promise.resolve(),
  logout: (email: string) => Promise.resolve(),
  updateUserProfile: (data: any) => Promise.resolve(),
  pluginSetup: (company_id: any, user_meta: any, companySetting: any) =>
    Promise.resolve(),
});

function AuthProvider({ children }: any) {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const [state, dispatch] = useReducer(reducer, initialState);
  const serverErrorToast = useServerToast();

  const initialize = async () => {
    try {
      const accessToken = getAccessToken();
      const refreshToken = getRefreshToken();
      const userMeta = getUserMeta();
      const activePlugins = getActivePlugins();
      const companySettings = getCompanySettings();
      const sidemenu = getSidemenu();
      const healthForms = fetchHealthForms();
      const categoryData = fetchCategoryData();
      const championSettings = fetchChampionSettings();
      if (accessToken) {
        setLangHeaders();
        setSession(accessToken, refreshToken);
        const themeSettings = userMeta?.company?.theme_setting;

        store.dispatch(setActivePlugins(activePlugins));
        store.dispatch(setpluginDataData(activePlugins));
        store.dispatch(themeSettingsSuccess(themeSettings));
        store.dispatch(setSideMenuSetting(sidemenu));
        store.dispatch(setCompanySettingsdata(companySettings));
        store.dispatch(setsideMenuData(sidemenu));
        store.dispatch(sethealthFormData(healthForms));
        championSettings &&
          store.dispatch(setChampionSettingsData(championSettings));
        _forEach(Object.entries(categoryData || {}), ([key, value]) => {
          store.dispatch(setCategoryCounts({ key, value }));
        });
        dispatch({
          type: 'INITIALIZE',
          payload: {
            isAuthenticated: true,
            user: userMeta,
            userRole: userMeta?.role_id,
            companySettings: companySettings,
          },
        });
      } else {
        clearAllLocalStorage();
        dispatch({
          type: 'INITIALIZE',
          payload: {
            isAuthenticated: false,
            user: NULL,
            companySettings: EMPTY_ARRAY,
            userRole: NULL,
          },
        });
      }
    } catch (err) {
      clearAllLocalStorage();
      dispatch({
        type: 'INITIALIZE',
        payload: {
          isAuthenticated: false,
          user: NULL,
          userRole: NULL,
          companySettings: NULL,
        },
      });
    }
  };

  useEffect(() => {
    initialize();

    const handleBeforeUnload = () => {
      SocketService.disconnect();
    };
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  const pluginSetup = async (
    company_id: any,
    user_meta: any,
    companySetting: any,
  ) => {
    dispatchs(setHeaderLoading(true));

    try {
      if (!company_id) return;

      let pluginData;
      let menuData;
      const isRegisteredUser = checkRole(
        [ROLE.REGISTERED, ROLE.SPOUSE],
        user_meta?.role_id,
      );
      const payload = {
        org_id: company_id,
        company_id,
        assign_org: user_meta?.assign_org ?? null,
      };
      pluginData = await dispatchData(getPlugins(getListQuery, payload));
      if (user_meta?.sideMenuFilePath !== NULL) {
        menuData = await fetchSidemenu(user_meta?.sideMenuFilePath);
      } else if (user_meta?.sideMenuFilePath === NULL && isRegisteredUser) {
        menuData = await dispatchData(sideMenuSetting(getListQuery, payload));
      }
      const hasHealthCheckup = _includes(pluginData, 'Healthcheckup');
      const hasEmotionalwellbeing = _includes(pluginData, 'Emotionalwellbeing');
      const hasMedia = _includes(pluginData, 'Media');
      const shouldLoadHealthForms =
        companySetting?.user_form_setting === 1 && hasHealthCheckup;
      const shouldLoadMedia = companySetting?.video_action === 1 && hasMedia;

      if (
        user_meta?.role_id === ROLE.CHAMPION &&
        user_meta?.tabSettingFilePath
      ) {
        await fetchTabSetting(user_meta?.tabSettingFilePath);
      }
      menuData = typeof menuData == 'string' ? JSON.parse(menuData) : menuData;
      if (isRegisteredUser && !_isEmpty(menuData)) {
        const hasVisibleHealthFormsMenu = _some(
          Object.values(menuData || {}),
          (item: any) =>
            item?.Mainmenuname === 'Health Forms' &&
            item?.Mainmenuhideshow === '1' &&
            _some(item?.Submenus, (sub: any) => sub?.Submenuhideshow === '1'),
        );

        const hasVisibleEmotionalWellbeingMenu = _some(
          Object.values(menuData || {}),
          (item: any) =>
            item?.Mainmenuname === 'Emotional Well-Being' &&
            item?.Mainmenuhideshow === '1',
        );
        const hasVisibleMediaMenu = _some(
          Object.values(menuData || {}),
          (item: any) =>
            item?.Mainmenuname === 'Media' &&
            item?.Mainmenuhideshow === '1' &&
            _some(item?.Submenus, (sub: any) => sub?.Submenuhideshow === '1'),
        );

        if (shouldLoadHealthForms && hasVisibleHealthFormsMenu) {
          dispatchData(healthForm(getListQuery, payload));
        }
        if (hasEmotionalwellbeing && hasVisibleEmotionalWellbeingMenu) {
          dispatchData(
            getEmotionalCategoryList(getListQuery, {
              ...payload,
              org_id: company_id,
            }),
          );
        }
        if (hasMedia && hasVisibleMediaMenu) {
          dispatchData(
            getMediaCategoryList(getListQuery, {
              ...payload,
              org_id: company_id,
            }),
          );
        }
      } else if (isRegisteredUser && _isEmpty(menuData)) {
        if (shouldLoadHealthForms) {
          dispatchData(healthForm(getListQuery, payload));
        }
        if (hasEmotionalwellbeing) {
          dispatchData(
            getEmotionalCategoryList(getListQuery, {
              ...payload,
              org_id: company_id,
            }),
          );
        }
        if (shouldLoadMedia) {
          dispatchData(
            getMediaCategoryList(getListQuery, {
              ...payload,
              org_id: company_id,
            }),
          );
        }
      } else if (!isRegisteredUser && hasHealthCheckup) {
        dispatchData(healthForm(getListQuery, payload));
      }
    } catch (error) {
      // Handle error if needed
    } finally {
      dispatchs(setHeaderLoading(false));
    }
  };

  const login = async (
    email: string,
    password: string,
    remember_me: number,
    token?: any,
  ) => {
    const request = token ? { token } : { email, password, remember_me };
    try {
      const response = await axios.post(
        token ? '/auth/verify-token' : '/auth/login',
        request,
      );
      if (response?.data?.success === 1) {
        setUserMeta(response?.data?.data?.user_meta);
        setCompanySettings(response?.data?.data?.user_meta?.company?.setting);
        setCompanySettingsdata(
          response?.data?.data?.user_meta?.company?.setting,
        );
        setLoginResponse(response?.data?.data);
        setSession(
          response?.data?.data?.accessToken,
          response?.data?.data?.refreshToken,
        );
        const userHaveChampion =
          response?.data?.data?.user_meta?.userHaveChampion;
        const userRole = response?.data?.data?.user_meta?.role_id;
        if (
          checkRole([ROLE.REGISTERED, ROLE.SPOUSE], userRole) &&
          userHaveChampion === 1
        ) {
          getChampionSettingsData();
        }
      }
      if (response?.data?.success === 0) return response?.data;
      if (response?.data?.data?.ssologindata === 1) {
        return response?.data;
      }
      if (response?.data?.data?.first_login_by === 1) {
        localStorage.setItem('first_login_by', '1');
      }

      const loginPopupStatus =
        response?.data?.data?.editEmailSpaouse === 1 ||
        response?.data?.data?.editEmailPassword === 1 ||
        response?.data?.data?.first_login_by === 1;

      // Login success
      if (response?.data?.success === 1) {
        const preferred_language =
          response?.data?.data?.user_meta?.preferred_language;
        const company_id = response?.data?.data?.user_meta?.org_id;
        if (preferred_language) {
          setLanguageStore(preferred_language);
          setLangHeaders();
        }

        //plugin
        if (!loginPopupStatus) {
          pluginSetup(
            company_id,
            response?.data?.data?.user_meta,
            response?.data?.data?.user_meta?.company?.setting,
          );
        }

        initializeNotifications(
          addUpdateQuery,
          response?.data?.data?.user_meta?.id,
        );
      }
      initialize();
    } catch (error) {
      return error;
    }
  };

  const getChampionSettingsData = async () => {
    dispatchData(setChampionSettingsLoading(true));
    try {
      const response = await getListQuery('/user/user-champion-settings');
      if (response?.data?.success === 1) {
        dispatchData(setChampionSettingsData(response?.data?.data));
        setChampionSettings(response?.data?.data);
      } else {
        serverErrorToast(response?.data);
      }
    } catch (error) {
      serverErrorToast(error);
    }
    dispatchData(setChampionSettingsLoading(false));
  };

  const updateUserProfile = async (data: any) => {
    setUserMeta(data);
    const userMeta = getUserMeta();
    dispatch({
      type: 'UPDATE_USER_PROFILE',
      payload: { user: userMeta },
    });
  };

  const logout = (email: string) => {
    axios.post('/auth/logout', { email });
    clearAllLocalStorage();
    removeThemeVariables();
    store.dispatch({ type: RESET_STORE });
    setLanguageStore({ id: 1, title: 'English', alias: 'eng' });
    setLangHeaders();
    SocketService.disconnect();
    dispatch({
      type: 'LOGOUT',
      payload: {
        logoutFlag: true,
      },
    });
  };

  return (
    <AuthContext.Provider
      value={{
        ...state,
        method: 'jwt',
        initialize,
        login,
        pluginSetup,
        logout,
        updateUserProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export { AuthContext, AuthProvider };
