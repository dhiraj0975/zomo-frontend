// Utils
import { LangType } from '@/contexts/LangContext';
import {
  NULL,
  ACCESS_TOKEN_KEY,
  EMPTY_ARRAY,
  REFRESH_TOKEN_KEY,
  // ACCESS_USER_META_KEY,
} from '@common/constants/defaults';

export const USER_META_STORAGE_KEY: any = 'user_meta';
export const COMPANY_SETTINGS_STORAGE_KEY: any = 'companySettings';
export const ACTIVEPLUGINS_STORAGE_KEY: any = 'activeplugins';
export const SIDEMENU_STORAGE_KEY: any = 'sideMenuSettings';
export const HEALTH_FORMS_STORAGE_KEY: any = 'healthForms';
export const CATEGORY_DATA: any = 'categoryData';
export const TAB_SETTINGS_KEY: any = 'tab_settings';
export const CHAMPION_SETTINGS_KEY: any = 'championSettings';
export const TRANSLATIONS_STORAGE_KEY: any = 'translations';

export const setLocalStorage = (key: string, data: any) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Access token
export const setAccessToken = (data: any) => {
  return localStorage.setItem(ACCESS_TOKEN_KEY, data);
};

export const getAccessToken = () => {
  if (typeof window === 'undefined') return NULL;
  return localStorage.getItem(ACCESS_TOKEN_KEY) || NULL;
};

export const removeAccessToken = () => {
  return localStorage.removeItem(ACCESS_TOKEN_KEY);
};
// End

// Refresh token
export const setRefreshToken = (data: any) => {
  return localStorage.setItem(REFRESH_TOKEN_KEY, data);
};

export const getRefreshToken = () => {
  if (typeof window === 'undefined') return NULL;
  return localStorage.getItem(REFRESH_TOKEN_KEY) || NULL;
};

export const removeRefreshToken = () => {
  return localStorage.removeItem(REFRESH_TOKEN_KEY);
};
// End

export const clearAllLocalStorage = () => {
  localStorage.clear();
  sessionStorage.removeItem('prevTabId');
  // sessionStorage.clear();
};

export const setFiltersStore = (data: any) => {
  return localStorage.setItem('filters', JSON.stringify(data));
};

export const getFiltersStore = () => {
  if (typeof window === 'undefined') return NULL;
  const filter = localStorage.getItem('filters');
  if (filter) {
    return JSON.parse(filter);
  }
  return NULL;
};

export const removeFiltersStore = () => {
  return localStorage.removeItem('filters');
};

//language
export const setLanguageStore = (data: LangType) => {
  return localStorage.setItem('lang', JSON.stringify(data));
};

export const getLanguageStore = () => {
  if (typeof window === 'undefined') return NULL;
  const language = localStorage.getItem('lang');

  if (language) {
    return JSON.parse(language);
  }
  return NULL;
};
// End

export const setCampaignStore = (data: any) => {
  return localStorage.setItem('campaignCreatedBy', JSON.stringify(data));
};

export const getCampaignStore = () => {
  if (typeof window === 'undefined') return NULL;
  const campaign = localStorage.getItem('campaignCreatedBy');
  if (campaign) {
    return JSON.parse(campaign);
  }
  return NULL;
};

export const getLocalStorage = (key: string) => {
  if (typeof window === 'undefined') return NULL;
  return localStorage.getItem(key) || NULL;
};

export const setUserMeta = (data: any) => {
  return localStorage.setItem(USER_META_STORAGE_KEY, JSON.stringify(data));
};

export const getUserMeta = () => {
  if (typeof window === 'undefined') return NULL;
  const userMeta = localStorage.getItem(USER_META_STORAGE_KEY);
  if (userMeta) {
    return JSON.parse(userMeta);
  }
  return NULL;
};

export const getTranslationStorage = () => {
  if (typeof window === 'undefined') return NULL;
  const translationData = localStorage.getItem(TRANSLATIONS_STORAGE_KEY);
  if (translationData) {
    return JSON.parse(translationData);
  }
  return NULL;
};

export const setTranslationInStorage = (data: any) => {
  return localStorage.setItem(TRANSLATIONS_STORAGE_KEY, JSON.stringify(data));
};

export const setCompanySettings = (data: any) => {
  return localStorage.setItem(
    COMPANY_SETTINGS_STORAGE_KEY,
    JSON.stringify(data)
  );
};

export const getCompanySettings = () => {
  if (typeof window === 'undefined') return NULL;
  const companySettings = localStorage.getItem(COMPANY_SETTINGS_STORAGE_KEY);
  if (companySettings) {
    return JSON.parse(companySettings);
  }
  return NULL;
};

export const setHealthForm = (data: any) => {
  return localStorage.setItem(HEALTH_FORMS_STORAGE_KEY, JSON.stringify(data));
};

export const fetchHealthForms = () => {
  const healthFormsData = getLocalStorage(HEALTH_FORMS_STORAGE_KEY);
  if (healthFormsData) {
    return JSON.parse(healthFormsData);
  }
  return NULL;
};

// emotional wellbeing and media
export const setcategoryData = (
  key: 'media' | 'emotionalwellbeing' | 'agreement',
  length: number
) => {
  const existing = getLocalStorage(CATEGORY_DATA);
  const parsed = existing ? JSON.parse(existing) : {};
  const updated = { ...parsed, [key]: length };
  return localStorage.setItem(CATEGORY_DATA, JSON.stringify(updated));
};

export const fetchCategoryData = () => {
  const categoryData = getLocalStorage(CATEGORY_DATA);
  if (categoryData) {
    return JSON.parse(categoryData);
  }
  return {};
};

export const setPlugins = (data: any) => {
  return localStorage.setItem(ACTIVEPLUGINS_STORAGE_KEY, JSON.stringify(data));
};
export const getActivePlugins = () => {
  if (typeof window === 'undefined') return NULL;
  const activePlugins = localStorage.getItem(ACTIVEPLUGINS_STORAGE_KEY);
  if (activePlugins) {
    return JSON.parse(activePlugins);
  }
  return EMPTY_ARRAY;
};

export const setSidemenu = (data: any) => {
  return localStorage.setItem(SIDEMENU_STORAGE_KEY, JSON.stringify(data));
};

export const getSidemenu = () => {
  if (typeof window === 'undefined') return NULL;
  const sidemenu = localStorage.getItem(SIDEMENU_STORAGE_KEY);

  // Check if sidemenu is neither null nor the string "undefined"
  if (sidemenu && sidemenu !== 'undefined') {
    return JSON.parse(sidemenu);
  }

  return NULL; // Return null if no valid sidemenu found
};

export const setTabSettings = (data: any) => {
  return localStorage.setItem(TAB_SETTINGS_KEY, JSON.stringify(data));
};

export const getTabSettings = () => {
  if (typeof window === 'undefined') return NULL;
  const tabSettings = localStorage.getItem(TAB_SETTINGS_KEY);

  if (tabSettings) {
    return JSON.parse(tabSettings);
  }
  return NULL;
};

export const setChampionSettings = (data: any) => {
  return localStorage.setItem(CHAMPION_SETTINGS_KEY, JSON.stringify(data));
};

export const fetchChampionSettings = () => {
  if (typeof window === 'undefined') return NULL;
  const championSettings = localStorage.getItem(CHAMPION_SETTINGS_KEY);

  if (championSettings) {
    return JSON.parse(championSettings);
  }
  return NULL;
};

export const setLoginResponse = (data: any) => {
  return localStorage.setItem('user_data', JSON.stringify(data));
};

export const getLoginResponse = () => {
  if (typeof window === 'undefined') return NULL;
  const loginData = localStorage.getItem('user_data');
  if (loginData) {
    return JSON.parse(loginData);
  }
  return NULL;
};

export const getLoginPopupStatus = () => {
  if (typeof window === 'undefined') return NULL;
  const loginpopupData: any = localStorage.getItem('user_data');
  const loginpopupDataParsed = JSON.parse(loginpopupData);
  if (loginpopupDataParsed) {
    return (
      loginpopupDataParsed?.editEmailSpaouse === 1 ||
      loginpopupDataParsed?.editEmailPassword === 1 ||
      loginpopupDataParsed?.first_login_by === 1
    );
  }
  return NULL;
};

// Session Storage For form data
export const setFormDataSession = (data: any) => {
  return sessionStorage.setItem('formsData', JSON.stringify(data));
};

export const getFormDataSession = () => {
  if (typeof window === 'undefined') return NULL;
  const FormData = sessionStorage.getItem('formsData');
  if (FormData) {
    return JSON.parse(FormData);
  }
  return NULL;
};

export const removeFormDataSession = () => {
  return sessionStorage.removeItem('formsData');
};

// Session Storage For form data
export const setUserFormSession = (data: any) => {
  return sessionStorage.setItem('user_formsData', JSON.stringify(data));
};

export const getUserFormSession = () => {
  if (typeof window === 'undefined') return NULL;
  const UserForm = sessionStorage.getItem('user_formsData');
  if (UserForm) {
    return JSON.parse(UserForm);
  }
  return NULL;
};

export const removeUserFormSession = () => {
  return sessionStorage.removeItem('user_formsData');
};

// Session Storage For Device Syc
export const setUsernameSession = (data: any) => {
  return sessionStorage.setItem('username', data);
};

export const getUsernameSession = () => {
  if (typeof window === 'undefined') return NULL;
  const username = sessionStorage.getItem('username');
  if (username) {
    return username;
  }
  return NULL;
};

export const removeUsernameSession = () => {
  return sessionStorage.removeItem('username');
};
