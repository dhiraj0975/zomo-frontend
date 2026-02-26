// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _find from 'lodash/find';

// Utils
import { EMPTY_OBJECT, EMPTY_ARRAY, LIMIT } from '@common/constants/defaults';

interface InitialState {
  activitiesList: object | any;
  categoriesList: object | any;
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
  activitiesList: getDefaultValues(),
  categoriesList: getDefaultValues(),
};

const slice = createSlice({
  name: 'Activities',
  initialState,
  reducers: {
    // Activities
    setActivitiesList(state, action: PayloadAction<any>) {
      state.activitiesList = action.payload;
    },

    setActivitiesListRefetch(state, action: PayloadAction<any>) {
      state.activitiesList = {
        ...state.activitiesList,
        refetch: action.payload,
      };
    },

    setActivitiesListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.activitiesList = {
          ...state.activitiesList,
          list: _filter(
            state.activitiesList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.activitiesList?.list, { id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },

    // Categories
    setCategoriesList(state, action: PayloadAction<any>) {
      state.categoriesList = action.payload;
    },

    setCategoriesListRefetch(state, action: PayloadAction<any>) {
      state.categoriesList = {
        ...state.categoriesList,
        refetch: action.payload,
      };
    },

    setCategoriesListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.categoriesList = {
          ...state.categoriesList,
          list: _filter(
            state.categoriesList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.categoriesList?.list, { id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },
  },
});

export const {
  setActivitiesList,
  setActivitiesListRefetch,
  setActivitiesListActions,
  setCategoriesList,
  setCategoriesListRefetch,
  setCategoriesListActions,
} = slice.actions;

export default slice.reducer;
