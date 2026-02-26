// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Redux
import { dispatch } from '@/redux/store';
import _findIndex from 'lodash/findIndex';
import { EMPTY_ARRAY, EMPTY_OBJECT } from '@common/constants/defaults';

interface InitialState {
  mediaCategoryList: any[];
  mediaCategoryListLoading: boolean;
  mediaCategoryListError: any;
}

const initialState: InitialState = {
  mediaCategoryList: EMPTY_ARRAY,
  mediaCategoryListLoading: false,
  mediaCategoryListError: null,
};

const slice = createSlice({
  name: 'Fitness Video',
  initialState,
  reducers: {
    setMediaCategoryListLoading: (state) => {
      state.mediaCategoryListLoading = true;
    },

    setMediaCategoryListData: (state, action: PayloadAction<any>) => {
      state.mediaCategoryList = action.payload;
      state.mediaCategoryListLoading = false;
      state.mediaCategoryListError = null;
    },
    setMediaCategoryListError: (state, action: PayloadAction<any>) => {
      state.mediaCategoryListError = action.payload;
      state.mediaCategoryListLoading = false;
    },
  },
});

export const {
  setMediaCategoryListLoading,
  setMediaCategoryListData,
  setMediaCategoryListError,
} = slice.actions;

export default slice.reducer;

// media category list
export const fetchMediaCategoryList = (getListQuery: any, props: any) => {
  return async () => {
    dispatch(slice.actions.setMediaCategoryListLoading());
    try {
      const response = await getListQuery('/media-fitness/category/list', {
        ...props,
      });
      const { success, data } = response?.data;
      if (success === 1) {
        dispatch(slice.actions.setMediaCategoryListData(data || EMPTY_ARRAY));
      } else {
        dispatch(slice.actions.setMediaCategoryListError(response?.data));
      }
    } catch (error) {
      dispatch(slice.actions.setMediaCategoryListError(error));
    }
  };
};
