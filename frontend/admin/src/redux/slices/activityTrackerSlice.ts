// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _find from 'lodash/find';

// Utils
import { EMPTY_OBJECT, EMPTY_ARRAY, LIMIT } from '@common/constants/defaults';

interface InitialState {
  activitiesList: object | any;
  formsList: object | any;
  reviewList: object | any;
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
  formsList: getDefaultValues(),
  reviewList: getDefaultValues(),
};

const slice = createSlice({
  name: 'Activity Tracker',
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
      const { id, fieldName, newValues } = action.payload;
      const updateRecord = _find(state.activitiesList?.list, { id: id });
      if (updateRecord) {
        updateRecord[fieldName] = newValues;
      }
    },

    // Forms
    setFormsList(state, action: PayloadAction<any>) {
      state.formsList = action.payload;
    },

    setFormsListRefetch(state, action: PayloadAction<any>) {
      state.formsList = {
        ...state.formsList,
        refetch: action.payload,
      };
    },

    setFormsListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.formsList = {
          ...state.formsList,
          list: _filter(
            state.formsList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.formsList?.list, { id: id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },

    // Review
    setReviewList(state, action: PayloadAction<any>) {
      state.reviewList = action.payload;
    },

    setReviewListRefetch(state, action: PayloadAction<any>) {
      state.reviewList = {
        ...state.reviewList,
        refetch: action.payload,
      };
    },

    setReviewListActions(state, action: PayloadAction<any>) {
      const { id, fieldName, newValues } = action.payload;
      const updateRecord = _find(state.reviewList?.list, { id: id });
      if (updateRecord) {
        updateRecord[fieldName] = newValues;
      }
    },
  },
});

export const {
  setActivitiesList,
  setActivitiesListRefetch,
  setActivitiesListActions,
  setFormsList,
  setFormsListRefetch,
  setFormsListActions,
  setReviewList,
  setReviewListRefetch,
  setReviewListActions,
} = slice.actions;

export default slice.reducer;
