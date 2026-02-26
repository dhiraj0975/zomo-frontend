// Libraries
import { EMPTY_ARRAY, EMPTY_OBJECT, LIMIT } from '@common/constants/defaults';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface InitialState {
  massMailRequestsList: object | any;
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
  massMailRequestsList: getDefaultValues(),
};

const slice = createSlice({
  name: 'Mass Mail Requests',
  initialState,
  reducers: {
    setMassMailRequestsList(state, action: PayloadAction<any>) {
      state.massMailRequestsList = action.payload;
    },

    setMassMailRequestsListRefetch(state, action: PayloadAction<any>) {
      state.massMailRequestsList = {
        ...state.massMailRequestsList,
        refetch: action.payload,
      };
    },
  },
});

export const { setMassMailRequestsList, setMassMailRequestsListRefetch } =
  slice.actions;

export default slice.reducer;
