// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import _map from 'lodash/map';
import _includes from 'lodash/includes';
import _filter from 'lodash/filter';

// Utils
import {
  EMPTY_ARRAY,
  EMPTY_OBJECT,
  EMPTY_FIELD,
  NULL,
  THEME,
} from '@common/constants/defaults';
import { HIDE_PLUGINS } from '@common/constants/organization';

// Redux
import { dispatch } from '@/redux/store';

interface InitialState {
  isLoading: string | boolean;
  breadcrumb: object;
  theme: string;
  message: null;
  tableFilter: object;
  organizationTypesList: any[];
  organizationsList: any[];
  activeOrganizationsList: any[];
  organizationDetails: null;
  rolesList: any[];
  timezonesList: any[];
  interLinksList: any[];
  dataPackagesList: any[];
  pluginsList: any[];
}

const initialState: InitialState = {
  isLoading: false,
  breadcrumb: EMPTY_OBJECT,
  theme: THEME.LIGHT,
  message: NULL,
  tableFilter: EMPTY_OBJECT,
  organizationTypesList: EMPTY_ARRAY,
  organizationsList: EMPTY_ARRAY,
  activeOrganizationsList: EMPTY_ARRAY,
  organizationDetails: NULL,
  rolesList: EMPTY_ARRAY,
  timezonesList: EMPTY_ARRAY,
  interLinksList: EMPTY_ARRAY,
  dataPackagesList: EMPTY_ARRAY,
  pluginsList: EMPTY_ARRAY,
};

const slice = createSlice({
  name: 'Common',
  initialState,
  reducers: {
    // START LOADING
    startLoading(state, action: PayloadAction<any>) {
      state.isLoading = action.payload;
    },

    setBreadcrumb(state, action: PayloadAction<any>) {
      state.isLoading = false;
      state.breadcrumb = action.payload;
    },

    setTheme(state, action: PayloadAction<any>) {
      state.isLoading = false;
      state.theme = action.payload;
    },

    setTableFilter(state, action: PayloadAction<any>) {
      state.isLoading = false;
      state.tableFilter = { ...state.tableFilter, ...action.payload };
    },

    setOrganizationTypesList(state, action: PayloadAction<any>) {
      state.isLoading = false;
      state.organizationTypesList = action.payload;
    },

    setOrganizationsList(state, action: PayloadAction<any>) {
      state.isLoading = false;
      state.organizationsList = action.payload;
    },

    setActiveOrganizationsList(state, action: PayloadAction<any>) {
      state.isLoading = false;
      state.activeOrganizationsList = action.payload;
    },

    clearActiveOrganizationsList(state, action: PayloadAction<any>) {
      state.activeOrganizationsList = action.payload;
    },

    setOrganizationDetailsForBreadcrumb(state, action: PayloadAction<any>) {
      state.isLoading = false;
      state.organizationDetails = action.payload;
    },

    setRolesList(state, action: PayloadAction<any>) {
      state.isLoading = false;
      state.rolesList = action.payload;
    },

    setTimezonesList(state, action: PayloadAction<any>) {
      state.isLoading = false;
      state.timezonesList = action.payload;
    },

    setInterLinksList(state, action: PayloadAction<any>) {
      state.isLoading = false;
      state.interLinksList = action.payload;
    },

    setDataPackagesList(state, action: PayloadAction<any>) {
      state.isLoading = false;
      state.dataPackagesList = action.payload;
    },

    setPluginsList(state, action: PayloadAction<any>) {
      state.isLoading = false;
      state.pluginsList = action.payload;
    },

    // End LOADING
    endLoading(state) {
      state.isLoading = false;
    },

    // HAS ERROR
    hasError(state, action: PayloadAction<any>) {
      state.isLoading = false;
      state.message = action.payload.message;
    },
  },
});

export default slice.reducer;

export const setBreadcrumb: any = (data: any) => {
  return () => {
    dispatch(slice.actions.setBreadcrumb(data));
  };
};

export const setThemeToggle: any = (data: any) => {
  return async () => {
    try {
      dispatch(slice.actions.setTheme(data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
};

export const setTableFilter: any = (data: any) => {
  return async () => {
    try {
      dispatch(slice.actions.setTableFilter(data));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
};

export const setOrganizationTypesList: any = (getListQuery: Function) => {
  return async () => {
    dispatch(slice.actions.startLoading('organizationsTypes'));
    try {
      const response = await getListQuery('/companytypes/list');
      if (response?.data?.success) {
        dispatch(
          slice.actions.setOrganizationTypesList(
            response?.data?.data || EMPTY_ARRAY
          )
        );
        dispatch(slice.actions.endLoading());
        return;
      }
      dispatch(slice.actions.endLoading());
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
};

export const setOrganizationsList: any = (getListQuery: Function) => {
  return async () => {
    dispatch(slice.actions.startLoading('organizations'));
    try {
      const response = await getListQuery('/organization/list');
      if (response?.data?.success) {
        dispatch(
          slice.actions.setOrganizationsList(
            response?.data?.data || EMPTY_ARRAY
          )
        );
        dispatch(slice.actions.endLoading());
        return response?.data?.data;
      }
      dispatch(slice.actions.endLoading());
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
};

export const setActiveOrganizationsList: any = (
  getListQuery: Function,
  request?: any
) => {
  return async () => {
    dispatch(slice.actions.startLoading('organizations'));
    try {
      const response = await getListQuery('/organization/list', {
        order: 'DESC',
        order_by: 'id',
        type: 'report',
        status: 1,
        ...request,
      });
      if (response?.data?.success) {
        dispatch(
          slice.actions.setActiveOrganizationsList(
            response?.data?.data || EMPTY_ARRAY
          )
        );
        dispatch(slice.actions.endLoading());
        return response?.data?.data;
      }
      dispatch(slice.actions.endLoading());
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
};

export const clearActiveOrganizationsList: any = () => {
  return async () => {
    try {
      dispatch(slice.actions.clearActiveOrganizationsList(EMPTY_ARRAY));
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
};

export const setGlobalCoachOrganizationsList: any = (
  coachManagerId: number,
  getListQuery: Function
) => {
  return async () => {
    dispatch(slice.actions.startLoading('globalCoachOrganizations'));
    try {
      const response = await getListQuery('/coach/coaches/list', {
        coach_manager_id: coachManagerId,
      });
      if (response?.data?.success) {
        dispatch(
          slice.actions.setOrganizationsList(
            response?.data?.data
              ? _map(response?.data?.data, 'company')
              : EMPTY_ARRAY
          )
        );
        dispatch(slice.actions.endLoading());
        return response?.data?.data;
      }
      dispatch(slice.actions.endLoading());
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
};

export const setOrganizationDetails: any = (
  orgId: number,
  getOneQuery: Function
) => {
  return async () => {
    dispatch(slice.actions.startLoading('organizationDetails'));
    try {
      const response = await getOneQuery('/organization/get-one', {
        id: orgId,
      });
      if (response?.data?.success) {
        dispatch(
          slice.actions.setOrganizationDetailsForBreadcrumb(
            response?.data?.data || NULL
          )
        );
        dispatch(slice.actions.endLoading());
        return response?.data?.data;
      }
      dispatch(slice.actions.endLoading());
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
};

export const setOrganizationDetailsForBreadcrumb: any = (
  data: any,
  useBreadcrumb: Function,
  getOneQuery: Function
) => {
  return async () => {
    const details = await dispatch(
      setOrganizationDetails(data?.orgId, getOneQuery)
    );
    dispatch(
      setBreadcrumb({
        title: data?.title,
        list: useBreadcrumb({
          isRole: data?.isRole,
          organizationName: `${details?.company_name || EMPTY_FIELD}`,
        }),
      })
    );
  };
};

export const setRolesList: any = (getListQuery: Function) => {
  return async () => {
    dispatch(slice.actions.startLoading('roles'));
    try {
      const response = await getListQuery('/role/list');
      if (response?.data?.success) {
        dispatch(
          slice.actions.setRolesList(response?.data?.data || EMPTY_ARRAY)
        );
        dispatch(slice.actions.endLoading());
        return response?.data?.data;
      }
      dispatch(slice.actions.endLoading());
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
};

export const setTimezonesList: any = (getListQuery: Function) => {
  return async () => {
    dispatch(slice.actions.startLoading('timezones'));
    try {
      const response = await getListQuery('/timezone/find');
      if (response?.data?.success) {
        dispatch(
          slice.actions.setTimezonesList(response?.data?.data || EMPTY_ARRAY)
        );
        dispatch(slice.actions.endLoading());
        return response?.data?.data;
      }
      dispatch(slice.actions.endLoading());
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
};

export const setInterLinksList: any = (getListQuery: Function) => {
  return async () => {
    dispatch(slice.actions.startLoading('interlinks'));
    try {
      const response = await getListQuery('/interlinks/list');
      if (response?.data?.success) {
        dispatch(
          slice.actions.setInterLinksList(response?.data?.data || EMPTY_ARRAY)
        );
        dispatch(slice.actions.endLoading());
        return response?.data?.data;
      }
      dispatch(slice.actions.endLoading());
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
};

export const setDataPackagesList: any = (getListQuery: Function) => {
  return async () => {
    dispatch(slice.actions.startLoading('dataPackages'));
    try {
      const response = await getListQuery('/membership-plan/list');
      if (response?.data?.success) {
        dispatch(
          slice.actions.setDataPackagesList(response?.data?.data || EMPTY_ARRAY)
        );
        dispatch(slice.actions.endLoading());
        return response?.data?.data;
      }
      dispatch(slice.actions.endLoading());
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
};

export const setPluginsList: any = (getListQuery: Function) => {
  return async () => {
    dispatch(slice.actions.startLoading('plugins'));
    try {
      const response = await getListQuery('/install-plugins/list');
      if (response?.data?.success) {
        const list = _filter(
          response?.data?.data,
          (list) => !_includes(HIDE_PLUGINS, list?.plugin_name)
        );
        dispatch(slice.actions.setPluginsList(list || EMPTY_ARRAY));
        dispatch(slice.actions.endLoading());
        return response?.data?.data;
      }
      dispatch(slice.actions.endLoading());
    } catch (error) {
      dispatch(slice.actions.hasError(error));
    }
  };
};
