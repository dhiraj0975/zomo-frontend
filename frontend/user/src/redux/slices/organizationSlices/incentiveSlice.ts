// Libraries
import { EMPTY_ARRAY, EMPTY_OBJECT, LIMIT } from '@common/constants/defaults';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface InitialState {
  customPointList: object | any;
  usersList: any[];
  campaignsList: any[];
  importedPointList: object | any;
  importedCustomPointList: object | any;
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
  customPointList: getDefaultValues(),
  importedPointList: getDefaultValues(),
  importedCustomPointList: getDefaultValues(),
  usersList: EMPTY_ARRAY,
  campaignsList: EMPTY_ARRAY,
};

const slice = createSlice({
  name: 'incentive',
  initialState,
  reducers: {
    setCustomPointPaginate(state, action: PayloadAction<any>) {
      state.customPointList = action.payload;
    },

    setCustomPointPaginateRefetch(state, action: PayloadAction<any>) {
      state.customPointList = {
        ...state.customPointList,
        refetch: action.payload,
      };
    },

    setImportedCustomPointPaginate(state, action: PayloadAction<any>) {
      state.importedCustomPointList = action.payload;
    },

    setImportedPointPaginate(state, action: PayloadAction<any>) {
      state.importedPointList = action.payload;
    },

    setImportedPointPaginateRefetch(state, action: PayloadAction<any>) {
      state.importedPointList = {
        ...state.importedPointList,
        refetch: action.payload,
      };
    },

    setCampaignUsersList(state, action: PayloadAction<any>) {
      state.usersList = action.payload;
    },

    setCampaignList(state, action: PayloadAction<any>) {
      state.campaignsList = action.payload;
    },
  },
});

export const {
  setCustomPointPaginate,
  setCustomPointPaginateRefetch,
  setImportedPointPaginate,
  setImportedPointPaginateRefetch,
  setImportedCustomPointPaginate,
  setCampaignUsersList,
  setCampaignList,
} = slice.actions;

export default slice.reducer;
