// Libraries
import { combineReducers } from 'redux';
import createWebStorage from 'redux-persist/lib/storage/createWebStorage';

import dashboardReducer from './slices/dashboardSlice';
import commonSlice from './slices/commonSlice';
import themeSettingsSlice from './slices/organizationSlices/themeSettingsSlice';
import organizationSlice from './slices/organizationSlices/organizationSlice';
import usersSlice from './slices/organizationSlices/usersSlice';
import userProfileSlice from './slices/userProfileSlice';
import reportSlice from './slices/organizationSlices/reportSlice';
import documentSlice from './slices/organizationSlices/documentSlice';
import mediaSlice from './slices/organizationSlices/mediaSlice';
import { RESET_STORE } from '@common/constants/defaults';
import healthDataSlice from './slices/healthDataSlice';
import pluginSlice from './slices/pluginSlice';
import myPlanSlice from './slices/myPlanSlice';
import joinChallengeSlice from './slices/userSlices/joinChallengeSlice';
import myChallengeSlice from './slices/userSlices/myChallengeSlice';
import WithoutloginFormSlice from './slices/WithoutloginFormSlice';
import incentiveSlice from './slices/organizationSlices/incentiveSlice';
import WithoutloginUserSlice from './slices/WithoutloginUserSlice';
import chatSlice from './slices/organizationSlices/chatSlice';
import championRoleSlice from './slices/organizationSlices/championRoleSlice';
import userChatSlice from './slices/userChatSlice';
import massMailRequestsSlice from './slices/organizationSlices/massMailRequestsSlice';
import QuizzesReducer from './slices/quizzesSlice';
import fitnessVideoSlice from './slices/userSlices/fitnessVideoSlice';

// Broker Admin
import firmManagementSlice from './slices/brokerSlices/firmManagementSlice';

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
  dashboardReducer,
  commonSlice,
  userProfile: userProfileSlice,
  themeSettings: themeSettingsSlice,
  organization: organizationSlice,
  healthData: healthDataSlice,
  UserPlugin: pluginSlice,
  users: usersSlice,
  report: reportSlice,
  document: documentSlice,
  media: mediaSlice,
  myplan: myPlanSlice,
  joinChallenge: joinChallengeSlice,
  myChallenge: myChallengeSlice,
  WithoutloginFormSlice: WithoutloginFormSlice,
  WithoutloginUserSlice: WithoutloginUserSlice,
  incentive: incentiveSlice,
  chat: chatSlice,
  championRole: championRoleSlice,
  userChatSlice,
  massMailRequests: massMailRequestsSlice,
  quizzes: QuizzesReducer,
  fitnessVideoSlice: fitnessVideoSlice,

  // Broker Admin
  firmManagement: firmManagementSlice,
});

const rootReducer = (state: any, action: any) => {
  if (action.type === RESET_STORE) {
    // Reset the entire state
    state = undefined;
  }
  return appReducer(state, action);
};

export { rootPersistConfig, rootReducer };
