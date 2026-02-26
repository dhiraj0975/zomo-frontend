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
  plansList: object | any;
  blocksList: object | any;
  changeBlocksOrderList: any;
  activitiesList: object | any;
  changeActivitiesOrderList: any;
  businessRulesList: object | any;
  organizationsList: object | any;
  addAssignPlanList: object | any;
  assignPlansList: object | any;
  assignBusinessRulesList: object | any;
  defaultDescriptionsList: object | any;
  approvalActivitiesList: object | any;
  completionsList: object | any;
  completionsPlansList: object | any;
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
  plansList: getDefaultValues(),
  blocksList: { ...getDefaultValues(), plnId: NULL },
  changeBlocksOrderList: { list: EMPTY_ARRAY, refetch: false, plnId: NULL },
  activitiesList: { ...getDefaultValues(), plnId: NULL, blkId: NULL },
  changeActivitiesOrderList: {
    list: EMPTY_ARRAY,
    refetch: false,
    plnId: NULL,
    blkId: NULL,
  },
  businessRulesList: getDefaultValues(),
  organizationsList: getDefaultValues(),
  addAssignPlanList: { ...getDefaultValues(), orgId: NULL },
  assignPlansList: { ...getDefaultValues(), orgId: NULL },
  assignBusinessRulesList: { ...getDefaultValues(), orgId: NULL, plnId: NULL },
  defaultDescriptionsList: getDefaultValues(),
  approvalActivitiesList: getDefaultValues(),
  completionsList: getDefaultValues(),
  completionsPlansList: { ...getDefaultValues(), orgId: NULL, usrId: NULL },
};

const slice = createSlice({
  name: 'My Plan',
  initialState,
  reducers: {
    // Plans
    setPlansList(state, action: PayloadAction<any>) {
      state.plansList = action.payload;
    },

    setPlansListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.plansList = {
          ...state.plansList,
          list: _filter(
            state.plansList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.plansList?.list, { id: id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },

    // Blocks
    setBlocksList(state, action: PayloadAction<any>) {
      state.blocksList = action.payload;
    },

    setChangeBlocksOrderList(state, action: PayloadAction<any>) {
      state.changeBlocksOrderList = action.payload;
    },

    setBlocksListRefetch(state, action: PayloadAction<any>) {
      state.blocksList = {
        ...state.blocksList,
        refetch: action.payload,
      };
    },

    setChangeBlocksOrderListRefetch(state, action: PayloadAction<any>) {
      state.changeBlocksOrderList = {
        ...state.changeBlocksOrderList,
        refetch: action.payload,
      };
    },

    setBlocksListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.blocksList = {
          ...state.blocksList,
          list: _filter(
            state.blocksList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.blocksList?.list, { id: id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },

    // Activities
    setActivitiesList(state, action: PayloadAction<any>) {
      state.activitiesList = action.payload;
    },

    setChangeActivitiesOrderList(state, action: PayloadAction<any>) {
      state.changeActivitiesOrderList = action.payload;
    },

    setActivitiesListRefetch(state, action: PayloadAction<any>) {
      state.activitiesList = {
        ...state.activitiesList,
        refetch: action.payload,
      };
    },

    setChangeActivitiesOrderListRefetch(state, action: PayloadAction<any>) {
      state.changeActivitiesOrderList = {
        ...state.changeActivitiesOrderList,
        refetch: action.payload,
      };
    },

    setActivitiesListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.activitiesList = {
          ...state.activitiesList,
          list: _filter(
            state.activitiesList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.activitiesList?.list, { id: id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },

    // Business Rules
    setBusinessRulesList(state, action: PayloadAction<any>) {
      state.businessRulesList = action.payload;
    },

    setBusinessRulesListRefetch(state, action: PayloadAction<any>) {
      state.businessRulesList = {
        ...state.businessRulesList,
        refetch: action.payload,
      };
    },

    setBusinessRulesListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.businessRulesList = {
          ...state.businessRulesList,
          list: _filter(
            state.businessRulesList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.businessRulesList?.list, { id: id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },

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

    // Add Assign Plan
    setAddAssignPlanList(state, action: PayloadAction<any>) {
      state.addAssignPlanList = action.payload;
    },

    setAddAssignPlanListActions(state, action: PayloadAction<any>) {
      const { id } = action.payload;
      state.addAssignPlanList = {
        ...state.addAssignPlanList,
        list: _filter(
          state.addAssignPlanList?.list,
          (record: any) => record.id !== id
        ),
      };
    },

    // Assign Plans
    setAssignPlansList(state, action: PayloadAction<any>) {
      state.assignPlansList = action.payload;
    },

    // Assign Business Rules
    setAssignBusinessRulesList(state, action: PayloadAction<any>) {
      state.assignBusinessRulesList = action.payload;
    },

    setAssignBusinessRulesListActions(state, action: PayloadAction<any>) {
      const { id } = action.payload;
      state.assignBusinessRulesList = {
        ...state.assignBusinessRulesList,
        list: _filter(
          state.assignBusinessRulesList?.list,
          (record: any) => record.id !== id
        ),
      };
    },

    // Default Descriptions
    setDefaultDescriptionsList(state, action: PayloadAction<any>) {
      state.defaultDescriptionsList = action.payload;
    },

    setDefaultDescriptionsListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.defaultDescriptionsList = {
          ...state.defaultDescriptionsList,
          list: _filter(
            state.defaultDescriptionsList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.defaultDescriptionsList?.list, {
          id: id,
        });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },

    // Approval Activities
    setApprovalActivitiesList(state, action: PayloadAction<any>) {
      state.approvalActivitiesList = action.payload;
    },

    setApprovalActivitiesListRefetch(state, action: PayloadAction<any>) {
      state.approvalActivitiesList = {
        ...state.approvalActivitiesList,
        refetch: action.payload,
      };
    },

    setApprovalActivitiesListActions(state, action: PayloadAction<any>) {
      const { id, fieldName, newValues } = action.payload;
      const updateRecord = _find(state.approvalActivitiesList?.list, {
        id: id,
      });
      if (updateRecord) {
        updateRecord[fieldName] = newValues;
      }
    },

    // Completions
    setCompletionsList(state, action: PayloadAction<any>) {
      state.completionsList = action.payload;
    },

    setCompletionsListRefetch(state, action: PayloadAction<any>) {
      state.completionsList = {
        ...state.completionsList,
        refetch: action.payload,
      };
    },

    // Completions Plans
    setCompletionsPlansList(state, action: PayloadAction<any>) {
      state.completionsPlansList = action.payload;
    },

    setCompletionsPlansListActions(state, action: PayloadAction<any>) {
      const { id } = action.payload;
      state.completionsPlansList = {
        ...state.completionsPlansList,
        list: _filter(
          state.completionsPlansList?.list,
          (record: any) => record.id !== id
        ),
      };
    },
  },
});

export const {
  setPlansList,
  setPlansListActions,
  setBlocksList,
  setChangeBlocksOrderList,
  setBlocksListRefetch,
  setChangeBlocksOrderListRefetch,
  setBlocksListActions,
  setActivitiesList,
  setChangeActivitiesOrderList,
  setActivitiesListRefetch,
  setChangeActivitiesOrderListRefetch,
  setActivitiesListActions,
  setBusinessRulesList,
  setBusinessRulesListRefetch,
  setBusinessRulesListActions,
  setOrganizationsList,
  setOrganizationsListRefetch,
  setAddAssignPlanList,
  setAddAssignPlanListActions,
  setAssignPlansList,
  setAssignBusinessRulesList,
  setAssignBusinessRulesListActions,
  setDefaultDescriptionsList,
  setDefaultDescriptionsListActions,
  setApprovalActivitiesList,
  setApprovalActivitiesListRefetch,
  setApprovalActivitiesListActions,
  setCompletionsList,
  setCompletionsListRefetch,
  setCompletionsPlansList,
  setCompletionsPlansListActions,
} = slice.actions;

export default slice.reducer;
