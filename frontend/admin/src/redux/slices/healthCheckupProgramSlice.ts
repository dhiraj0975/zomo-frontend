// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import _find from 'lodash/find';

// Utils
import { EMPTY_OBJECT, EMPTY_ARRAY, LIMIT } from '@common/constants/defaults';

interface InitialState {
  formInstructionsList: object | any;
  questionnaireSettingsList: object | any;
  ageGenderPreventiveCareReportList: object | any;
  importUsers: object | any;
  errorCodesList: any[];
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
  formInstructionsList: getDefaultValues(),
  questionnaireSettingsList: getDefaultValues(),
  ageGenderPreventiveCareReportList: getDefaultValues(),
  importUsers: getDefaultValues(),
  errorCodesList: EMPTY_ARRAY,
};

const slice = createSlice({
  name: 'Health Checkup Program',
  initialState,
  reducers: {
    // Form Instructions
    setFormInstructionsList(state, action: PayloadAction<any>) {
      state.formInstructionsList = action.payload;
    },

    setFormInstructionsListRefetch(state, action: PayloadAction<any>) {
      state.formInstructionsList = {
        ...state.formInstructionsList,
        refetch: action.payload,
      };
    },

    // Questionnaire Settings
    setQuestionnaireSettingsList(state, action: PayloadAction<any>) {
      state.questionnaireSettingsList = action.payload;
    },

    setQuestionnaireSettingsActions(state, action: PayloadAction<any>) {
      const { id, fieldName, newValues } = action.payload;
      const updateRecord = _find(
        state.questionnaireSettingsList?.list,
        (record: any) => record?.questionnairesettings?.id === id
      );
      if (updateRecord) {
        if (updateRecord['questionnairesettings']) {
          updateRecord['questionnairesettings'][fieldName] = newValues;
        }
      }
    },

    // Age Gender Report
    setAgeGenderPreventiveCareReportList(state, action: PayloadAction<any>) {
      state.ageGenderPreventiveCareReportList = action.payload;
    },

    // Import Users
    setImportUsers(state, action: PayloadAction<any>) {
      state.importUsers = action.payload;
    },

    setErrorCodesList(state, action: PayloadAction<any>) {
      state.errorCodesList = action.payload;
    },

    setImportUsersRefetch(state, action: PayloadAction<any>) {
      state.importUsers = {
        ...state.importUsers,
        refetch: action.payload,
      };
    },
  },
});

export const {
  setFormInstructionsList,
  setFormInstructionsListRefetch,
  setQuestionnaireSettingsList,
  setQuestionnaireSettingsActions,
  setAgeGenderPreventiveCareReportList,
  setImportUsers,
  setErrorCodesList,
  setImportUsersRefetch,
} = slice.actions;

export default slice.reducer;
