// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Utils
import { EMPTY_OBJECT, EMPTY_ARRAY, LIMIT } from '@common/constants/defaults';

interface InitialState {
  inquiries: object | any;
}

const getDefaultValues = () => ({
  list: EMPTY_ARRAY,
  paginate: {
    page: 1,
    pages: 0,
    limit: LIMIT,
    total: 0,
  },
  sorting: EMPTY_OBJECT,
  refetch: false,
});

const initialState: InitialState = {
  inquiries: getDefaultValues(),
};

const slice = createSlice({
  name: 'Newsletter',
  initialState,
  reducers: {
    setInquiriesList(state, action: PayloadAction<any>) {
      state.inquiries = action.payload;
    },
  },
});

export const { setInquiriesList } = slice.actions;

export default slice.reducer;
