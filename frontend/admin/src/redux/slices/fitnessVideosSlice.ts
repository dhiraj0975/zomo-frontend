// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import _find from 'lodash/find';

// Utils
import { EMPTY_OBJECT, EMPTY_ARRAY, LIMIT } from '@common/constants/defaults';

interface InitialState {
  videoSettingsList: object | any;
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
});

const initialState: InitialState = {
  videoSettingsList: getDefaultValues(),
};

const slice = createSlice({
  name: 'Fitness Videos',
  initialState,
  reducers: {
    setVideoSettingsList(state, action: PayloadAction<any>) {
      state.videoSettingsList = action.payload;
    },

    setVideoSettingsListActions(state, action: PayloadAction<any>) {
      const { id, fieldName, newValues } = action.payload;
      const updateRecord = _find(state.videoSettingsList?.list, { id: id });
      if (updateRecord) {
        if (updateRecord['company_settings']) {
          updateRecord['company_settings'][fieldName] = newValues;
        }
      }
    },
  },
});

export const { setVideoSettingsList, setVideoSettingsListActions } =
  slice.actions;

export default slice.reducer;
