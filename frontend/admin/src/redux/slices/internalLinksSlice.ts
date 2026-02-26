// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import _filter from 'lodash/filter';
import _find from 'lodash/find';

// Utils
import { EMPTY_OBJECT, EMPTY_ARRAY, LIMIT } from '@common/constants/defaults';

interface InitialState {
  interLinks: object | any;
}

const getDefaultValues = () => ({
  list: EMPTY_ARRAY,
  paginate: {
    page: 1,
    pages: 0,
    limit: LIMIT,
    total: 0,
  },
  sorting: EMPTY_OBJECT,
  refetch: false,
});

const initialState: InitialState = {
  interLinks: getDefaultValues(),
};

const slice = createSlice({
  name: 'Internal Links',
  initialState,
  reducers: {
    setInterLinksList(state, action: PayloadAction<any>) {
      state.interLinks = action.payload;
    },

    setInterLinksListRefetch(state, action: PayloadAction<any>) {
      state.interLinks = {
        ...state.interLinks,
        refetch: action.payload,
      };
    },

    setInterLinksListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.interLinks = {
          ...state.interLinks,
          list: _filter(
            state.interLinks?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.interLinks?.list, { id: id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },
  },
});

export default slice.reducer;

export const {
  setInterLinksList,
  setInterLinksListRefetch,
  setInterLinksListActions,
} = slice.actions;
