// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Utils
import { EMPTY_ARRAY, LIMIT } from '@common/constants/defaults';

interface InitialState {
  quizzesList: any;
  webinarQuizList: any;
}

const initialState: InitialState = {
  quizzesList: {
    list: EMPTY_ARRAY,
    categories: EMPTY_ARRAY,
    categoryId: 0,
    refresh: false,
  },
  webinarQuizList: {
    list: EMPTY_ARRAY,
    paginate: {
      page: 1,
      pages: 0,
      limit: LIMIT,
      total: 0,
    },
    filters: false,
  },
};

const slice = createSlice({
  name: 'Quizzes',
  initialState,
  reducers: {
    setQuizList(state, action: PayloadAction<any>) {
      state.quizzesList = action.payload;
    },

    setQuizzesListRefetch(state, action: PayloadAction<any>) {
      state.quizzesList = {
        ...state.quizzesList,
        refresh: action.payload,
      };
    },

    setWebinarQuizList(state, action: PayloadAction<any>) {
      state.webinarQuizList = action.payload;
    },
  },
});

export const { setQuizList, setQuizzesListRefetch, setWebinarQuizList } =
  slice.actions;

export default slice.reducer;
