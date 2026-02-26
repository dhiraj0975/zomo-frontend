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
  covid19List: object | any;
  vaccinationTypesList: object | any;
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
  covid19List: getDefaultValues(),
  vaccinationTypesList: { ...getDefaultValues(), orgId: NULL },
};

const slice = createSlice({
  name: 'Covid 19',
  initialState,
  reducers: {
    // Covid 19
    setCovid19List(state, action: PayloadAction<any>) {
      state.covid19List = action.payload;
    },

    setCovid19ListRefetch(state, action: PayloadAction<any>) {
      state.covid19List = {
        ...state.covid19List,
        refetch: action.payload,
      };
    },

    // Vaccination Types
    setVaccinationTypesList(state, action: PayloadAction<any>) {
      state.vaccinationTypesList = action.payload;
    },

    setVaccinationTypesListRefetch(state, action: PayloadAction<any>) {
      state.vaccinationTypesList = {
        ...state.vaccinationTypesList,
        refetch: action.payload,
      };
    },

    setVaccinationTypesListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.vaccinationTypesList = {
          ...state.vaccinationTypesList,
          list: _filter(
            state.vaccinationTypesList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.vaccinationTypesList?.list, {
          id: id,
        });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },
  },
});

export const {
  setCovid19List,
  setCovid19ListRefetch,
  setVaccinationTypesList,
  setVaccinationTypesListRefetch,
  setVaccinationTypesListActions,
} = slice.actions;

export default slice.reducer;
