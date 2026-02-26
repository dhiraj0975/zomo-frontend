// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import _find from 'lodash/find';
import _filter from 'lodash/filter';

// Utils
import {
  EMPTY_OBJECT,
  EMPTY_ARRAY,
  NULL,
  LIMIT,
} from '@common/constants/defaults';

interface InitialState {
  globalCoachDashboard: {
    clientInformationList: object | any;
    organizationInformationList: object | any;
  };
  organizationsList: object | any;
  assessmentsList: object | any;
  customPointsList: object | any;
  coachesList: object | any;
  coachAssignmentsList: object | any;
  coachAssignedList: object | any;
  assignCoachList: any[];
  orgSpecificUserList: object | any;
  usersList: object | any;
  slotsList: object | any;
  eventAttendanceList: object | any;
  comment: {
    tasksList: object | any;
    notesList: object | any;
  };
  incentiveSummary: {
    campaignsList: any[];
    campaignTabsList: any[];
    rewards: any;
    usrId: null | number;
  };
  biometricDetails: object | any;
  myPlanList: object | any;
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
  globalCoachDashboard: {
    clientInformationList: { ...getDefaultValues(), usrId: NULL },
    organizationInformationList: { ...getDefaultValues(), usrId: NULL },
  },
  organizationsList: getDefaultValues(),
  assessmentsList: EMPTY_ARRAY,
  customPointsList: getDefaultValues(),
  coachesList: getDefaultValues(),
  coachAssignmentsList: getDefaultValues(),
  coachAssignedList: {
    list: EMPTY_ARRAY,
    filters: false,
    refetch: false,
    orgId: NULL,
  },
  assignCoachList: EMPTY_ARRAY,
  orgSpecificUserList: { ...getDefaultValues(), orgId: NULL },
  usersList: getDefaultValues(),
  slotsList: getDefaultValues(),
  eventAttendanceList: { ...getDefaultValues(), usrId: NULL },
  comment: {
    tasksList: { ...getDefaultValues(), usrId: NULL },
    notesList: { ...getDefaultValues(), usrId: NULL },
  },
  incentiveSummary: {
    campaignsList: EMPTY_ARRAY,
    campaignTabsList: EMPTY_ARRAY,
    rewards: NULL,
    usrId: NULL,
  },
  biometricDetails: {
    ...getDefaultValues(),
    usrId: NULL,
  },
  myPlanList: { details: NULL, usrId: NULL },
};

const slice = createSlice({
  name: 'Administration',
  initialState,
  reducers: {
    // Global Coach Dashboard
    setClientInformationList(state, action: PayloadAction<any>) {
      state.globalCoachDashboard.clientInformationList = action.payload;
    },

    setOrganizationInformationList(state, action: PayloadAction<any>) {
      state.globalCoachDashboard.organizationInformationList = action.payload;
    },

    // Organizations
    setOrganizationsList(state, action: PayloadAction<any>) {
      state.organizationsList = action.payload;
    },

    setOrganizationsListActions(state, action: PayloadAction<any>) {
      const { id, fieldName, newValues } = action.payload;
      const updateMyPlanOrder = _find(state.organizationsList?.list, {
        id: id,
      });
      if (updateMyPlanOrder) {
        if (updateMyPlanOrder['company_setting']) {
          updateMyPlanOrder['company_setting'][fieldName] = newValues;
        }
      }
    },

    // Assessments
    setAssessmentsList(state, action: PayloadAction<any>) {
      const { id, data } = action.payload;
      return {
        ...state,
        assessmentsList: {
          ...state.assessmentsList,
          [id]: data,
        },
      };
    },

    // Custom Points
    setCustomPointsList(state, action: PayloadAction<any>) {
      state.customPointsList = action.payload;
    },

    // Coaches
    setCoachesList(state, action: PayloadAction<any>) {
      state.coachesList = action.payload;
    },

    setCoachesListRefetch(state, action: PayloadAction<any>) {
      state.coachesList = {
        ...state.coachesList,
        refetch: action.payload,
      };
    },

    setCoachesListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      const update = _find(state.coachesList?.list, { id: id });
      if (actionName === 'coach_area') {
        if (update) {
          if (update['settings']) {
            update['settings'][fieldName] = newValues;
          }
        }
      } else {
        if (update) {
          update[fieldName] = newValues;
        }
      }
    },

    // Assign Coach
    setAssignCoachList(state, action: PayloadAction<any>) {
      state.assignCoachList = action.payload;
    },

    // Coach Assignments
    setCoachAssignmentsList(state, action: PayloadAction<any>) {
      state.coachAssignmentsList = action.payload;
    },

    setCoachAssignedList(state, action: PayloadAction<any>) {
      state.coachAssignedList = action.payload;
    },

    setCoachAssignedListActions(state, action: PayloadAction<any>) {
      const { id } = action.payload;
      state.coachAssignedList = {
        ...state.coachAssignedList,
        list: _filter(
          state.coachAssignedList?.list,
          (record: any) => record.user_id !== id
        ),
      };
    },

    // Users
    setOrgSpecificUserList(state, action: PayloadAction<any>) {
      state.orgSpecificUserList = action.payload;
    },

    setUsersList(state, action: PayloadAction<any>) {
      state.usersList = action.payload;
    },

    // Slots
    setSlotsList(state, action: PayloadAction<any>) {
      state.slotsList = action.payload;
    },

    setSlotsListActions(state, action: PayloadAction<any>) {
      const { id, fieldName, newValues } = action.payload;
      const updateRecord = _find(state.slotsList?.list, { id: id });
      if (updateRecord) {
        updateRecord['slot'][fieldName] = newValues;
      }
    },

    // Event Attendance
    setEventAttendanceList(state, action: PayloadAction<any>) {
      state.eventAttendanceList = action.payload;
    },

    // Comments - Tasks
    setTasksList(state, action: PayloadAction<any>) {
      state.comment.tasksList = action.payload;
    },

    setTasksListRefetch(state, action: PayloadAction<any>) {
      state.comment.tasksList = {
        ...state.comment.tasksList,
        refetch: action.payload,
      };
    },

    // Comments - Notes
    setNotesList(state, action: PayloadAction<any>) {
      state.comment.notesList = action.payload;
    },

    setNotesListRefetch(state, action: PayloadAction<any>) {
      state.comment.notesList = {
        ...state.comment.notesList,
        refetch: action.payload,
      };
    },

    setNotesListActions(state, action: PayloadAction<any>) {
      const { id, fieldName, newValues } = action.payload;
      const updateRecord = _find(state.comment.notesList?.list, { id: id });
      if (updateRecord) {
        updateRecord[fieldName] = newValues;
      }
    },

    // Incentive Summary
    setIncentiveSummary(state, action: PayloadAction<any>) {
      state.incentiveSummary = action.payload;
    },

    // Biometric
    setBiometricDetails(state, action: PayloadAction<any>) {
      state.biometricDetails = action.payload;
    },

    // My Plan List
    setMyPlanList(state, action: PayloadAction<any>) {
      state.myPlanList = action.payload;
    },
  },
});

export const {
  setClientInformationList,
  setOrganizationInformationList,
  setOrganizationsList,
  setOrganizationsListActions,
  setAssessmentsList,
  setCustomPointsList,
  setCoachesList,
  setCoachesListRefetch,
  setCoachesListActions,
  setAssignCoachList,
  setCoachAssignmentsList,
  setCoachAssignedList,
  setCoachAssignedListActions,
  setOrgSpecificUserList,
  setUsersList,
  setSlotsList,
  setSlotsListActions,
  setEventAttendanceList,
  setIncentiveSummary,
  setTasksList,
  setTasksListRefetch,
  setNotesList,
  setNotesListRefetch,
  setNotesListActions,
  setBiometricDetails,
  setMyPlanList,
} = slice.actions;

export default slice.reducer;
