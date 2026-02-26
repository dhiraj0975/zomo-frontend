// Libraries
import { EMPTY_ARRAY, NULL } from '@common/constants/defaults';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface InitialState {
  documentListLoading: boolean;
  documentListData: any;
  documentListError: null;

  quicklinkDocumentList: any;
}

const initialState: InitialState = {
  documentListLoading: false,
  documentListData: EMPTY_ARRAY,
  documentListError: NULL,

  quicklinkDocumentList: EMPTY_ARRAY,
};

const slice = createSlice({
  name: 'document',
  initialState,
  reducers: {
    setDocumentListLoading(state) {
      state.documentListLoading = true;
    },
    setDocumentListData(state, action: PayloadAction<any>) {
      state.documentListLoading = false;
      state.documentListData = action.payload;
      state.documentListError = NULL;
    },
    setDocumentListError(state, action: PayloadAction<any>) {
      state.documentListLoading = false;
      state.documentListError = action.payload;
    },

    setQuicklinkDocumentList(state, action: PayloadAction<any>) {
      state.quicklinkDocumentList = action.payload;
    },
  },
});

export const {
  setDocumentListLoading,
  setDocumentListData,
  setDocumentListError,
  setQuicklinkDocumentList,
} = slice.actions;

export default slice.reducer;
