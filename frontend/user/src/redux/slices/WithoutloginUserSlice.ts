// Libraries
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Redux
import { dispatch } from '@/redux/store';
import { EMPTY_ARRAY, EMPTY_STRING, NULL } from '@common/constants/defaults';
import { QueryFnType } from '@/api';
import _includes from 'lodash/includes';
import _uniq from 'lodash/uniq';

interface InitialState {
  formListLoading: boolean;
  formList: any;
  formListError: any;
  nextPageUrl: string;
  nextStepsDatas: any;
  userId: any;
  formType: any;
  filledData: any;
  formDataLoading: boolean;
  formData: any;
  formDataError: any;
  stepsHistory: any;
  bioMetricData: any;
  diseaseData: any;
  dentalData: any;
  optometristData: any;
  ageGenderData: any;
  tobaccoData: any;
  signatureData: any;
  confirmationData: any;
  healthCareProvider: string;
  signType: Number;
  whithoutLoginSpouseLoading: boolean;
  whithoutLoginSpouseData: any;
  whithoutLoginSpouseError: any;
}

const initialState: InitialState = {
  formListLoading: false,
  formList: EMPTY_ARRAY,
  formListError: NULL,
  nextPageUrl: EMPTY_STRING,
  nextStepsDatas: EMPTY_ARRAY,
  userId: NULL,
  formType: NULL,
  filledData: NULL,
  formDataLoading: false,
  formData: EMPTY_ARRAY,
  formDataError: NULL,
  stepsHistory: EMPTY_ARRAY,
  bioMetricData: NULL,
  diseaseData: NULL,
  dentalData: NULL,
  optometristData: NULL,
  ageGenderData: NULL,
  tobaccoData: NULL,
  signatureData: NULL,
  confirmationData: NULL,
  healthCareProvider: 'I confirm that I am a healthcare provider.',
  signType: 1,
  whithoutLoginSpouseLoading: false,
  whithoutLoginSpouseData: NULL,
  whithoutLoginSpouseError: NULL,
};

const slice = createSlice({
  name: 'WithoutloginUserSlice',
  initialState,
  reducers: {
    setFormListLoading: (state) => {
      state.formListLoading = true;
    },
    setFormList: (state, action: PayloadAction<any>) => {
      state.formListLoading = false;
      state.formList = action.payload;
    },
    hasFormListError: (state, action: PayloadAction<any>) => {
      state.formListLoading = false;
      state.formListError = action.payload;
    },

    setFormDataLoading: (state) => {
      state.formDataLoading = true;
    },

    setFormData: (state, action: PayloadAction<any>) => {
      state.formDataLoading = false;
      state.formData = action.payload;
    },

    hasFormDataError: (state, action: PayloadAction<any>) => {
      state.formDataLoading = false;
      state.formDataError = action.payload;
    },

    // ----------------------------------------------

    setnextStepsDatas: (state, action: PayloadAction<any>) => {
      state.nextStepsDatas = action.payload;
    },

    setnextPageUrl: (state, action: PayloadAction<any>) => {
      state.nextPageUrl = action.payload;
    },

    setFilledData: (state, action: PayloadAction<any>) => {
      if (state.filledData === null) {
        // If `filledData` is null, directly assign the new data
        state.filledData = action.payload;
      } else {
        // If `filledData` is not null, merge the new data with the existing data
        state.filledData = {
          ...state.filledData, // Existing data
          ...action.payload, // New data
        };
      }
    },

    setUserId: (state, action: PayloadAction<any>) => {
      state.userId = action.payload;
    },

    setformType: (state, action: PayloadAction<any>) => {
      state.formType = action.payload;
    },

    setStepsHistory: (state, action) => {
      state.stepsHistory = _uniq(['signature', ...action.payload]); // Ensure "signature" stays first and remove duplicates
    },
    addStepToHistory: (state, action) => {
      if (!_includes(state.stepsHistory, action.payload)) {
        state.stepsHistory.push(action.payload); // Add a step only if it's not already in history
      }
    },
    clearStepsHistory: (state) => {
      state.stepsHistory = ['signature']; // Reset to only "signature"
    },

    // for BioMetric
    setBioMetricData: (state, action) => {
      state.bioMetricData = action.payload;
    },

    // for Disease
    setDiseaseData: (state, action) => {
      state.diseaseData = action.payload;
    },

    // for Dental

    setDentalData: (state, action) => {
      state.dentalData = action.payload;
    },

    // for Optometrist
    setOptometristData: (state, action) => {
      state.optometristData = action.payload;
    },

    // for AgeGender
    setAgeGenderData: (state, action) => {
      state.ageGenderData = action.payload;
    },

    // for tobacco
    setTobaccoData: (state, action) => {
      state.tobaccoData = action.payload;
    },

    // for Signature
    setSignatureData: (state, action) => {
      state.signatureData = action.payload;
    },

    // for confirmation
    setConfirmationData: (state, action) => {
      state.confirmationData = action.payload;
    },

    // for healthCareProvider
    setHealthCareProvider: (state, action) => {
      state.healthCareProvider = action.payload;
    },

    // for signType
    setSignType: (state, action) => {
      state.signType = action.payload;
    },

    // for WhithoutLogin Spouse

    setWhithoutLoginSpouseLoading(state) {
      state.whithoutLoginSpouseLoading = true;
    },

    setWhithoutLoginSpouseData(state, action: PayloadAction<any>) {
      state.whithoutLoginSpouseLoading = false;
      state.whithoutLoginSpouseData = action.payload;
      state.whithoutLoginSpouseError = null;
    },

    hasWhithoutLoginSpouseError(state, action: PayloadAction<any>) {
      state.whithoutLoginSpouseLoading = false;
      state.whithoutLoginSpouseError = action.payload;
    },
  },
});

export const {
  setUserId,
  setFormList,
  setformType,
  setnextPageUrl,
  setFormData,
  setFilledData,
  setStepsHistory,
  addStepToHistory,
  clearStepsHistory,
  setnextStepsDatas,
  // ----------------------------------------------
  setBioMetricData,
  setDiseaseData,
  setDentalData,
  setOptometristData,
  setAgeGenderData,
  setTobaccoData,
  setSignatureData,
  setConfirmationData,
  setHealthCareProvider,
  setSignType,
} = slice.actions;

export const getFormList = (getListQuery: QueryFnType) => {
  return async () => {
    dispatch(slice.actions.setFormListLoading());
    try {
      const response = await getListQuery('/form/form-list', {
        fillType: 3,
      });
      if (response?.data?.success === 1) {
        dispatch(
          slice.actions.setFormList(response?.data?.data || EMPTY_ARRAY)
        );
      } else {
        dispatch(slice.actions.hasFormListError(response?.data));
      }
    } catch (error) {
      dispatch(slice.actions.hasFormListError(error));
    }
  };
};

export const getFormData = (getListQuery: QueryFnType, props: any) => {
  return async () => {
    dispatch(slice.actions.setFormDataLoading());
    try {
      const response = await getListQuery('/form/form-steps', {
        ...props,
      });
      if (response?.data?.success === 1) {
        dispatch(
          slice.actions.setFormData(
            response?.data?.data?.nextStepsDatas || EMPTY_ARRAY
          )
        );
      } else {
        dispatch(slice.actions.hasFormDataError(response?.data));
      }
    } catch (error) {
      dispatch(slice.actions.hasFormDataError(error));
    }
  };
};

// getSpouseData
export const getWhithoutLoginSpouseData = (
  getListQuery: QueryFnType,
  props: any
) => {
  return async () => {
    dispatch(slice.actions.setWhithoutLoginSpouseLoading());
    try {
      const response = await getListQuery('/spouse/get-one-spouse', {
        ...props,
      });
      const { success, data } = response?.data;
      if (success === 1) {
        dispatch(slice.actions.setWhithoutLoginSpouseData(data));
      } else {
        dispatch(slice.actions.hasWhithoutLoginSpouseError(response?.data));
      }
    } catch (error) {
      dispatch(slice.actions.hasWhithoutLoginSpouseError(error));
    }
  };
};

export default slice.reducer;
