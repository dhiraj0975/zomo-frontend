// Libraries
import {
  EMPTY_ARRAY,
  EMPTY_OBJECT,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface InitialState {
  assignedChampionModules: any;
  assignedOrganizations: object | any;
  assignedLocations: object | any;
  assignedDepartments: object | any;
  assignedStates: object | any;
  assignedCities: object | any;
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
  assignedChampionModules: NULL,
  assignedOrganizations: getDefaultValues(),
  assignedLocations: getDefaultValues(),
  assignedDepartments: getDefaultValues(),
  assignedStates: getDefaultValues(),
  assignedCities: getDefaultValues(),
};

const slice = createSlice({
  name: 'championRole',
  initialState,
  reducers: {
    setAssignedChampionModules(state, action: PayloadAction<any>) {
      state.assignedChampionModules = action.payload;
    },
    setAssignedOrganization(state, action: PayloadAction<object>) {
      state.assignedOrganizations = action.payload;
    },
    setAssignedLocations(state, action: PayloadAction<object>) {
      state.assignedLocations = action.payload;
    },
    setAssignedDepartments(state, action: PayloadAction<object>) {
      state.assignedDepartments = action.payload;
    },
    setAssignedStates(state, action: PayloadAction<object>) {
      state.assignedStates = action.payload;
    },
    setAssignedCities(state, action: PayloadAction<object>) {
      state.assignedCities = action.payload;
    },
  },
});

export const {
  setAssignedChampionModules,
  setAssignedOrganization,
  setAssignedLocations,
  setAssignedDepartments,
  setAssignedStates,
  setAssignedCities,
} = slice.actions;

export default slice.reducer;
