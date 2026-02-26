// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Utils
import { EMPTY_OBJECT, EMPTY_ARRAY, LIMIT } from '@common/constants/defaults';

interface InitialState {
  careersList: object | any;
  inquiriesList: object | any;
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
  careersList: getDefaultValues(),
  inquiriesList: getDefaultValues(),
};

const slice = createSlice({
  name: 'Marketing Website',
  initialState,
  reducers: {
    // Careers
    setCareersList(state, action: PayloadAction<any>) {
      state.careersList = action.payload;
    },

    // Inquiries
    setInquiriesList(state, action: PayloadAction<any>) {
      state.inquiriesList = action.payload;
    },
  },
});

export const { setCareersList, setInquiriesList } = slice.actions;

export default slice.reducer;
