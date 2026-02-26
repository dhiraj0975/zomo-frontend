// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import _filter from 'lodash/filter';
import _find from 'lodash/find';

// Utils
import {
  EMPTY_OBJECT,
  EMPTY_ARRAY,
  NULL,
  LIMIT,
} from '@common/constants/defaults';

interface InitialState {
  categoriesList: object | any;
  schedulesList: object | any;
  quizzesList: object | any;
  questionsList: object | any;
  sectionsList: object | any;
  webinarsList: object | any;
  webinarQuizList: object | any;
  assignWebinarQuiz: object | any;
  assignAllWebinar: object | any;
  assignAllWebinarQuiz: object | any;
  listingData: object | any;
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
  categoriesList: getDefaultValues(),
  schedulesList: getDefaultValues(),
  quizzesList: getDefaultValues(),
  questionsList: { ...getDefaultValues(), qzeId: NULL },
  sectionsList: { ...getDefaultValues(), qzeId: NULL },
  webinarsList: getDefaultValues(),
  webinarQuizList: { ...getDefaultValues(), wbnId: NULL },
  assignWebinarQuiz: { ...getDefaultValues(), wbnId: NULL, qzeId: NULL },
  assignAllWebinar: getDefaultValues(),
  assignAllWebinarQuiz: getDefaultValues(),
  listingData: {
    webinars: {
      list: EMPTY_ARRAY,
      refresh: false,
    },
    quizzes: {
      list: EMPTY_ARRAY,
      refresh: false,
    },
  },
};

const slice = createSlice({
  name: 'Questions',
  initialState,
  reducers: {
    // Categories
    setCategoriesList(state, action: PayloadAction<any>) {
      state.categoriesList = action.payload;
    },

    setCategoriesListRefetch(state, action: PayloadAction<any>) {
      state.categoriesList = {
        ...state.categoriesList,
        refetch: action.payload,
      };
    },

    setCategoriesListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.categoriesList = {
          ...state.categoriesList,
          list: _filter(
            state.categoriesList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.categoriesList?.list, { id: id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },

    // Schedules
    setSchedulesList(state, action: PayloadAction<any>) {
      state.schedulesList = action.payload;
    },

    setSchedulesListRefetch(state, action: PayloadAction<any>) {
      state.schedulesList = {
        ...state.schedulesList,
        refetch: action.payload,
      };
    },

    setSchedulesListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.schedulesList = {
          ...state.schedulesList,
          list: _filter(
            state.schedulesList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.schedulesList?.list, { id: id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },

    // Quizzes
    setQuizzesList(state, action: PayloadAction<any>) {
      state.quizzesList = action.payload;
    },

    setQuizzesListRefetch(state, action: PayloadAction<any>) {
      state.quizzesList = {
        ...state.quizzesList,
        refetch: action.payload,
      };
    },

    setQuizzesListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.quizzesList = {
          ...state.quizzesList,
          list: _filter(
            state.quizzesList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.quizzesList?.list, { id: id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },

    // Questions
    setQuestionsList(state, action: PayloadAction<any>) {
      state.questionsList = action.payload;
    },

    setQuestionsListRefetch(state, action: PayloadAction<any>) {
      state.questionsList = {
        ...state.questionsList,
        refetch: action.payload,
      };
    },

    setQuestionsListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.questionsList = {
          ...state.questionsList,
          list: _filter(
            state.questionsList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.questionsList?.list, { id: id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },

    // Sections
    setSectionsList(state, action: PayloadAction<any>) {
      state.sectionsList = action.payload;
    },

    setSectionsListRefetch(state, action: PayloadAction<any>) {
      state.sectionsList = {
        ...state.sectionsList,
        refetch: action.payload,
      };
    },

    setSectionsListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.sectionsList = {
          ...state.sectionsList,
          list: _filter(
            state.sectionsList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.sectionsList?.list, { id: id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },

    // Webinars
    setWebinarsList(state, action: PayloadAction<any>) {
      state.webinarsList = action.payload;
    },

    setWebinarsListRefetch(state, action: PayloadAction<any>) {
      state.webinarsList = {
        ...state.webinarsList,
        refetch: action.payload,
      };
    },

    setWebinarsListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.webinarsList = {
          ...state.webinarsList,
          list: _filter(
            state.webinarsList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.webinarsList?.list, { id: id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },

    // Webinar Quiz
    setWebinarQuizList(state, action: PayloadAction<any>) {
      state.webinarQuizList = action.payload;
    },

    setWebinarQuizListRefetch(state, action: PayloadAction<any>) {
      state.webinarQuizList = {
        ...state.webinarQuizList,
        refetch: action.payload,
      };
    },

    setWebinarQuizListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.webinarQuizList = {
          ...state.webinarQuizList,
          list: _filter(
            state.webinarQuizList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.webinarQuizList?.list, { id: id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },

    // Assign Webinar Quiz
    setAssignWebinarQuiz(state, action: PayloadAction<any>) {
      state.assignWebinarQuiz = action.payload;
    },

    // Assign Webinar
    setAssignAllWebinar(state, action: PayloadAction<any>) {
      state.assignAllWebinar = action.payload;
    },

    // Assign Webinar Quiz
    setAssignAllWebinarsQuiz(state, action: PayloadAction<any>) {
      state.assignAllWebinarQuiz = action.payload;
    },

    // Listing Data ( Webinars / Quizzes )
    setListingData(
      state,
      action: PayloadAction<{
        listingType: 'webinars' | 'quizzes';
        data?: any[];
        refresh?: boolean;
      }>
    ) {
      const { listingType, data, refresh } = action.payload;
      state.listingData[listingType].list = data;
      state.listingData[listingType].refresh = refresh || false;
    },
  },
});

export const {
  setCategoriesList,
  setCategoriesListRefetch,
  setCategoriesListActions,
  setSchedulesList,
  setSchedulesListRefetch,
  setSchedulesListActions,
  setQuizzesList,
  setQuizzesListRefetch,
  setQuizzesListActions,
  setQuestionsList,
  setQuestionsListRefetch,
  setQuestionsListActions,
  setSectionsList,
  setSectionsListRefetch,
  setSectionsListActions,
  setWebinarsList,
  setWebinarsListRefetch,
  setWebinarsListActions,
  setWebinarQuizList,
  setWebinarQuizListRefetch,
  setWebinarQuizListActions,
  setAssignWebinarQuiz,
  setAssignAllWebinar,
  setAssignAllWebinarsQuiz,
  setListingData,
} = slice.actions;

export default slice.reducer;
