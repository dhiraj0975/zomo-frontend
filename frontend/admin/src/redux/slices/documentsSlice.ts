// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Utils
import { EMPTY_OBJECT, EMPTY_ARRAY, LIMIT } from '@common/constants/defaults';

interface InitialState {
  internalDocumentsList: object | any;
  publicDocumentsList: object | any;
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
  filters: false,
  refetch: false,
});

const initialState: InitialState = {
  internalDocumentsList: getDefaultValues(),
  publicDocumentsList: getDefaultValues(),
};

const slice = createSlice({
  name: 'Document Links',
  initialState,
  reducers: {
    setInternalDocumentsList(state, action: PayloadAction<any>) {
      state.internalDocumentsList = action.payload;
    },

    setInternalDocumentsListRefetch(state, action: PayloadAction<any>) {
      state.internalDocumentsList = {
        ...state.internalDocumentsList,
        refetch: action.payload,
      };
    },

    setPublicDocumentsList(state, action: PayloadAction<any>) {
      state.publicDocumentsList = action.payload;
    },

    setPublicDocumentsListRefetch(state, action: PayloadAction<any>) {
      state.publicDocumentsList = {
        ...state.publicDocumentsList,
        refetch: action.payload,
      };
    },
  },
});

export const {
  setInternalDocumentsList,
  setInternalDocumentsListRefetch,
  setPublicDocumentsList,
  setPublicDocumentsListRefetch,
} = slice.actions;

export default slice.reducer;
