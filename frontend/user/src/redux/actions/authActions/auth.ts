import { QueryFnType } from '@/api';

export const forgotPassword = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return addUpdateQuery('/auth/forgot-password', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const forgotUsername = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return addUpdateQuery('/auth/forgot-username', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const resetPassword = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('/auth/reset-password', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const checkResetPasswordToken = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery(`auth/reset-password-link-check`, payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const emailResetPassword = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('/user/reset-password', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const allUserResetPassword = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('/organization/org-reset-password', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
