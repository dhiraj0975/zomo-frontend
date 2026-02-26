// Libraries
import { EMPTY_ARRAY, EMPTY_OBJECT, LIMIT } from '@common/constants/defaults';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface InitialState {
  usersList: object | any;
  userLists: any;
  customCensusFieldsList: object | any;
  importedUsersHistoryList: object | any;
  championAssignedList: any;
  championUsersList: any;
  championReportSettings: object | any;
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
  usersList: getDefaultValues(),
  userLists: EMPTY_ARRAY,
  customCensusFieldsList: getDefaultValues(),
  importedUsersHistoryList: getDefaultValues(),
  championAssignedList: getDefaultValues(),
  championUsersList: EMPTY_ARRAY,
  championReportSettings: {
    reportSettingData: EMPTY_ARRAY,
    incentiveReportType: EMPTY_ARRAY,
    selectedReportSettingData: EMPTY_ARRAY,
    selectedIncentiveReportType: EMPTY_ARRAY,
    allowData: 0,
    refetch: false,
  },
};

const slice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUsersList(state, action: PayloadAction<any>) {
      state.usersList = action.payload;
    },

    setUsersListRefetch(state, action: PayloadAction<any>) {
      state.usersList = {
        ...state.usersList,
        refetch: action.payload,
      };
    },

    setCustomCensusFieldList(state, action: PayloadAction<any>) {
      state.customCensusFieldsList = action.payload;
    },

    setCustomCensusFieldListRefetch(state, action: PayloadAction<any>) {
      state.customCensusFieldsList = {
        ...state.customCensusFieldsList,
        refetch: action.payload,
      };
    },
    setImportedUsersHistoryList(state, action: PayloadAction<any>) {
      state.importedUsersHistoryList = action.payload;
    },

    setImportedUsersHistoryListRefetch(state, action: PayloadAction<any>) {
      state.importedUsersHistoryList = {
        ...state.importedUsersHistoryList,
        refetch: action.payload,
      };
    },
    setUserLists(state, action: PayloadAction<any>) {
      state.userLists = action.payload;
    },

    setChampionAssignedList(state, action: PayloadAction<any>) {
      state.championAssignedList = action.payload;
    },
    setChampionAssignedListRefetch(state, action: PayloadAction<any>) {
      state.championAssignedList = {
        ...state.championAssignedList,
        refetch: action.payload,
      };
    },
    setChampionUserList(state, action: PayloadAction<any>) {
      state.championUsersList = action.payload;
    },
    setChampionReportSettings(state, action: PayloadAction<any>) {
      state.championReportSettings = action.payload;
    },
    setChampionReportSettingsRefetch(state, action: PayloadAction<any>) {
      state.championReportSettings = {
        ...state.championReportSettings,
        refetch: action.payload,
      };
    },
  },
});

export const {
  setUsersList,
  setUsersListRefetch,
  setUserLists,
  setCustomCensusFieldList,
  setCustomCensusFieldListRefetch,
  setImportedUsersHistoryList,
  setImportedUsersHistoryListRefetch,
  setChampionAssignedList,
  setChampionAssignedListRefetch,
  setChampionUserList,
  setChampionReportSettings,
  setChampionReportSettingsRefetch,
} = slice.actions;

export default slice.reducer;
