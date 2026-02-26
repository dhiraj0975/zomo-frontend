// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Utils
import { EMPTY_ARRAY, EMPTY_OBJECT, LIMIT } from '@common/constants/defaults';

interface InitialState {
  submittedFormsList: object | any;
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
  submittedFormsList: getDefaultValues(),
};

const slice = createSlice({
  name: 'Submitted Forms',
  initialState,
  reducers: {
    // Submitted Forms
    setSubmittedFormsList(state, action: PayloadAction<any>) {
      state.submittedFormsList = action.payload;
    },

    setSubmittedFormsListRefetch(state, action: PayloadAction<any>) {
      state.submittedFormsList = {
        ...state.submittedFormsList,
        refetch: action.payload,
      };
    },
  },
});

export const { setSubmittedFormsList, setSubmittedFormsListRefetch } =
  slice.actions;

export default slice.reducer;
