// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Redux
import { dispatch } from '@/redux/store';
import { QueryFnType } from '@/api';
import { EMPTY_ARRAY } from '@common/constants/defaults';

interface InitialState {
  hraListLoading: boolean;
  hraListError: any;
  hraListData: any[];
  assSettingListLoading: boolean;
  assSettingListError: any;
  assSettingListData: any[];
  questionListLoading: boolean;
  questionListError: any;
  questionListData: any[];
  ehatabListLoading: boolean;
  ehatabListError: any;
  ehatabListData: any[];
}

const initialState: InitialState = {
  hraListLoading: false,
  hraListError: null,
  hraListData: [],
  assSettingListLoading: false,
  assSettingListError: null,
  assSettingListData: [],
  questionListLoading: false,
  questionListError: null,
  questionListData: [],
  ehatabListLoading: false,
  ehatabListError: null,
  ehatabListData: [],
};

const slice = createSlice({
  name: 'HealthData',
  initialState,
  reducers: {
    //HRA List reducers
    sethraListLoading: (state) => {
      state.hraListLoading = true;
      state.hraListError = null;
    },
    sethraListData: (state, action: PayloadAction<any>) => {
      state.hraListLoading = false;
      state.hraListData = action.payload;
      state.hraListError = null;
    },
    sethraListError: (state, action: PayloadAction<any>) => {
      state.hraListLoading = false;
      state.hraListError = action.payload;
    },

    //assesment setting reducers
    setassSettingLoading: (state) => {
      state.assSettingListLoading = true;
      state.assSettingListError = null;
    },
    setassSettingData: (state, action: PayloadAction<any>) => {
      state.assSettingListLoading = false;
      state.assSettingListData = action.payload;
      state.assSettingListError = null;
    },
    setassSettingError: (state, action: PayloadAction<any>) => {
      state.assSettingListLoading = false;
      state.assSettingListError = action.payload;
    },

    //Question List reducers
    setQuestionListLoading: (state) => {
      state.questionListLoading = true;
      state.questionListError = null;
    },
    setQuestionListData: (state, action: PayloadAction<any>) => {
      state.questionListLoading = false;
      state.questionListData = action.payload;
      state.questionListError = null;
    },
    setQuestionListError: (state, action: PayloadAction<any>) => {
      state.questionListLoading = false;
      state.questionListError = action.payload;
    },

    //EHA Tab List reducers
    setEhaTabListLoading: (state) => {
      state.ehatabListLoading = true;
      state.ehatabListError = null;
    },
    setEhaTabListData: (state, action: PayloadAction<any>) => {
      state.ehatabListLoading = false;
      state.ehatabListData = action.payload;
      state.ehatabListError = null;
    },
    setEhaTabListError: (state, action: PayloadAction<any>) => {
      state.ehatabListLoading = false;
      state.ehatabListError = action.payload;
    },
  },
});

export default slice.reducer;

export const fetchHraList = (getListQuery: QueryFnType, userId: any) => {
  return async () => {
    dispatch(slice.actions.sethraListLoading());
    try {
      const response = await getListQuery(
        '/health-assessment/assessments/hra-list',
        {
          user_id: userId,
        }
      );
      const { success, data } = response?.data;
      if (success === 1) {
        dispatch(slice.actions.sethraListData(data || EMPTY_ARRAY));
      } else {
        dispatch(slice.actions.sethraListError(response?.data));
      }
    } catch (error) {
      dispatch(slice.actions.sethraListError(error));
    }
  };
};

export const getAssesmentSettings = (
  getListQuery: QueryFnType,
  organization_id: any
) => {
  return async () => {
    dispatch(slice.actions.setassSettingLoading());
    try {
      const response = await getListQuery(
        '/health-assessment/settings/get-one',
        {
          organization_id: organization_id,
          flag: 1,
        }
      );
      const { success, data } = response?.data;
      if (success === 1) {
        dispatch(slice.actions.setassSettingData(data || EMPTY_ARRAY));
      } else {
        dispatch(slice.actions.setassSettingError(response?.data));
      }
    } catch (error) {
      dispatch(slice.actions.setassSettingError(error));
    }
  };
};

export const getQuestionList = (
  getListQuery: QueryFnType,
  org_id: any,
  questioncat_id: any,
  user_id: any
) => {
  return async () => {
    dispatch(slice.actions.setQuestionListLoading());
    try {
      const response = await getListQuery('/health-assessment/questions/list', {
        org_id: org_id,
        questioncat_id: questioncat_id,
        user_id: user_id,
      });
      const { success, data } = response?.data;
      if (success === 1) {
        dispatch(slice.actions.setQuestionListData(data || EMPTY_ARRAY));
      } else {
        dispatch(slice.actions.setQuestionListError(response?.data));
      }
    } catch (error) {
      dispatch(slice.actions.setQuestionListError(error));
    }
  };
};

export const getEhaTabsList = (getListQuery: QueryFnType, org_id: any) => {
  return async () => {
    dispatch(slice.actions.setEhaTabListLoading());
    try {
      const response = await getListQuery('/health-assessment/tabs/list', {
        org_id: org_id,
      });

      const { success, data } = response?.data;
      if (success === 1) {
        dispatch(slice.actions.setEhaTabListData(data || EMPTY_ARRAY));
      } else {
        dispatch(slice.actions.setEhaTabListError(response?.data));
      }
    } catch (error) {
      dispatch(slice.actions.setEhaTabListError(error));
    }
  };
};
