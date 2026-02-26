// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import _filter from 'lodash/filter';
import _find from 'lodash/find';

// Utils
import { EMPTY_OBJECT, EMPTY_ARRAY, LIMIT } from '@common/constants/defaults';

interface InitialState {
  fitbitUsers: object | any;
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
  fitbitUsers: getDefaultValues(),
};

const slice = createSlice({
  name: 'Trackers',
  initialState,
  reducers: {
    setFitbitUsersList(state, action: PayloadAction<any>) {
      state.fitbitUsers = action.payload;
    },
  },
});

export const { setFitbitUsersList } = slice.actions;

export default slice.reducer;
