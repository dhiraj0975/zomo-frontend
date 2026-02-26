// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import _filter from 'lodash/filter';
import _find from 'lodash/find';

// Utils
import { EMPTY_OBJECT, EMPTY_ARRAY, LIMIT } from '@common/constants/defaults';

interface InitialState {
  reportDownloadList: object | any;
  automaticReportList: object | any;
  organizationCensusDetailsList: object | any;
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
  reportDownloadList: getDefaultValues(),
  automaticReportList: getDefaultValues(),
  organizationCensusDetailsList: getDefaultValues(),
};

const slice = createSlice({
  name: 'Report',
  initialState,
  reducers: {
    // Report Download
    setReportDownloadList(state, action: PayloadAction<any>) {
      state.reportDownloadList = action.payload;
    },

    setReportDownloadListRefetch(state, action: PayloadAction<any>) {
      state.reportDownloadList = {
        ...state.reportDownloadList,
        refetch: action.payload,
      };
    },

    setReportDownloadListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      const targetReport = _find(state.reportDownloadList?.list, { id });
      if (!targetReport) return;
      switch (actionName) {
        case 'download':
          targetReport[fieldName] = targetReport[fieldName] + 1;
          break;
        default:
          targetReport[fieldName] = newValues;
          break;
      }
    },

    // Automatic Report
    setAutomaticReportList(state, action: PayloadAction<any>) {
      state.automaticReportList = action.payload;
    },

    setAutomaticReportListRefetch(state, action: PayloadAction<any>) {
      state.automaticReportList = {
        ...state.automaticReportList,
        refetch: action.payload,
      };
    },

    setAutomaticReportListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.automaticReportList = {
          ...state.automaticReportList,
          list: _filter(
            state.automaticReportList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.automaticReportList?.list, { id: id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },

    // Import Request
    setOrganizationCensusDetailsList(state, action: PayloadAction<any>) {
      state.organizationCensusDetailsList = action.payload;
    },
  },
});

export const {
  setReportDownloadList,
  setReportDownloadListRefetch,
  setReportDownloadListActions,
  setAutomaticReportList,
  setAutomaticReportListRefetch,
  setAutomaticReportListActions,
  setOrganizationCensusDetailsList,
} = slice.actions;

export default slice.reducer;
