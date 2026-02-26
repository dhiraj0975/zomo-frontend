// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import _filter from 'lodash/filter';
import _find from 'lodash/find';

// Utils
import { EMPTY_OBJECT, EMPTY_ARRAY, LIMIT } from '@common/constants/defaults';

interface InitialState {
  languagesList: object | any;
  changeLanguagesOrderList: any;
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
  languagesList: getDefaultValues(),
  changeLanguagesOrderList: { list: EMPTY_ARRAY, refetch: false },
};

const slice = createSlice({
  name: 'Languages',
  initialState,
  reducers: {
    // Languages
    setLanguagesList(state, action: PayloadAction<any>) {
      state.languagesList = action.payload;
    },

    setChangeLanguagesOrderList(state, action: PayloadAction<any>) {
      state.changeLanguagesOrderList = action.payload;
    },

    setLanguagesListRefetch(state, action: PayloadAction<any>) {
      state.languagesList = {
        ...state.languagesList,
        refetch: action.payload,
      };
    },

    setChangeLanguagesOrderListRefetch(state, action: PayloadAction<any>) {
      state.changeLanguagesOrderList = {
        ...state.changeLanguagesOrderList,
        refetch: action.payload,
      };
    },

    setLanguagesListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.languagesList = {
          ...state.languagesList,
          list: _filter(
            state.languagesList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.languagesList?.list, { id: id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },
  },
});

export const {
  setLanguagesList,
  setChangeLanguagesOrderList,
  setLanguagesListRefetch,
  setChangeLanguagesOrderListRefetch,
  setLanguagesListActions,
} = slice.actions;

export default slice.reducer;
