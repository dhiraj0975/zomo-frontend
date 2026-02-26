// Libraries
import {
  EMPTY_ARRAY,
  EMPTY_OBJECT,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import _find from 'lodash/find';
import _filter from 'lodash/filter';

interface InitialState {
  reportTableData: any;
  automaticReportData: any;
  preloadedContent: any;
  reportDownloadPaginate?: any;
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
  reportTableData: getDefaultValues(),
  automaticReportData: getDefaultValues(),
  reportDownloadPaginate: getDefaultValues(),

  preloadedContent: NULL,
};

const slice = createSlice({
  name: 'report',
  initialState,
  reducers: {
    setReportTableData(state, action: PayloadAction<any>) {
      state.reportTableData = action.payload;
    },
    setAutomaticReportData(state, action: PayloadAction<any>) {
      state.automaticReportData = action.payload;
    },
    setAutomaticReportDataRefetch(state, action: PayloadAction<any>) {
      state.automaticReportData = {
        ...state.automaticReportData,
        refetch: action.payload,
      };
    },
    setAutomaticReportDataActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.automaticReportData = {
          ...state.automaticReportData,
          list: _filter(
            state.automaticReportData?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.automaticReportData?.list, { id: id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },
    setReportDownloadPaginate(state, action: PayloadAction<any>) {
      state.reportDownloadPaginate = action.payload;
    },
    setReportDownloadPaginateRefetch(state, action: PayloadAction<any>) {
      state.reportDownloadPaginate = {
        ...state.reportDownloadPaginate,
        refetch: action.payload,
      };
    },
    setReportDownloadPaginateActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      const targetReport = _find(state.reportDownloadPaginate?.list, { id });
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

    setPreloadedContent(state, action: PayloadAction<any>) {
      state.preloadedContent = action.payload;
    },
  },
});

export const {
  setReportTableData,
  setAutomaticReportData,
  setAutomaticReportDataRefetch,
  setAutomaticReportDataActions,
  setPreloadedContent,
  setReportDownloadPaginate,
  setReportDownloadPaginateRefetch,
  setReportDownloadPaginateActions,
} = slice.actions;

export default slice.reducer;
