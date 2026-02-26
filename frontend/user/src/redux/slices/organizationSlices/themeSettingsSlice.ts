// Libraries
import { NULL } from '@common/constants/defaults';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface InitialState {
  themeSettingsLoading: boolean;
  themeSettings: null;
  themeSettingsAssignedByChampion: any;
  themeSettingsError: null;

  dashboardWidget: null;
  dashboardWidgetError: null;
}

const initialState: InitialState = {
  themeSettingsLoading: false,
  themeSettings: NULL,
  themeSettingsAssignedByChampion: NULL,
  themeSettingsError: NULL,

  dashboardWidget: NULL,
  dashboardWidgetError: NULL,
};

const slice = createSlice({
  name: 'themeSettings',
  initialState,
  reducers: {
    // themeSettings
    themeSettingsRequest: (state) => {
      state.themeSettingsLoading = true;
      state.themeSettingsError = NULL;
    },
    themeSettingsSuccess: (state, action: PayloadAction<any>) => {
      state.themeSettingsLoading = false;
      state.themeSettings = action.payload;
      state.themeSettingsError = NULL;
    },
    championThemeSettingsSuccess: (state, action: PayloadAction<any>) => {
      state.themeSettingsLoading = false;
      state.themeSettingsAssignedByChampion = action.payload;
      state.themeSettingsError = NULL;
    },
    themeSettingsError: (state, action: PayloadAction<any>) => {
      state.themeSettingsLoading = false;
      state.themeSettingsError = action.payload;
    },

    setDashboardWidgetSettings: (state, action: PayloadAction<any>) => {
      state.dashboardWidget = action.payload;
    },
  },
});

export const {
  themeSettingsRequest,
  themeSettingsSuccess,
  championThemeSettingsSuccess,
  themeSettingsError,
  setDashboardWidgetSettings,
} = slice.actions;

export default slice.reducer;
