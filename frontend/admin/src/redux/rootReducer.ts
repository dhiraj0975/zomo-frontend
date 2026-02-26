// Libraries
import { combineReducers } from 'redux';
import createWebStorage from 'redux-persist/lib/storage/createWebStorage';

// Reducers
import commonReducer from './slices/commonSlice';
import dashboardReducer from './slices/dashboardSlice';
import organizationsReducer from './slices/organizationsSlice';
import internalLinksReducer from './slices/internalLinksSlice';
import usersReducer from './slices/usersSlice';
import hraReducer from './slices/hraSlice';
import languagesReducer from './slices/languagesSlice';
import eventsReducer from './slices/eventsSlice';
import myPlanReducer from './slices/myPlanSlice';
import healthCheckupProgramReducer from './slices/healthCheckupProgramSlice';
import quickLinkReducer from './slices/quickLinkSlice';
import communicationReducer from './slices/communicationSlice';
import activityTrackerReducer from './slices/activityTrackerSlice';
import activitiesReducer from './slices/activitiesSlice';
import reimbursementsReducer from './slices/reimbursementsSlice';
import questionsReducer from './slices/questionsSlice';
import challengesReducer from './slices/challengesSlice';
import covid19Reducer from './slices/covid19Slice';
import deviceConfigurationsReducer from './slices/deviceConfigurationsSlice';
import emotionalWellBeingReducer from './slices/emotionalWellBeingSlice';
import campaignReducer from './slices/campaignSlice';
import fitnessVideosReducer from './slices/fitnessVideosSlice';
import diseaseManagementReducer from './slices/diseaseManagementSlice';
import reportReducer from './slices/reportSlice';
import documentsReducer from './slices/documentsSlice';
import marketingWebsiteReducer from './slices/marketingWebsiteSlice';
import trackersReducer from './slices/trackersSlice';

// Global Coach and Coach
import administrationReducer from './slices/administrationSlice';

// Data Manager
import dataManagerUsersReducer from './slices/DataManager/usersSlice';
import dataManagerOrganizationsReducer from './slices/DataManager/organizationsSlice';
import submittedFormsReducer from './slices/DataManager/submittedFormsSlice';

// Physician
import physicianReducer from './slices/physicianSlice';

// Utils
import { RESET_STORE } from '@common/constants/defaults';

const createNoopStorage = () => {
  return {
    getItem(_key: unknown) {
      return Promise.resolve(null);
    },
    setItem(_key: unknown, value: unknown) {
      return Promise.resolve(value);
    },
    removeItem(_key: unknown) {
      return Promise.resolve();
    },
  };
};

const storage =
  typeof window !== 'undefined'
    ? createWebStorage('local')
    : createNoopStorage();

const rootPersistConfig = {
  key: 'root',
  storage,
  keyPrefix: 'redux-',
  whitelist: [],
};

const appReducer = combineReducers({
  commonReducer,
  dashboardReducer,
  organizationsReducer,
  internalLinksReducer,
  usersReducer,
  hraReducer,
  languagesReducer,
  eventsReducer,
  myPlanReducer,
  healthCheckupProgramReducer,
  communicationReducer,
  quickLinkReducer,
  activityTrackerReducer,
  activitiesReducer,
  reimbursementsReducer,
  questionsReducer,
  challengesReducer,
  covid19Reducer,
  deviceConfigurationsReducer,
  emotionalWellBeingReducer,
  campaignReducer,
  fitnessVideosReducer,
  diseaseManagementReducer,
  reportReducer,
  documentsReducer,
  marketingWebsiteReducer,
  trackersReducer,

  // Global Coach and Coach
  administrationReducer,

  // Data Manager
  dataManagerUsersReducer,
  dataManagerOrganizationsReducer,
  submittedFormsReducer,

  // Physician
  physicianReducer,
});

// Create a rootReducer that handles the RESET_STORE action
const rootReducer = (state: any, action: any) => {
  if (action.type === RESET_STORE) {
    // Reset the entire state
    state = undefined;
  }
  return appReducer(state, action);
};

export { rootPersistConfig, rootReducer };
