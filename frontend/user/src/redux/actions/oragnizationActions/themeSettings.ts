import { UNDEFINED } from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import {
  championThemeSettingsSuccess,
  themeSettingsError,
  themeSettingsRequest,
  themeSettingsSuccess,
} from '../../slices/organizationSlices/themeSettingsSlice';
import { AppDispatch } from '../../store';
import { QueryFnType } from '@/api';

export const getThemeSettings = (
  getOneQuery: QueryFnType,
  payload: any,
  userRole?: any
) => {
  return (dispatch: AppDispatch) => {
    dispatch(themeSettingsRequest());
    getOneQuery('/themes/theme-settings/get-one', payload)
      .then((response) => {
        const { success, data, error } = response.data;
        if (success === 1) {
          userRole === ROLE.ORGANIZATION_ADMIN &&
            dispatch(themeSettingsSuccess(data));
          userRole === ROLE.CHAMPION &&
            dispatch(championThemeSettingsSuccess(data));
        } else {
          dispatch(themeSettingsError(error));
        }
      })
      .catch((error) => {
        dispatch(themeSettingsError(error));
      });
  };
};

export const updateThemeSettings = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return addUpdateQuery('/themes/theme-settings/update', payload, 'put')
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getDashboardSettings = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('/company/dashboard/list', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const AddUpdateDashboardSettings = async (
  addUpdateQuery: QueryFnType,
  payload: any,
  isUpdate: boolean
) => {
  return await addUpdateQuery(
    isUpdate ? '/company/dashboard/update' : '/company/dashboard/create',
    payload,
    isUpdate ? 'put' : UNDEFINED
  )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const deleteDashboardSettings = async (
  deleteQuery: QueryFnType,
  payload: any
) => {
  return await deleteQuery('/company/dashboard/delete', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getDashboardStockImages = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('/company/dashboard/stock-images', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getDashboardWidgetSettings = async (
  getListQuery: QueryFnType,
  payload: any
) => {
  return await getListQuery('/user/widgetList', payload)
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};

export const AddUpdateDashboardWidgetSettings = async (
  addUpdateQuery: QueryFnType,
  payload: any
) => {
  return await addUpdateQuery('company/meta/update', payload, 'put')
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      return error;
    });
};
