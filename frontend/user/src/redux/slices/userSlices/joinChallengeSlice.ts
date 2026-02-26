// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Redux
import { dispatch } from '@/redux/store';
import { EMPTY_ARRAY, EMPTY_OBJECT } from '@common/constants/defaults';

interface InitialState {
  joinChallengeData?: any;
  joinChallengeLoading?: boolean;
  joinChallengeError?: any;
  joinCommitesChallengeData?: any;
  joinCommitesChallengeLoading?: boolean;
  joinCommitesChallengeError?: any;
  joinChallengeTeamListData?: any;
  joinChallengeTeamListLoading?: boolean;
  joinChallengeTeamListError?: any;
  joinChallengeCreateTeamData?: any;
  joinChallengeCreateTeamLoading?: boolean;
  joinChallengeCreateTeamError?: any;
}

const initialState: InitialState = {
  joinChallengeData: EMPTY_ARRAY,
  joinChallengeLoading: false,
  joinChallengeError: EMPTY_OBJECT,
  joinCommitesChallengeData: EMPTY_ARRAY,
  joinCommitesChallengeLoading: false,
  joinCommitesChallengeError: EMPTY_OBJECT,
  joinChallengeTeamListData: EMPTY_ARRAY,
  joinChallengeTeamListLoading: false,
  joinChallengeTeamListError: EMPTY_OBJECT,
  joinChallengeCreateTeamData: EMPTY_ARRAY,
  joinChallengeCreateTeamLoading: false,
  joinChallengeCreateTeamError: EMPTY_OBJECT,
};

const slice = createSlice({
  name: 'JoinChallenge',
  initialState,
  reducers: {
    // Set Join Challenge Data
    setJoinChallengeData: (state, action: PayloadAction<any>) => {
      state.joinChallengeData = action.payload;
      state.joinChallengeLoading = false;
      state.joinChallengeError = EMPTY_OBJECT;
    },

    // Set Join Challenge Loading
    setJoinChallengeLoading: (state) => {
      state.joinChallengeLoading = true;
    },

    // Set Join Challenge Error
    setJoinChallengeError: (state, action: PayloadAction<any>) => {
      state.joinChallengeError = action.payload;
      state.joinChallengeLoading = false;
    },

    // Set Join Commites Challenge Data
    setJoinCommitesChallengeData: (state, action: PayloadAction<any>) => {
      state.joinCommitesChallengeData = action.payload;
      state.joinCommitesChallengeLoading = false;
      state.joinCommitesChallengeError = EMPTY_OBJECT;
    },

    // Set Join Commites Challenge Loading
    setJoinCommitesChallengeLoading: (state) => {
      state.joinCommitesChallengeLoading = true;
    },

    // Set Join Commites Challenge Error
    setJoinCommitesChallengeError: (state, action: PayloadAction<any>) => {
      state.joinCommitesChallengeError = action.payload;
      state.joinCommitesChallengeLoading = false;
    },

    // Set Join Challenge Team List Data
    setJoinChallengeTeamListData: (state, action: PayloadAction<any>) => {
      state.joinChallengeTeamListData = action.payload;
      state.joinChallengeTeamListLoading = false;
      state.joinChallengeTeamListError = EMPTY_OBJECT;
    },
    // Set Join Challenge Team List Loading
    setJoinChallengeTeamListLoading: (state) => {
      state.joinChallengeTeamListLoading = true;
    },
    // Set Join Challenge Team List Error
    setJoinChallengeTeamListError: (state, action: PayloadAction<any>) => {
      state.joinChallengeTeamListError = action.payload;
      state.joinChallengeTeamListLoading = false;
    },
    // Set Join Challenge Create Team Data
    setJoinChallengeCreateTeamData: (state, action: PayloadAction<any>) => {
      state.joinChallengeCreateTeamData = action.payload;
      state.joinChallengeCreateTeamLoading = false;
      state.joinChallengeCreateTeamError = EMPTY_OBJECT;
    },
    // Set Join Challenge Create Team Loading
    setJoinChallengeCreateTeamLoading: (state) => {
      state.joinChallengeCreateTeamLoading = true;
    },
    // Set Join Challenge Create Team Error
    setJoinChallengeCreateTeamError: (state, action: PayloadAction<any>) => {
      state.joinChallengeCreateTeamError = action.payload;
      state.joinChallengeCreateTeamLoading = false;
    },
  },
});

export default slice.reducer;

export const fetchJoinChallengeList = (getListQuery: any, props: any) => {
  return async () => {
    dispatch(slice.actions.setJoinChallengeLoading());
    try {
      const response = await getListQuery(
        '/challenge/schedule-challenge/join-challenge',
        {
          ...props,
        }
      );
      const { success, data } = response?.data;
      if (success === 1) {
        dispatch(slice.actions.setJoinChallengeData(data || EMPTY_ARRAY));
      } else {
        dispatch(slice.actions.setJoinChallengeError(response?.data));
      }
    } catch (error) {
      dispatch(slice.actions.setJoinChallengeError(error));
    }
  };
};
export const fetchCommitesJoinChallengeList = (
  getListQuery: any,
  props: any
) => {
  return async () => {
    dispatch(slice.actions.setJoinCommitesChallengeLoading());
    try {
      const response = await getListQuery(
        '/challenge/schedule-challenge/join-challenge',
        {
          ...props,
        }
      );
      const { success, data } = response?.data;
      if (success === 1) {
        dispatch(
          slice.actions.setJoinCommitesChallengeData(data || EMPTY_ARRAY)
        );
      } else {
        dispatch(slice.actions.setJoinCommitesChallengeError(response?.data));
      }
    } catch (error) {
      dispatch(slice.actions.setJoinCommitesChallengeError(error));
    }
  };
};

//fetch team list data
export const fetchJoinChallengeTeamList = (getListQuery: any, props: any) => {
  return async () => {
    dispatch(slice.actions.setJoinChallengeTeamListLoading());
    try {
      const response = await getListQuery(
        '/challenge/schedule-challenge/join-challenge',
        {
          ...props,
        }
      );
      const { success, data } = response?.data;
      if (success === 1) {
        dispatch(
          slice.actions.setJoinChallengeTeamListData(data || EMPTY_ARRAY)
        );
      } else {
        dispatch(slice.actions.setJoinChallengeTeamListError(response?.data));
      }
    } catch (error) {
      dispatch(slice.actions.setJoinChallengeTeamListError(error));
    }
  };
};

export const fetchJoinChallengeCreateTeam = (getListQuery: any, props: any) => {
  return async () => {
    dispatch(slice.actions.setJoinChallengeCreateTeamLoading());
    try {
      const response = await getListQuery(
        '/challenge/schedule-challenge/join-challenge',
        {
          ...props,
        }
      );
      const { success, data } = response?.data;
      if (success === 1) {
        dispatch(
          slice.actions.setJoinChallengeCreateTeamData(data || EMPTY_ARRAY)
        );
      } else {
        dispatch(slice.actions.setJoinChallengeCreateTeamError(response?.data));
      }
    } catch (error) {
      dispatch(slice.actions.setJoinChallengeCreateTeamError(error));
    }
  };
};
