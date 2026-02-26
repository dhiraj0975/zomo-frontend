// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface InitialState {
  activitiesVisible: boolean;
}

const initialState: InitialState = {
  activitiesVisible: true,
};

const slice = createSlice({
  name: 'myplan',
  initialState,
  reducers: {
    setActivitiesVisible(state, action: PayloadAction<boolean>) {
      state.activitiesVisible = action.payload;
    },
  },
});

export const { setActivitiesVisible } = slice.actions;
export default slice.reducer;
