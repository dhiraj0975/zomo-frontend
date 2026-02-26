// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import _filter from 'lodash/filter';
import _find from 'lodash/find';

// Utils
import { EMPTY_OBJECT, EMPTY_ARRAY, LIMIT } from '@common/constants/defaults';

interface InitialState {
  emailConfiguresList: object | any;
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
  emailConfiguresList: getDefaultValues(),
};

const slice = createSlice({
  name: 'Communication',
  initialState,
  reducers: {
    // Email Configures
    setEmailConfiguresList(state, action: PayloadAction<any>) {
      state.emailConfiguresList = action.payload;
    },

    setEmailConfiguresListRefetch(state, action: PayloadAction<any>) {
      state.emailConfiguresList = {
        ...state.emailConfiguresList,
        refetch: action.payload,
      };
    },

    setEmailConfiguresListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.emailConfiguresList = {
          ...state.emailConfiguresList,
          list: _filter(
            state.emailConfiguresList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.emailConfiguresList?.list, {
          id: id,
        });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },
  },
});

export const {
  setEmailConfiguresList,
  setEmailConfiguresListRefetch,
  setEmailConfiguresListActions,
} = slice.actions;

export default slice.reducer;
