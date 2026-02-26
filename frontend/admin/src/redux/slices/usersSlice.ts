// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import _filter from 'lodash/filter';
import _find from 'lodash/find';

// Utils
import {
  EMPTY_OBJECT,
  EMPTY_ARRAY,
  NULL,
  LIMIT,
} from '@common/constants/defaults';

interface InitialState {
  usersList: object | any;
  rolesList: object | any;
  importRequestList: object | any;
  modulesList: object | any;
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
  rolesList: getDefaultValues(),
  importRequestList: getDefaultValues(),
  modulesList: { list: EMPTY_ARRAY, roleId: NULL },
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

    setUsersListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.usersList = {
          ...state.usersList,
          list: _filter(
            state.usersList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.usersList?.list, { id: id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },

    // Roles
    setRolesList(state, action: PayloadAction<any>) {
      state.rolesList = action.payload;
    },

    setRolesListRefetch(state, action: PayloadAction<any>) {
      state.rolesList = {
        ...state.rolesList,
        refetch: action.payload,
      };
    },

    setRolesListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.rolesList = {
          ...state.rolesList,
          list: _filter(
            state.rolesList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.rolesList?.list, { id: id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },

    // Import Request
    setImportRequestList(state, action: PayloadAction<any>) {
      state.importRequestList = action.payload;
    },

    // Modules
    setModulesList(state, action: PayloadAction<any>) {
      state.modulesList = action.payload;
    },
  },
});

export const {
  setUsersList,
  setUsersListRefetch,
  setUsersListActions,
  setRolesList,
  setRolesListRefetch,
  setRolesListActions,
  setImportRequestList,
  setModulesList,
} = slice.actions;

export default slice.reducer;
