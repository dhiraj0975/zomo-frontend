// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Utils
import { NULL } from '@common/constants/defaults';

interface InitialState {
  dashboardDetails: null | any;
}

const initialState: InitialState = {
  dashboardDetails: {
    details: NULL,
    refetch: false,
  },
};

const slice = createSlice({
  name: 'Dashboard',
  initialState,
  reducers: {
    setDashboardDetails(state, action: PayloadAction<any>) {
      state.dashboardDetails = action.payload;
    },

    setDashboardDetailsRefetch(state, action: PayloadAction<any>) {
      state.dashboardDetails = {
        ...state.dashboardDetails,
        refetch: action.payload,
      };
    },
  },
});

export const { setDashboardDetails, setDashboardDetailsRefetch } =
  slice.actions;

export default slice.reducer;
