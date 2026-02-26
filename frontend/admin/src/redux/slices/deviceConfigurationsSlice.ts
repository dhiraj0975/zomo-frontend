// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import _find from 'lodash/find';

// Utils
import { EMPTY_OBJECT, EMPTY_ARRAY, LIMIT } from '@common/constants/defaults';

interface InitialState {
  deviceConfigurationsList: object | any;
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
  deviceConfigurationsList: getDefaultValues(),
};

const slice = createSlice({
  name: 'Device Configurations',
  initialState,
  reducers: {
    setDeiceConfigurationsList(state, action: PayloadAction<any>) {
      state.deviceConfigurationsList = action.payload;
    },

    setDeiceConfigurationsListRefetch(state, action: PayloadAction<any>) {
      state.deviceConfigurationsList = {
        ...state.deviceConfigurationsList,
        refetch: action.payload,
      };
    },

    setDeiceConfigurationsListActions(state, action: PayloadAction<any>) {
      const { id, fieldName, newValues } = action.payload;
      const updateRecord = _find(state.deviceConfigurationsList?.list, {
        id: id,
      });
      if (updateRecord) {
        updateRecord[fieldName] = newValues;
      }
    },
  },
});

export const {
  setDeiceConfigurationsList,
  setDeiceConfigurationsListRefetch,
  setDeiceConfigurationsListActions,
} = slice.actions;

export default slice.reducer;
