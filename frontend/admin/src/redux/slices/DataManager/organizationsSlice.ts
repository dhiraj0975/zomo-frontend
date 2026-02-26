// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Utils
import {
  EMPTY_OBJECT,
  EMPTY_ARRAY,
  NULL,
  LIMIT,
} from '@common/constants/defaults';

interface InitialState {
  organizationsList: object | any;
  usersList: object | any;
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
  organizationsList: getDefaultValues(),
  usersList: { ...getDefaultValues(), orgId: NULL },
};

const slice = createSlice({
  name: 'Organizations',
  initialState,
  reducers: {
    // Organizations
    setOrganizationsList(state, action: PayloadAction<any>) {
      state.organizationsList = action.payload;
    },

    // Users
    setUsersList(state, action: PayloadAction<any>) {
      state.usersList = action.payload;
    },

    setOrgWiseUsersListRefetch(state, action: PayloadAction<any>) {
      state.usersList = {
        ...state.usersList,
        refetch: action.payload,
      };
    },
  },
});

export const {
  setOrganizationsList,
  setUsersList,
  setOrgWiseUsersListRefetch,
} = slice.actions;

export default slice.reducer;
