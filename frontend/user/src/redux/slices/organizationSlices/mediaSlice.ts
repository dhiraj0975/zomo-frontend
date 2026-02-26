// Libraries
import { EMPTY_ARRAY, NULL } from '@common/constants/defaults';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface InitialState {
  fitVideoListLoading: boolean;
  fitVideoList: any;
  fitVideoListError: null;
}

const initialState: InitialState = {
  fitVideoListLoading: false,
  fitVideoList: EMPTY_ARRAY,
  fitVideoListError: NULL,
};

const slice = createSlice({
  name: 'media',
  initialState,
  reducers: {
    setFitVideoListLoading(state) {
      state.fitVideoListLoading = true;
    },
    setFitVideoListData(state, action: PayloadAction<any>) {
      state.fitVideoListLoading = false;
      state.fitVideoList = action.payload;
      state.fitVideoListError = NULL;
    },
    setFitVideoListError(state, action: PayloadAction<any>) {
      state.fitVideoListLoading = false;
      state.fitVideoListError = action.payload;
    },
  },
});

export const {
  setFitVideoListLoading,
  setFitVideoListData,
  setFitVideoListError,
} = slice.actions;

export default slice.reducer;
