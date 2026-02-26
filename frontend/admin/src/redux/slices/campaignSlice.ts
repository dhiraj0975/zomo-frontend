// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import _filter from 'lodash/filter';
import _find from 'lodash/find';

// Utils
import {
  EMPTY_OBJECT,
  EMPTY_ARRAY,
  NULL,
  LIMIT,
} from '@common/constants/defaults';

interface InitialState {
  campaignsList: object | any;
  rewardsList: object | any;
  insurancePlansList: object | any;
  dueDateTextsList: object | any;
  incentiveReportsList: object | any;
  pointSliderSettingsList: object | any;
  spouseSettingsList: object | any;
  tabSliderSettingsList: object | any;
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
  campaignsList: getDefaultValues(),
  rewardsList: { list: EMPTY_ARRAY, refetch: false, cmpId: NULL },
  insurancePlansList: getDefaultValues(),
  dueDateTextsList: getDefaultValues(),
  incentiveReportsList: getDefaultValues(),
  pointSliderSettingsList: getDefaultValues(),
  spouseSettingsList: getDefaultValues(),
  tabSliderSettingsList: getDefaultValues(),
};

const slice = createSlice({
  name: 'Campaign',
  initialState,
  reducers: {
    // Campaigns
    setCampaignsList(state, action: PayloadAction<any>) {
      state.campaignsList = action.payload;
    },

    setCampaignsListRefetch(state, action: PayloadAction<any>) {
      state.campaignsList = {
        ...state.campaignsList,
        refetch: action.payload,
      };
    },

    setCampaignsListActions(state, action: PayloadAction<any>) {
      const { id } = action.payload;
      state.campaignsList = {
        ...state.campaignsList,
        list: _filter(
          state.campaignsList?.list,
          (record: any) => record.id !== id
        ),
      };
    },

    // Rewards
    setRewardsList(state, action: PayloadAction<any>) {
      state.rewardsList = action.payload;
    },

    setRewardsListRefetch(state, action: PayloadAction<any>) {
      state.rewardsList = {
        ...state.rewardsList,
        refetch: action.payload,
      };
    },

    setRewardsListActions(state, action: PayloadAction<any>) {
      const { id } = action.payload;
      state.rewardsList = {
        ...state.rewardsList,
        list: _filter(
          state.rewardsList?.list,
          (record: any) => record.id !== id
        ),
      };
    },

    // Insurance Plans
    setInsurancePlansList(state, action: PayloadAction<any>) {
      state.insurancePlansList = action.payload;
    },

    setInsurancePlansListRefetch(state, action: PayloadAction<any>) {
      state.insurancePlansList = {
        ...state.insurancePlansList,
        refetch: action.payload,
      };
    },

    setInsurancePlansListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.insurancePlansList = {
          ...state.insurancePlansList,
          list: _filter(
            state.insurancePlansList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.insurancePlansList?.list, {
          id: id,
        });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },

    // Due Date Texts
    setDueDateTextsList(state, action: PayloadAction<any>) {
      state.dueDateTextsList = action.payload;
    },

    setDueDateTextsListActions(state, action: PayloadAction<any>) {
      const { id, newValues } = action.payload;
      const updateRecord = _find(state.dueDateTextsList?.list, { id: id });
      if (updateRecord) {
        updateRecord['due_date_text'] = newValues;
      }
    },

    // Incentive Reports
    setIncentiveReportsList(state, action: PayloadAction<any>) {
      state.incentiveReportsList = action.payload;
    },

    setIncentiveReportsListActions(state, action: PayloadAction<any>) {
      const { id, fieldName, newValues } = action.payload;
      const updateRecord = _find(state.incentiveReportsList?.list, { id: id });
      if (updateRecord) {
        updateRecord[fieldName] = newValues;
      }
    },

    // Point Slider Settings
    setPointSliderSettingsList(state, action: PayloadAction<any>) {
      state.pointSliderSettingsList = action.payload;
    },

    setPointSliderSettingsListActions(state, action: PayloadAction<any>) {
      const { id, newValues } = action.payload;
      const updateRecord = _find(state.pointSliderSettingsList?.list, {
        id: id,
      });
      if (updateRecord) {
        updateRecord['slidersettings']['hide'] = newValues;
      }
    },

    // Spouse Settings
    setSpouseSettingsList(state, action: PayloadAction<any>) {
      state.spouseSettingsList = action.payload;
    },

    setSpouseSettingsListActions(state, action: PayloadAction<any>) {
      const { id, newValues } = action.payload;
      const updateRecord = _find(state.spouseSettingsList?.list, {
        id: id,
      });
      if (updateRecord) {
        updateRecord['spousesettings']['hide'] = newValues;
      }
    },

    // Tab Slider Settings
    setTabSliderSettingsList(state, action: PayloadAction<any>) {
      state.tabSliderSettingsList = action.payload;
    },

    setTabSliderSettingsListActions(state, action: PayloadAction<any>) {
      const { id, fieldName, newValues } = action.payload;
      const updateRecord = _find(state.tabSliderSettingsList?.list, {
        id: id,
      });
      if (updateRecord) {
        updateRecord['slidersettings'][fieldName] = newValues;
      }
    },
  },
});

export const {
  setCampaignsList,
  setCampaignsListRefetch,
  setCampaignsListActions,
  setRewardsList,
  setRewardsListRefetch,
  setRewardsListActions,
  setInsurancePlansList,
  setInsurancePlansListRefetch,
  setInsurancePlansListActions,
  setDueDateTextsList,
  setDueDateTextsListActions,
  setIncentiveReportsList,
  setIncentiveReportsListActions,
  setPointSliderSettingsList,
  setPointSliderSettingsListActions,
  setSpouseSettingsList,
  setSpouseSettingsListActions,
  setTabSliderSettingsList,
  setTabSliderSettingsListActions,
} = slice.actions;

export default slice.reducer;
