// Libraries
import {
  EMPTY_ARRAY,
  EMPTY_OBJECT,
  EMPTY_STRING,
  NULL,
  LIMIT,
} from '@common/constants/defaults';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import _find from 'lodash/find';
import _filter from 'lodash/filter';

interface InitialState {
  regionsList: any;
  regionalAdministratorsList: any;
  brokers: any;
  clientList: any;
  brokerUsersList: any;
  assignBrokersList: any;
  assignedBrokerModules: any;
  assignedLocations: any;
  assignedDepartments: any;
  assignedStates: any;
  assignedCities: any;
  clientManagementList: any;
  clientManagementDepartmentsList: any;
  clientManagementLocationsList: any;
  usersLocationList: any;
  upcomingActivitiesList: any;
  dataManagementsList: any;
  formProgramsList: any;
  formSendList: any;
  quickLinksList: any;
  challengesList: any;
  eventsList: any;
  incentivesList: any;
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
  regionsList: getDefaultValues(),
  regionalAdministratorsList: getDefaultValues(),
  brokers: getDefaultValues(),
  clientList: getDefaultValues(),
  brokerUsersList: {
    ...getDefaultValues(),
    orgId: NULL,
    companyName: EMPTY_STRING,
  },
  assignBrokersList: {
    ...getDefaultValues(),
    orgId: NULL,
    companyName: EMPTY_STRING,
  },
  assignedBrokerModules: { details: NULL, bkrId: NULL },
  assignedLocations: { ...getDefaultValues(), bkrId: NULL },
  assignedDepartments: { ...getDefaultValues(), bkrId: NULL },
  assignedStates: { ...getDefaultValues(), bkrId: NULL },
  assignedCities: { ...getDefaultValues(), bkrId: NULL },
  clientManagementList: getDefaultValues(),
  clientManagementDepartmentsList: { ...getDefaultValues(), orgId: NULL },
  clientManagementLocationsList: { ...getDefaultValues(), orgId: NULL },
  usersLocationList: { ...getDefaultValues(), locId: NULL },
  upcomingActivitiesList: getDefaultValues(),
  dataManagementsList: getDefaultValues(),
  formProgramsList: getDefaultValues(),
  formSendList: getDefaultValues(),
  quickLinksList: getDefaultValues(),
  challengesList: getDefaultValues(),
  eventsList: getDefaultValues(),
  incentivesList: getDefaultValues(),
};

const slice = createSlice({
  name: 'Firm Management',
  initialState,
  reducers: {
    // Regions
    setRegionsList: (state, action: PayloadAction<any>) => {
      state.regionsList = action.payload;
    },

    setRegionsListRefetch: (state, action: PayloadAction<any>) => {
      state.regionsList = {
        ...state.regionsList,
        refetch: action.payload,
      };
    },

    // Regional Administrators
    setRegionalAdministratorsList: (state, action: PayloadAction<any>) => {
      state.regionalAdministratorsList = action.payload;
    },

    setRegionalAdministratorsListRefetch: (
      state,
      action: PayloadAction<any>
    ) => {
      state.regionalAdministratorsList = {
        ...state.regionalAdministratorsList,
        refetch: action.payload,
      };
    },

    setRegionalAdministratorsListActions(state, action: PayloadAction<any>) {
      const { id, fieldName, newValues } = action.payload;
      const updateRecord = _find(state.regionalAdministratorsList?.list, {
        id: id,
      });
      if (updateRecord) {
        updateRecord[fieldName] = newValues;
      }
    },

    // Brokers
    setBrokersList: (state, action: PayloadAction<any>) => {
      state.brokers = action.payload;
    },

    setBrokersListRefetch: (state, action: PayloadAction<any>) => {
      state.brokers = {
        ...state.brokers,
        refetch: action.payload,
      };
    },

    setBrokersListActions(state, action: PayloadAction<any>) {
      const { id, fieldName, newValues } = action.payload;
      const updateRecord = _find(state.brokers?.list, {
        id: id,
      });
      if (updateRecord) {
        updateRecord[fieldName] = newValues;
      }
    },

    // Client List
    setClientList: (state, action: PayloadAction<any>) => {
      state.clientList = action.payload;
    },

    setClientListRefetch: (state, action: PayloadAction<any>) => {
      state.clientList = {
        ...state.clientList,
        refetch: action.payload,
      };
    },

    setClientListActions(state, action: PayloadAction<any>) {
      const { id, fieldName, newValues } = action.payload;
      const updateRecord = _find(state.clientList?.list, {
        id: id,
      });
      if (updateRecord) {
        updateRecord[fieldName] = newValues;
      }
    },

    // Broker User
    setBrokerUsersList: (state, action: PayloadAction<any>) => {
      state.brokerUsersList = action.payload;
    },

    setAssignBrokersList: (state, action: PayloadAction<any>) => {
      state.assignBrokersList = action.payload;
    },

    setAssignBrokersListActions(state, action: PayloadAction<any>) {
      const { id } = action.payload;
      state.assignBrokersList = {
        ...state.assignBrokersList,
        list: _filter(
          state.assignBrokersList?.list,
          (record: any) => record.user_id !== id
        ),
      };
    },

    setAssignedBrokerModules(state, action: PayloadAction<any>) {
      state.assignedBrokerModules = action.payload;
    },

    setAssignedLocations(state, action: PayloadAction<object>) {
      state.assignedLocations = action.payload;
    },

    setAssignedDepartments(state, action: PayloadAction<object>) {
      state.assignedDepartments = action.payload;
    },

    setAssignedStates(state, action: PayloadAction<object>) {
      state.assignedStates = action.payload;
    },

    setAssignedCities(state, action: PayloadAction<object>) {
      state.assignedCities = action.payload;
    },

    // Client Management
    setClientManagementList: (state, action: PayloadAction<any>) => {
      state.clientManagementList = action.payload;
    },

    setClientManagementDepartmentsList: (state, action: PayloadAction<any>) => {
      state.clientManagementDepartmentsList = action.payload;
    },

    setClientManagementLocationsList: (state, action: PayloadAction<any>) => {
      state.clientManagementLocationsList = action.payload;
    },

    setUsersLocationList: (state, action: PayloadAction<any>) => {
      state.usersLocationList = action.payload;
    },

    setUpcomingActivitiesList: (state, action: PayloadAction<any>) => {
      state.upcomingActivitiesList = action.payload;
    },

    setDataManagementsList: (state, action: PayloadAction<any>) => {
      state.dataManagementsList = action.payload;
    },

    // Form Programs
    setFormProgramsList: (state, action: PayloadAction<any>) => {
      state.formProgramsList = action.payload;
    },

    setFromSendList: (state, action: PayloadAction<any>) => {
      state.formSendList = action.payload;
    },

    // Quick Links
    setQuickLinksList: (state, action: PayloadAction<any>) => {
      state.quickLinksList = action.payload;
    },

    // Challenges
    setChallengesList: (state, action: PayloadAction<any>) => {
      state.challengesList = action.payload;
    },

    // Events
    setEventsList: (state, action: PayloadAction<any>) => {
      state.eventsList = action.payload;
    },

    // Incentives
    setIncentivesList: (state, action: PayloadAction<any>) => {
      state.incentivesList = action.payload;
    },
  },
});

export const {
  setRegionsList,
  setRegionsListRefetch,
  setRegionalAdministratorsList,
  setRegionalAdministratorsListRefetch,
  setRegionalAdministratorsListActions,
  setBrokersList,
  setBrokersListRefetch,
  setBrokersListActions,
  setClientList,
  setClientListRefetch,
  setClientListActions,
  setBrokerUsersList,
  setAssignBrokersList,
  setAssignBrokersListActions,
  setAssignedBrokerModules,
  setAssignedLocations,
  setAssignedDepartments,
  setAssignedStates,
  setAssignedCities,
  setClientManagementList,
  setClientManagementDepartmentsList,
  setClientManagementLocationsList,
  setUsersLocationList,
  setUpcomingActivitiesList,
  setDataManagementsList,
  setFormProgramsList,
  setFromSendList,
  setQuickLinksList,
  setChallengesList,
  setEventsList,
  setIncentivesList,
} = slice.actions;

export default slice.reducer;
