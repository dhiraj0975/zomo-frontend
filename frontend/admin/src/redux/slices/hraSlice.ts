// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import _filter from 'lodash/filter';
import _find from 'lodash/find';

// Utils
import {
  EMPTY_OBJECT,
  EMPTY_ARRAY,
  LIMIT,
  NULL,
} from '@common/constants/defaults';

interface InitialState {
  settingsList: object | any;
  copyList: object | any;
  usersList: object | any;
  requestList: object | any;
  questionsList: any;
  changeQuestionsOrderList: any;
  questionOptionsList: object | any;
  changeQuestionOptionsOrderList: any;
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
  settingsList: getDefaultValues(),
  copyList: getDefaultValues(),
  usersList: getDefaultValues(),
  requestList: getDefaultValues(),
  questionsList: EMPTY_ARRAY,
  changeQuestionsOrderList: EMPTY_ARRAY,
  questionOptionsList: { ...getDefaultValues(), qusId: NULL },
  changeQuestionOptionsOrderList: {
    list: EMPTY_ARRAY,
    refetch: false,
    qusId: NULL,
  },
};

const slice = createSlice({
  name: 'HRA',
  initialState,
  reducers: {
    // Settings
    setSettingsList(state, action: PayloadAction<any>) {
      state.settingsList = action.payload;
    },

    setSettingsListActions(state, action: PayloadAction<any>) {
      const { id, fieldName, newValues } = action.payload;
      const updateRecord = _find(state.settingsList?.list, { id: id });
      if (updateRecord) {
        if (updateRecord['company_settings']) {
          updateRecord['company_settings'][fieldName] = newValues;
        }
      }
    },

    // Copy
    setCopyList(state, action: PayloadAction<any>) {
      state.copyList = action.payload;
    },

    setCopyListActions(state, action: PayloadAction<any>) {
      const { id } = action.payload;
      state.copyList = {
        ...state.copyList,
        list: _filter(state.copyList?.list, (record: any) => record.id !== id),
      };
    },

    // Users
    setUsersList(state, action: PayloadAction<any>) {
      state.usersList = action.payload;
    },

    // Request
    setRequestList(state, action: PayloadAction<any>) {
      state.requestList = action.payload;
    },

    // Question
    setQuestionsList(state, action: PayloadAction<any>) {
      const { id, data } = action.payload;
      return {
        ...state,
        questionsList: {
          ...state.questionsList,
          [id]: data,
        },
      };
    },

    setChangeQuestionsOrderList(state, action: PayloadAction<any>) {
      const { id, data } = action.payload;
      return {
        ...state,
        changeQuestionsOrderList: {
          ...state.changeQuestionsOrderList,
          [id]: data,
        },
      };
    },

    setQuestionsListRefetch(state, action: PayloadAction<any>) {
      const { id, status } = action.payload;
      return {
        ...state,
        questionsList: {
          ...state.questionsList,
          [id]: {
            ...state.questionsList[id],
            refetch: status,
          },
        },
      };
    },

    setChangeQuestionsOrderListRefetch(state, action: PayloadAction<any>) {
      const { id, status } = action.payload;
      return {
        ...state,
        changeQuestionsOrderList: {
          ...state.changeQuestionsOrderList,
          [id]: {
            ...state.changeQuestionsOrderList[id],
            refetch: status,
          },
        },
      };
    },

    // Question Options
    setQuestionOptionsList(state, action: PayloadAction<any>) {
      state.questionOptionsList = action.payload;
    },

    setChangeQuestionOptionsOrderList(state, action: PayloadAction<any>) {
      state.changeQuestionOptionsOrderList = action.payload;
    },

    setQuestionOptionsListRefetch(state, action: PayloadAction<any>) {
      state.questionOptionsList = {
        ...state.questionOptionsList,
        refetch: action.payload,
      };
    },

    setChangeQuestionOptionsOrderListRefetch(
      state,
      action: PayloadAction<any>
    ) {
      state.changeQuestionOptionsOrderList = {
        ...state.changeQuestionOptionsOrderList,
        refetch: action.payload,
      };
    },

    setQuestionOptionsListActions(state, action: PayloadAction<any>) {
      const { id } = action.payload;
      state.questionOptionsList = {
        ...state.questionOptionsList,
        list: _filter(
          state.questionOptionsList?.list,
          (record: any) => record.id !== id
        ),
      };
    },
  },
});

export const {
  setSettingsList,
  setSettingsListActions,
  setCopyList,
  setCopyListActions,
  setUsersList,
  setRequestList,
  setQuestionsList,
  setChangeQuestionsOrderList,
  setQuestionsListRefetch,
  setChangeQuestionsOrderListRefetch,
  setQuestionOptionsList,
  setChangeQuestionOptionsOrderList,
  setQuestionOptionsListRefetch,
  setChangeQuestionOptionsOrderListRefetch,
  setQuestionOptionsListActions,
} = slice.actions;

export default slice.reducer;
