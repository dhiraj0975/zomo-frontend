// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import _filter from 'lodash/filter';
import _find from 'lodash/find';

// Utils
import {
  EMPTY_OBJECT,
  EMPTY_ARRAY,
  LIMIT,
  NULL,
} from '@common/constants/defaults';

interface InitialState {
  biometricsList: object | any;
  activitiesList: object | any;
  healthyHabitList: object | any;
  externalLinksList: object | any;
  recipesList: object | any;
  cardsList: object | any;
  squareList: object | any;
  schedulesList: object | any;
  activityList: object | any;
  weightLossData: object | any;
  errorCodesList: any[];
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
  biometricsList: getDefaultValues(),
  activitiesList: getDefaultValues(),
  healthyHabitList: getDefaultValues(),
  externalLinksList: getDefaultValues(),
  recipesList: getDefaultValues(),
  cardsList: getDefaultValues(),
  squareList: getDefaultValues(),
  schedulesList: getDefaultValues(),
  activityList: getDefaultValues(),
  weightLossData: { ...getDefaultValues(), orgId: NULL },
  errorCodesList: EMPTY_ARRAY,
};

const slice = createSlice({
  name: 'Challenges',
  initialState,
  reducers: {
    // Biometrics
    setBiometricsList(state, action: PayloadAction<any>) {
      state.biometricsList = action.payload;
    },

    setBiometricsListRefetch(state, action: PayloadAction<any>) {
      state.biometricsList = {
        ...state.biometricsList,
        refetch: action.payload,
      };
    },

    setBiometricsListActions(state, action: PayloadAction<any>) {
      const { id } = action.payload;
      state.externalLinksList = {
        ...state.externalLinksList,
        list: _filter(
          state.externalLinksList?.list,
          (record: any) => record.id !== id
        ),
      };
    },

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
      const { id } = action.payload;
      state.externalLinksList = {
        ...state.externalLinksList,
        list: _filter(
          state.externalLinksList?.list,
          (record: any) => record.id !== id
        ),
      };
    },

    // Healthy Habit
    setHealthyHabitList(state, action: PayloadAction<any>) {
      state.healthyHabitList = action.payload;
    },

    setHealthyHabitListRefetch(state, action: PayloadAction<any>) {
      state.healthyHabitList = {
        ...state.healthyHabitList,
        refetch: action.payload,
      };
    },

    setHealthyHabitListActions(state, action: PayloadAction<any>) {
      const { id } = action.payload;
      state.externalLinksList = {
        ...state.externalLinksList,
        list: _filter(
          state.externalLinksList?.list,
          (record: any) => record.id !== id
        ),
      };
    },

    // External Links
    setExternalLinksList(state, action: PayloadAction<any>) {
      state.externalLinksList = action.payload;
    },

    setExternalLinksListRefetch(state, action: PayloadAction<any>) {
      state.externalLinksList = {
        ...state.externalLinksList,
        refetch: action.payload,
      };
    },

    setExternalLinksListActions(state, action: PayloadAction<any>) {
      const { id } = action.payload;
      state.externalLinksList = {
        ...state.externalLinksList,
        list: _filter(
          state.externalLinksList?.list,
          (record: any) => record.id !== id
        ),
      };
    },

    // Recipes
    setRecipesList(state, action: PayloadAction<any>) {
      state.recipesList = action.payload;
    },

    setRecipesListRefetch(state, action: PayloadAction<any>) {
      state.recipesList = {
        ...state.recipesList,
        refetch: action.payload,
      };
    },

    setRecipesListActions(state, action: PayloadAction<any>) {
      const { id } = action.payload;
      state.externalLinksList = {
        ...state.externalLinksList,
        list: _filter(
          state.externalLinksList?.list,
          (record: any) => record.id !== id
        ),
      };
    },

    // Cards
    setCardsList(state, action: PayloadAction<any>) {
      state.cardsList = action.payload;
    },

    setCardsListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.cardsList = {
          ...state.cardsList,
          list: _filter(
            state.cardsList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.cardsList?.list, { id: id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },

    // Square
    setSquareList(state, action: PayloadAction<any>) {
      state.squareList = action.payload;
    },

    setSquareListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.squareList = {
          ...state.squareList,
          list: _filter(
            state.squareList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.squareList?.list, { id: id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },

    // Schedules
    setSchedulesList(state, action: PayloadAction<any>) {
      state.schedulesList = action.payload;
    },

    setSchedulesListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.schedulesList = {
          ...state.schedulesList,
          list: _filter(
            state.schedulesList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.schedulesList?.list, { id: id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },

    // Activity
    setActivityList(state, action: PayloadAction<any>) {
      state.activityList = action.payload;
    },

    setActivityListRefetch(state, action: PayloadAction<any>) {
      state.activityList = {
        ...state.activityList,
        refetch: action.payload,
      };
    },

    setActivityListActions(state, action: PayloadAction<any>) {
      const { id } = action.payload;
      state.activityList = {
        ...state.activityList,
        list: _filter(
          state.activityList?.list,
          (record: any) => record.id !== id
        ),
      };
    },

    // Import Weight Loss Data
    setWeightLossData(state, action: PayloadAction<any>) {
      state.weightLossData = action.payload;
    },

    setErrorCodesList(state, action: PayloadAction<any>) {
      state.errorCodesList = action.payload;
    },

    setWeightLossDataRefetch(state, action: PayloadAction<any>) {
      state.weightLossData = {
        ...state.weightLossData,
        refetch: action.payload,
      };
    },
  },
});

export const {
  setBiometricsList,
  setBiometricsListRefetch,
  setBiometricsListActions,
  setActivitiesList,
  setActivitiesListRefetch,
  setActivitiesListActions,
  setHealthyHabitList,
  setHealthyHabitListRefetch,
  setHealthyHabitListActions,
  setExternalLinksList,
  setExternalLinksListRefetch,
  setExternalLinksListActions,
  setRecipesList,
  setRecipesListRefetch,
  setRecipesListActions,
  setCardsList,
  setCardsListActions,
  setSquareList,
  setSquareListActions,
  setSchedulesList,
  setSchedulesListActions,
  setActivityList,
  setActivityListRefetch,
  setActivityListActions,
  setWeightLossData,
  setErrorCodesList,
  setWeightLossDataRefetch,
} = slice.actions;

export default slice.reducer;
