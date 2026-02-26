// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Redux
import { dispatch } from '@/redux/store';
import { QueryFnType } from '@/api';
import { EMPTY_ARRAY, EMPTY_OBJECT } from '@common/constants/defaults';

interface InitialState {
  // Emotional Dashboard
  emotionalcategoryLoading?: boolean;
  emotionalcategoryData?: any;
  emotionalcategoryError?: any;
}

const initialState: InitialState = {
  // Emotional Dashboard
  emotionalcategoryLoading: false,
  emotionalcategoryData: EMPTY_ARRAY,
  emotionalcategoryError: EMPTY_OBJECT,
};

const slice = createSlice({
  name: 'HealthData',
  initialState,
  reducers: {
    // Emotional Dashboard reducers
    setEmotionalcategoryLoading: (state) => {
      state.emotionalcategoryLoading = true;
      state.emotionalcategoryError = EMPTY_OBJECT;
    },
    setEmotionalcategoryData: (state, action: PayloadAction<any>) => {
      state.emotionalcategoryData = action.payload;
      state.emotionalcategoryLoading = false;
      state.emotionalcategoryError = EMPTY_OBJECT;
    },
    setEmotionalcategoryError: (state, action: PayloadAction<any>) => {
      state.emotionalcategoryError = action.payload;
      state.emotionalcategoryLoading = false;
    },
  },
});

export default slice.reducer;

export const fetchEmotionalcategoryList = (
  getListQuery: QueryFnType,
  org_id: any
) => {
  return async () => {
    dispatch(slice.actions.setEmotionalcategoryLoading());
    try {
      const response = await getListQuery(
        '/emotional-wellbeing/category/list',
        {
          org_id: org_id,
        }
      );
      const { success, data } = response?.data;
      if (success === 1) {
        dispatch(slice.actions.setEmotionalcategoryData(data || EMPTY_ARRAY));
      } else {
        dispatch(slice.actions.setEmotionalcategoryError(response?.data));
      }
    } catch (error) {
      dispatch(slice.actions.setEmotionalcategoryError(error));
    }
  };
};
