// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Utils
import {
  EMPTY_OBJECT,
  EMPTY_ARRAY,
  LIMIT,
  NULL,
} from '@common/constants/defaults';

interface InitialState {
  biometricsList: object | any;
  userBiometricsList: object | any;
  dentalVisitsList: object | any;
  optometryVisitsList: object | any;
  diseasesList: object | any;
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
  biometricsList: getDefaultValues(),
  userBiometricsList: { ...getDefaultValues(), usrId: NULL },
  dentalVisitsList: getDefaultValues(),
  optometryVisitsList: getDefaultValues(),
  diseasesList: getDefaultValues(),
};

const slice = createSlice({
  name: 'Physician',
  initialState,
  reducers: {
    // Biometrics
    setBiometricsList(state, action: PayloadAction<any>) {
      state.biometricsList = action.payload;
    },

    setBiometricsListRefetch(state, action: PayloadAction<any>) {
      state.biometricsList = {
        ...state.biometricsList,
        refetch: action.payload,
      };
    },

    // View User Biometric
    setUserBiometricsList(state, action: PayloadAction<any>) {
      state.userBiometricsList = action.payload;
    },

    setUserBiometricsListRefetch(state, action: PayloadAction<any>) {
      state.userBiometricsList = {
        ...state.userBiometricsList,
        refetch: action.payload,
      };
    },

    // Dental Visits
    setDentalVisitsList(state, action: PayloadAction<any>) {
      state.dentalVisitsList = action.payload;
    },

    setDentalVisitsListRefetch(state, action: PayloadAction<any>) {
      state.dentalVisitsList = {
        ...state.dentalVisitsList,
        refetch: action.payload,
      };
    },

    // Optometry Visits
    setOptometryVisitsList(state, action: PayloadAction<any>) {
      state.optometryVisitsList = action.payload;
    },

    setOptometryVisitsListRefetch(state, action: PayloadAction<any>) {
      state.optometryVisitsList = {
        ...state.optometryVisitsList,
        refetch: action.payload,
      };
    },

    // Diseases
    setDiseasesList(state, action: PayloadAction<any>) {
      state.diseasesList = action.payload;
    },

    setDiseasesListRefetch(state, action: PayloadAction<any>) {
      state.diseasesList = {
        ...state.diseasesList,
        refetch: action.payload,
      };
    },
  },
});

export const {
  setBiometricsList,
  setBiometricsListRefetch,
  setUserBiometricsList,
  setUserBiometricsListRefetch,
  setDentalVisitsList,
  setDentalVisitsListRefetch,
  setOptometryVisitsList,
  setOptometryVisitsListRefetch,
  setDiseasesList,
  setDiseasesListRefetch,
} = slice.actions;

export default slice.reducer;
