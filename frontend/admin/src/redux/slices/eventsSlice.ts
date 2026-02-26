// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import _map from 'lodash/map';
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
  categoriesList: object | any;
  eventsList: object | any;
  timeSlotsList: object | any;
  slotsList: object | any;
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
  eventsList: getDefaultValues(),
  timeSlotsList: { ...getDefaultValues(), evtId: NULL },
  slotsList: { ...getDefaultValues(), evtId: NULL, sltId: NULL },
};

const slice = createSlice({
  name: 'Events',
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
      const { id } = action.payload;
      state.categoriesList = {
        ...state.categoriesList,
        list: _filter(
          state.categoriesList?.list,
          (record: any) => record.id !== id
        ),
      };
    },

    // Events
    setEventsList(state, action: PayloadAction<any>) {
      state.eventsList = action.payload;
    },

    setEventsListRefetch(state, action: PayloadAction<any>) {
      state.eventsList = {
        ...state.eventsList,
        refetch: action.payload,
      };
    },

    setEventsListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      let updatedList = state.eventsList?.list;
      if (actionName === 'unregistered') {
        updatedList = _map(updatedList, (event: any) => ({
          ...event,
          booking_count:
            event.id === id ? event.booking_count - 1 : event.booking_count,
        }));
      } else if (actionName === 'delete') {
        updatedList = _filter(updatedList, (event: any) => event.id !== id);
      } else {
        const updateRecord = _find(updatedList, { id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
      state.eventsList = {
        ...state.eventsList,
        list: updatedList,
      };
    },

    // Time Slots
    setTimeSlotsList(state, action: PayloadAction<any>) {
      state.timeSlotsList = action.payload;
    },

    setTimeSlotsListRefetch(state, action: PayloadAction<any>) {
      state.timeSlotsList = {
        ...state.timeSlotsList,
        refetch: action.payload,
      };
    },

    setTimeSlotsListActions(state, action: PayloadAction<any>) {
      const { id } = action.payload;
      state.timeSlotsList = {
        ...state.timeSlotsList,
        list: _filter(
          state.timeSlotsList?.list,
          (record: any) => record.id !== id
        ),
      };
    },

    // Slots
    setSlotsList(state, action: PayloadAction<any>) {
      state.slotsList = action.payload;
    },

    setSlotsListActions(state, action: PayloadAction<any>) {
      const { actionName, id, fieldName, newValues } = action.payload;
      if (actionName === 'delete') {
        state.slotsList = {
          ...state.slotsList,
          list: _filter(
            state.slotsList?.list,
            (record: any) => record.id !== id
          ),
        };
      } else {
        const updateRecord = _find(state.slotsList?.list, { id: id });
        if (updateRecord) {
          updateRecord[fieldName] = newValues;
        }
      }
    },
  },
});

export const {
  setCategoriesList,
  setCategoriesListRefetch,
  setCategoriesListActions,
  setEventsList,
  setEventsListRefetch,
  setEventsListActions,
  setTimeSlotsList,
  setTimeSlotsListRefetch,
  setTimeSlotsListActions,
  setSlotsList,
  setSlotsListActions,
} = slice.actions;

export default slice.reducer;
