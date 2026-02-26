// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import _filter from 'lodash/filter';

// Utils
import {
  EMPTY_OBJECT,
  EMPTY_ARRAY,
  NULL,
  LIMIT,
} from '@common/constants/defaults';

interface InitialState {
  diseasesList: object | any;
  standardsCareList: object | any;
  diseasesFormsList: object | any;
  changeDiseasesOrderList: any;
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
  diseasesList: getDefaultValues(),
  standardsCareList: { ...getDefaultValues(), dxId: NULL },
  diseasesFormsList: getDefaultValues(),
  changeDiseasesOrderList: { list: EMPTY_ARRAY, refetch: false },
};

const slice = createSlice({
  name: 'Disease Management',
  initialState,
  reducers: {
    // Diseases
    setDiseasesList(state, action: PayloadAction<any>) {
      state.diseasesList = action.payload;
    },

    setChangeDiseasesOrderList(state, action: PayloadAction<any>) {
      state.changeDiseasesOrderList = action.payload;
    },

    setDiseasesListRefetch(state, action: PayloadAction<any>) {
      state.diseasesList = {
        ...state.diseasesList,
        refetch: action.payload,
      };
    },

    setChangeDiseasesOrderListRefetch(state, action: PayloadAction<any>) {
      state.changeDiseasesOrderList = {
        ...state.changeDiseasesOrderList,
        refetch: action.payload,
      };
    },

    setDiseasesListActions(state, action: PayloadAction<any>) {
      const { id } = action.payload;
      state.diseasesList = {
        ...state.diseasesList,
        list: _filter(
          state.diseasesList?.list,
          (record: any) => record.id !== id
        ),
      };
    },

    // Standards of Care
    setStandardsCareList(state, action: PayloadAction<any>) {
      state.standardsCareList = action.payload;
    },

    setStandardsCareListRefetch(state, action: PayloadAction<any>) {
      state.standardsCareList = {
        ...state.standardsCareList,
        refetch: action.payload,
      };
    },

    setStandardsCareListActions(state, action: PayloadAction<any>) {
      const { id } = action.payload;
      state.standardsCareList = {
        ...state.standardsCareList,
        list: _filter(
          state.standardsCareList?.list,
          (record: any) => record.id !== id
        ),
      };
    },

    // Diseases Forms
    setDiseasesFormsList(state, action: PayloadAction<any>) {
      state.diseasesFormsList = action.payload;
    },

    setDiseasesFormsListRefetch(state, action: PayloadAction<any>) {
      state.diseasesFormsList = {
        ...state.diseasesFormsList,
        refetch: action.payload,
      };
    },
  },
});

export const {
  setDiseasesList,
  setChangeDiseasesOrderList,
  setDiseasesListRefetch,
  setChangeDiseasesOrderListRefetch,
  setDiseasesListActions,
  setStandardsCareList,
  setStandardsCareListRefetch,
  setStandardsCareListActions,
  setDiseasesFormsList,
  setDiseasesFormsListRefetch,
} = slice.actions;

export default slice.reducer;
