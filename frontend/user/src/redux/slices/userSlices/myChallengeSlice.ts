// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Redux
import { dispatch } from '@/redux/store';
import _findIndex from 'lodash/findIndex';
import { EMPTY_ARRAY, EMPTY_OBJECT } from '@common/constants/defaults';

interface InitialState {
  myChallengeData?: any;
  myChallengeLoading?: boolean;
  myChallengeError?: any;
  squareVisible?: boolean;
  myChallengeWidgetsData?: any;
  myChallengeWidgetsLoading?: boolean;
  myChallengeWidgetsError?: any;
  myAllChallengeData?: any;
  myAllChallengeLoading?: boolean;
  myAllChallengeError?: any;
}

const initialState: InitialState = {
  myChallengeData: EMPTY_ARRAY,
  myChallengeLoading: false,
  myChallengeError: EMPTY_OBJECT,
  squareVisible: true,
  myChallengeWidgetsData: EMPTY_ARRAY,
  myChallengeWidgetsLoading: false,
  myChallengeWidgetsError: EMPTY_OBJECT,
  myAllChallengeData: EMPTY_ARRAY,
  myAllChallengeLoading: false,
  myAllChallengeError: EMPTY_OBJECT,
};

const slice = createSlice({
  name: 'My Challenge',
  initialState,
  reducers: {
    // Set Join Challenge Data
    setMyChallengeData: (state, action: PayloadAction<any>) => {
      state.myChallengeData = action.payload;
      state.myChallengeLoading = false;
      state.myChallengeError = null;
    },

    // Set Join Challenge Loading
    setMyChallengeLoading: (state) => {
      state.myChallengeLoading = true;
    },

    // Set Join Challenge Error
    setMyChallengeError: (state, action: PayloadAction<any>) => {
      state.myChallengeError = action.payload;
      state.myChallengeLoading = false;
    },

    setSquareVisible(state, action: PayloadAction<boolean>) {
      state.squareVisible = action.payload;
    },

    setMyChallengeWidgetsData: (state, action: PayloadAction<any>) => {
      const newData = action.payload;

      // Extract the ID of the challenge from the new data
      const newChallengeId = newData?.challengeDetails?.[0]?.id;

      // Check if an entry with the same challenge_id already exists
      const existingIndex = _findIndex(
        state.myChallengeWidgetsData,
        (item: any) => item?.challengeDetails?.[0]?.id === newChallengeId
      );

      if (existingIndex !== -1) {
        // Update the existing entry with the new data
        state.myChallengeWidgetsData[existingIndex] = newData;
      } else {
        // Add the new data as a new entry
        state.myChallengeWidgetsData.push(newData);
      }

      state.myChallengeWidgetsLoading = false;
      state.myChallengeWidgetsError = null;
    },

    // Set Join Challenge Widgets Data
    setMyChallengeWidgetsDataAddUpdate: (state, action: PayloadAction<any>) => {
      const updatedArray = state.myChallengeWidgetsData;
      const index = _findIndex(
        updatedArray,
        (item: any) =>
          item?.challengeDetails[0]?.challengeDetails?.challenge_id ===
          action.payload?.challengeDetails[0]?.challengeDetails?.challenge_id
      );
      if (index !== -1) {
        updatedArray[index] = action.payload;
      }
    },

    // Set Join Challenge Widgets Loading
    setMyChallengeWidgetsLoading: (state) => {
      state.myChallengeWidgetsLoading = true;
    },

    // Set Join Challenge Widgets Error
    setMyChallengeWidgetsError: (state, action: PayloadAction<any>) => {
      state.myChallengeWidgetsError = action.payload;
      state.myChallengeWidgetsLoading = false;
    },

    // set all challenges list data
    setmyAllChallengesListData: (state, action: PayloadAction<any>) => {
      state.myAllChallengeData = action.payload;
      state.myAllChallengeLoading = false;
      state.myAllChallengeError = null;
    },

    // Set Join Challenge Loading
    setmyAllChallengesListLoading: (state) => {
      state.myAllChallengeLoading = true;
    },

    // Set Join Challenge Error
    setmyAllChallengesListError: (state, action: PayloadAction<any>) => {
      state.myAllChallengeError = action.payload;
      state.myAllChallengeLoading = false;
    },
  },
});

export const { setSquareVisible } = slice.actions;

export default slice.reducer;

// My challenge list
export const fetchMyChallengeList = (getListQuery: any, props: any) => {
  return async () => {
    dispatch(slice.actions.setMyChallengeLoading());
    try {
      const response = await getListQuery(
        '/challenge/schedule-challenge/my-challenge',
        {
          ...props,
        }
      );
      const { success, data } = response?.data;
      if (success === 1) {
        dispatch(slice.actions.setMyChallengeData(data || EMPTY_ARRAY));
      } else {
        dispatch(slice.actions.setMyChallengeError(response?.data));
      }
    } catch (error) {
      dispatch(slice.actions.setMyChallengeError(error));
    }
  };
};

// My challenge listing for widgets
export const fetchMyChallengeWidgetsList = (getListQuery: any, props: any) => {
  return async () => {
    if (props?.call_from !== 'main')
      dispatch(slice.actions.setMyChallengeWidgetsLoading());
    try {
      const response = await getListQuery(
        '/challenge/schedule-challenge/dashboard-challenge',
        {
          ...props,
        }
      );
      const { success, data } = response?.data;
      if (success === 1) {
        if (props?.call_from === 'main') {
          dispatch(
            slice.actions.setMyChallengeWidgetsDataAddUpdate(
              data || EMPTY_ARRAY
            )
          );
          return data;
        }
        dispatch(slice.actions.setMyChallengeWidgetsData(data || EMPTY_ARRAY));
        return data;
      } else {
        dispatch(slice.actions.setMyChallengeWidgetsError(response?.data));
      }
    } catch (error) {
      dispatch(slice.actions.setMyChallengeWidgetsError(error));
    }
  };
};

// My challenge listing for widgets
export const fetchSingleChData = (getListQuery: any, props: any) => {
  return async () => {
    // dispatch(slice.actions.setMyChallengeWidgetsLoading());
    try {
      const response = await getListQuery(
        '/challenge/schedule-challenge/dashboard-challenge',
        {
          ...props,
        }
      );
      const { success, data } = response?.data;
      if (success === 1) {
        dispatch(slice.actions.setMyChallengeWidgetsData(data || EMPTY_ARRAY));
        return data;
      } else {
        dispatch(slice.actions.setMyChallengeWidgetsError(response?.data));
      }
    } catch (error) {
      dispatch(slice.actions.setMyChallengeWidgetsError(error));
    }
  };
};

export const myAllChallengesList = (getListQuery: any, props: any) => {
  return async () => {
    dispatch(slice.actions.setmyAllChallengesListLoading());
    try {
      const response = await getListQuery(
        '/challenge/schedule-challenge/my-challenge',
        {
          ...props,
        }
      );
      const { success, data } = response?.data;
      if (success === 1) {
        dispatch(slice.actions.setmyAllChallengesListData(data || EMPTY_ARRAY));
      } else {
        dispatch(slice.actions.setmyAllChallengesListError(response?.data));
      }
    } catch (error) {
      dispatch(slice.actions.setmyAllChallengesListError(error));
    }
  };
};
