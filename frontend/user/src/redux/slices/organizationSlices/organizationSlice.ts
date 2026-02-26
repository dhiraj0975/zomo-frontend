// Libraries
import {
  EMPTY_ARRAY,
  EMPTY_OBJECT,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface InitialState {
  orgDataLoading: boolean;
  orgData: any;
  orgDataError: null;

  orgSettingsLoading: boolean;
  orgSettings: any;
  orgSettingsError: null;

  orgMetaLoading: boolean;
  orgMeta: any;
  orgMetaError: null;

  orgDepartments: any;
  departmentList: any;

  orgLocations: any;
  locationList: any;

  //location users
  locationUsersLoading: boolean;
  locationUsers: any;
  // locationUsersMetaData: any;
  locationUsersError: null;

  //supports
  orgSupportsLoading: boolean;
  orgSupports: any;
  orgSupportsError: null;

  menuSettingsData: any;
}

const getDefaultValues = () => ({
  list: EMPTY_ARRAY,
  paginate: {
    page: 1,
    pages: 0,
    limit: LIMIT,
    total: 0,
  },
  filters: false,
  sorting: EMPTY_OBJECT,
  refetch: false,
});

const initialState: InitialState = {
  orgDataLoading: false,
  orgData: NULL,
  orgDataError: NULL,

  orgSettingsLoading: false,
  orgSettings: NULL,
  orgSettingsError: NULL,

  orgMetaLoading: false,
  orgMeta: NULL,
  orgMetaError: NULL,

  orgDepartments: getDefaultValues(),
  departmentList: EMPTY_ARRAY,

  orgLocations: getDefaultValues(),
  locationList: EMPTY_ARRAY,

  locationUsersLoading: false,
  locationUsers: NULL,
  // locationUsersMetaData: NULL,
  locationUsersError: NULL,

  orgSupportsLoading: false,
  orgSupports: NULL,
  orgSupportsError: NULL,

  menuSettingsData: NULL,
};

const slice = createSlice({
  name: 'organization',
  initialState,
  reducers: {
    // dashboard list
    orgDataRequest: (state) => {
      state.orgDataLoading = true;
      state.orgDataError = NULL;
    },
    orgDataSuccess: (state, action: PayloadAction<any>) => {
      state.orgDataLoading = false;
      state.orgData = action.payload;
      state.orgDataError = NULL;
    },
    orgDataError: (state, action: PayloadAction<any>) => {
      state.orgDataLoading = false;
      state.orgDataError = action.payload;
    },

    // organization settings
    orgSettingsRequest: (state) => {
      state.orgSettingsLoading = true;
      state.orgSettingsError = NULL;
    },
    orgSettingsSuccess: (state, action: PayloadAction<any>) => {
      state.orgSettingsLoading = false;
      state.orgSettings = action.payload;
      state.orgSettingsError = NULL;
    },
    orgSettingsError: (state, action: PayloadAction<any>) => {
      state.orgSettingsLoading = false;
      state.orgSettingsError = action.payload;
    },

    // organization meta
    orgMetaRequest: (state) => {
      state.orgMetaLoading = true;
      state.orgMetaError = NULL;
    },
    orgMetaSuccess: (state, action: PayloadAction<any>) => {
      state.orgMetaLoading = false;
      state.orgMeta = action.payload;
      state.orgMetaError = NULL;
    },
    orgMetaError: (state, action: PayloadAction<any>) => {
      state.orgMetaLoading = false;
      state.orgMetaError = action.payload;
    },

    // organization departments
    setOrgDepartmentsList: (state, action: PayloadAction<any>) => {
      state.orgDepartments = action.payload;
    },
    setOrgDepartmentsListRefetch: (state, action: PayloadAction<any>) => {
      state.orgDepartments = {
        ...state.orgDepartments,
        refetch: action.payload,
      };
    },
    setDepartmentList: (state, action: PayloadAction<any>) => {
      state.departmentList = action.payload;
    },

    // organization locations
    setOrgLocationsList: (state, action: PayloadAction<any>) => {
      state.orgLocations = action.payload;
    },
    setOrgLocationsListRefetch: (state, action: PayloadAction<any>) => {
      state.orgLocations = {
        ...state.orgLocations,
        refetch: action.payload,
      };
    },
    setLocationList: (state, action: PayloadAction<any>) => {
      state.locationList = action.payload;
    },

    // location users
    locationUsersRequest: (state) => {
      state.locationUsersLoading = true;
      state.locationUsersError = NULL;
    },
    locationUsersSuccess: (state, action: PayloadAction<any>) => {
      state.locationUsersLoading = false;
      state.locationUsers = action.payload.data;
      // state.locationUsersMetaData = action.payload.metadata;
      state.locationUsersError = NULL;
    },
    locationUsersError: (state, action: PayloadAction<any>) => {
      state.locationUsersLoading = false;
      state.locationUsers = NULL;
      state.locationUsersError = action.payload;
    },

    // supports
    orgSupportsRequest: (state) => {
      state.orgSupportsLoading = true;
      state.orgSupportsError = NULL;
    },
    orgSupportsSuccess: (state, action: PayloadAction<any>) => {
      state.orgSupportsLoading = false;
      state.orgSupports = action.payload;
      state.orgSupportsError = NULL;
    },
    orgSupportsError: (state, action: PayloadAction<any>) => {
      state.orgSupportsLoading = false;
      state.orgSupportsError = action.payload;
    },

    setMenuSettingsData: (state, action: PayloadAction<any>) => {
      state.menuSettingsData = action.payload;
    },
  },
});

export const {
  orgDataRequest,
  orgDataSuccess,
  orgDataError,
  orgSettingsRequest,
  orgSettingsSuccess,
  orgSettingsError,
  orgMetaRequest,
  orgMetaSuccess,
  orgMetaError,
  setOrgDepartmentsList,
  setOrgDepartmentsListRefetch,
  setDepartmentList,
  setOrgLocationsList,
  setOrgLocationsListRefetch,
  setLocationList,
  locationUsersRequest,
  locationUsersSuccess,
  locationUsersError,
  orgSupportsRequest,
  orgSupportsSuccess,
  orgSupportsError,
  setMenuSettingsData,
} = slice.actions;

export default slice.reducer;
