// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Utils
import {
  EMPTY_OBJECT,
  EMPTY_ARRAY,
  LIMIT,
  NULL,
} from '@common/constants/defaults';

interface InitialState {
  usersList: object | any;
  organizationsList: object | any;
  orgSpecificUserList: object | any;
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
  usersList: getDefaultValues(),
  organizationsList: getDefaultValues(),
  orgSpecificUserList: { ...getDefaultValues(), orgId: NULL },
};

const slice = createSlice({
  name: 'Users',
  initialState,
  reducers: {
    // Users
    setUsersList(state, action: PayloadAction<any>) {
      state.usersList = action.payload;
    },

    setUsersListRefetch(state, action: PayloadAction<any>) {
      state.usersList = {
        ...state.usersList,
        refetch: action.payload,
      };
    },

    // Organizations
    setOrganizationsList(state, action: PayloadAction<any>) {
      state.organizationsList = action.payload;
    },

    setOrgSpecificUserList(state, action: PayloadAction<any>) {
      state.orgSpecificUserList = action.payload;
    },

    setOrgSpecificUserListRefetch(state, action: PayloadAction<any>) {
      state.orgSpecificUserList = {
        ...state.orgSpecificUserList,
        refetch: action.payload,
      };
    },
  },
});

export const {
  setUsersList,
  setUsersListRefetch,
  setOrganizationsList,
  setOrgSpecificUserList,
  setOrgSpecificUserListRefetch,
} = slice.actions;

export default slice.reducer;
