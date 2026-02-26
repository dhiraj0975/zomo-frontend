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
  organizationsList: object | any;
  departmentsList: object | any;
  locationsList: object | any;
  documentsList: object | any;
  bannedWordsList: object | any;
  upcomingActivitiesList: object | any;
  quickLinksList: object | any;
  changeQuickLinksOrderList: any;
  quickLinkFoldersList: object | any;
  assignChampionsList: object | any;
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
  departmentsList: { ...getDefaultValues(), orgId: NULL },
  locationsList: { ...getDefaultValues(), orgId: NULL },
  documentsList: { ...getDefaultValues(), orgId: NULL },
  bannedWordsList: getDefaultValues(),
  upcomingActivitiesList: { ...getDefaultValues(), orgId: NULL },
  quickLinksList: { ...getDefaultValues(), orgId: NULL },
  changeQuickLinksOrderList: { list: EMPTY_ARRAY, refetch: false, orgId: NULL },
  quickLinkFoldersList: { ...getDefaultValues(), orgId: NULL },
  assignChampionsList: {
    list: EMPTY_ARRAY,
    filters: false,
    refetch: false,
    orgId: NULL,
  },
};

const slice = createSlice({
  name: 'Organizations',
  initialState,
  reducers: {
    // Organizations
    setOrganizationsList(state, action: PayloadAction<any>) {
      state.organizationsList = action.payload;
    },

    setOrganizationsListRefetch(state, action: PayloadAction<any>) {
      state.organizationsList = {
        ...state.organizationsList,
        refetch: action.payload,
      };
    },

    setOrganizationsListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      const targetOrg = _find(state.organizationsList?.list, { id });
      if (!targetOrg) return;
      switch (actionName) {
        case 'automatic_report_password':
          if (targetOrg) {
            if (targetOrg['company_meta']) {
              targetOrg['company_meta'][fieldName] = newValues;
            }
          }
          break;
        case 'delete':
          state.organizationsList = {
            ...state.organizationsList,
            list: _filter(
              state.organizationsList?.list,
              (record: any) => record.id !== id
            ),
          };
          break;
        case 'my_plan_order':
          if (targetOrg) {
            if (targetOrg['company_setting']) {
              targetOrg['company_setting'][fieldName] = newValues;
            }
          }
          break;
        default:
          targetOrg[fieldName] = newValues;
          break;
      }
    },

    // Departments
    setDepartmentsList(state, action: PayloadAction<any>) {
      state.departmentsList = action.payload;
    },

    setDepartmentsListRefetch(state, action: PayloadAction<any>) {
      state.departmentsList = {
        ...state.departmentsList,
        refetch: action.payload,
      };
    },

    setDepartmentsListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.departmentsList = {
          ...state.departmentsList,
          list: _filter(
            state.departmentsList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.departmentsList?.list, { id: id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },

    // Locations
    setLocationsList(state, action: PayloadAction<any>) {
      state.locationsList = action.payload;
    },

    setLocationsListRefetch(state, action: PayloadAction<any>) {
      state.locationsList = {
        ...state.locationsList,
        refetch: action.payload,
      };
    },

    setLocationsListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.locationsList = {
          ...state.locationsList,
          list: _filter(
            state.locationsList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.locationsList?.list, { id: id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },

    // Documents
    setDocumentsList(state, action: PayloadAction<any>) {
      state.documentsList = action.payload;
    },

    setDocumentsListRefetch(state, action: PayloadAction<any>) {
      state.documentsList = {
        ...state.documentsList,
        refetch: action.payload,
      };
    },

    setDocumentsListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.documentsList = {
          ...state.documentsList,
          list: _filter(
            state.documentsList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.documentsList?.list, { id: id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },

    // Banned Words
    setBannedWordsList(state, action: PayloadAction<any>) {
      state.bannedWordsList = action.payload;
    },

    setBannedWordsListRefetch(state, action: PayloadAction<any>) {
      state.bannedWordsList = {
        ...state.bannedWordsList,
        refetch: action.payload,
      };
    },

    setBannedWordsListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.bannedWordsList = {
          ...state.bannedWordsList,
          list: _filter(
            state.bannedWordsList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.bannedWordsList?.list, { id: id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },

    // Upcoming Activities
    setUpcomingActivitiesList(state, action: PayloadAction<any>) {
      state.upcomingActivitiesList = action.payload;
    },

    setUpcomingActivitiesListRefetch(state, action: PayloadAction<any>) {
      state.upcomingActivitiesList = {
        ...state.upcomingActivitiesList,
        refetch: action.payload,
      };
    },

    setUpcomingActivitiesListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.upcomingActivitiesList = {
          ...state.upcomingActivitiesList,
          list: _filter(
            state.upcomingActivitiesList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.upcomingActivitiesList?.list, {
          id: id,
        });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },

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

    // Assign Champions
    setAssignChampionsList(state, action: PayloadAction<any>) {
      state.assignChampionsList = action.payload;
    },

    setAssignChampionsListActions(state, action: PayloadAction<any>) {
      const { id } = action.payload;
      state.assignChampionsList = {
        ...state.assignChampionsList,
        list: _filter(
          state.assignChampionsList?.list,
          (record: any) => record.user_id !== id
        ),
      };
    },
  },
});

export const {
  setOrganizationsList,
  setOrganizationsListRefetch,
  setOrganizationsListActions,
  setDepartmentsList,
  setDepartmentsListRefetch,
  setDepartmentsListActions,
  setLocationsList,
  setLocationsListRefetch,
  setLocationsListActions,
  setDocumentsList,
  setDocumentsListRefetch,
  setDocumentsListActions,
  setBannedWordsList,
  setBannedWordsListRefetch,
  setBannedWordsListActions,
  setUpcomingActivitiesList,
  setUpcomingActivitiesListRefetch,
  setUpcomingActivitiesListActions,
  setQuickLinksList,
  setChangeQuickLinksOrderList,
  setQuickLinksListRefetch,
  setChangeQuickLinksOrderListRefetch,
  setQuickLinksListActions,
  setQuickLinkFoldersList,
  setQuickLinkFoldersListActions,
  setAssignChampionsList,
  setAssignChampionsListActions,
} = slice.actions;

export default slice.reducer;
