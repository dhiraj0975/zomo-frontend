// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import _filter from 'lodash/filter';

// Utils
import { EMPTY_OBJECT, EMPTY_ARRAY, LIMIT } from '@common/constants/defaults';

interface InitialState {
  quickLinksList: object | any;
  changeQuickLinksOrderList: any;
  quickLinkFoldersList: object | any;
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
  quickLinksList: getDefaultValues(),
  changeQuickLinksOrderList: { list: EMPTY_ARRAY, refetch: false },
  quickLinkFoldersList: getDefaultValues(),
};

const slice = createSlice({
  name: 'Quick Links',
  initialState,
  reducers: {
    // Quick Links
    setQuickLinksList(state, action: PayloadAction<any>) {
      state.quickLinksList = action.payload;
    },

    setChangeQuickLinksOrderList(state, action: PayloadAction<any>) {
      state.changeQuickLinksOrderList = action.payload;
    },

    setQuickLinksListRefetch(state, action: PayloadAction<any>) {
      state.quickLinksList = {
        ...state.quickLinksList,
        refetch: action.payload,
      };
    },

    setChangeQuickLinksOrderListRefetch(state, action: PayloadAction<any>) {
      state.changeQuickLinksOrderList = {
        ...state.changeQuickLinksOrderList,
        refetch: action.payload,
      };
    },

    setQuickLinksListActions(state, action: PayloadAction<any>) {
      const { id } = action.payload;
      state.quickLinksList = {
        ...state.quickLinksList,
        list: _filter(
          state.quickLinksList?.list,
          (record: any) => record.id !== id
        ),
      };
    },

    // QuickLink Folders
    setQuickLinkFoldersList(state, action: PayloadAction<any>) {
      state.quickLinkFoldersList = action.payload;
    },

    setQuickLinkFoldersListActions(state, action: PayloadAction<any>) {
      const { id } = action.payload;
      state.quickLinkFoldersList = {
        ...state.quickLinkFoldersList,
        list: _filter(
          state.quickLinkFoldersList?.list,
          (record: any) => record.id !== id
        ),
      };
    },
  },
});

export const {
  setQuickLinksList,
  setChangeQuickLinksOrderList,
  setQuickLinksListRefetch,
  setChangeQuickLinksOrderListRefetch,
  setQuickLinksListActions,
  setQuickLinkFoldersList,
  setQuickLinkFoldersListActions,
} = slice.actions;

export default slice.reducer;
