// Utils
import {
  ACCESS_TOKEN_KEY,
  REFRESH_TOKEN_KEY,
  USER_META_KEY,
  NULL,
} from '@common/constants/defaults';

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
  return localStorage.clear();
};

// User Meta
export const setUserMeta = (data: any) => {
  return localStorage.setItem(USER_META_KEY, JSON.stringify(data));
};

export const getUserMeta = () => {
  if (typeof window === 'undefined') return NULL;
  const userMeta = localStorage.getItem(USER_META_KEY);
  if (userMeta) {
    return JSON.parse(userMeta);
  }
  return NULL;
};

export const removeUserMeta = () => {
  return localStorage.removeItem(USER_META_KEY);
};

// Filters
export const setFiltersStore = (data: any) => {
  return localStorage.setItem('filters', JSON.stringify(data));
};

export const getFiltersStore = () => {
  const filter = localStorage.getItem('filters');
  if (filter) {
    return JSON.parse(filter);
  }
  return NULL;
};

export const removeFiltersStore = () => {
  return localStorage.removeItem('filters');
};
// End

// Session Storage For Add Reward
export const setAddRewardSession = (data: any) => {
  return sessionStorage.setItem('add-reward', JSON.stringify(data));
};

export const getAddRewardSession = () => {
  if (typeof window === 'undefined') return NULL;
  const addReward = sessionStorage.getItem('add-reward');
  if (addReward) {
    return JSON.parse(addReward);
  }
  return NULL;
};

export const removeAddRewardSession = () => {
  return sessionStorage.removeItem('add-reward');
};

// Session Storage For Add Forms
export const setAddFormSession = (data: any) => {
  return sessionStorage.setItem('add-form', JSON.stringify(data));
};

export const getAddFormSession = () => {
  if (typeof window === 'undefined') return NULL;
  const addForm = sessionStorage.getItem('add-form');
  if (addForm) {
    return JSON.parse(addForm);
  }
  return NULL;
};

export const removeAddFormSession = () => {
  return sessionStorage.removeItem('add-form');
};
