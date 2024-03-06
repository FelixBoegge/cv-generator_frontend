import { createSlice } from "@reduxjs/toolkit";

/**
 * Min Max Number Input Slice
 *
 * The minMaxNumberInputSlice is a Redux slice responsible for managing minimum and maximum numbers for various input fields.
 * It provides actions to set minimum and maximum values for different input fields.
 *
 * @type {Slice}
 */
export const inputRulesSlice = createSlice({
  name: "inputRules",
  initialState: {
    minExperience: 1,
    maxExperience: 1,
    minEducation: 1,
    maxEducation: 1,
    minPositionFeature: 1,
    maxPositionFeature: 1,
    minKeyModule: 1,
    maxKeyModule: 1,
    minCompetence: 1,
    maxCompetence: 1,
    minCertificate: 1,
    maxCertificate: 1,
    minLanguage: 1,
    maxLanguage: 1,
    minInterest: 1,
    maxInterest: 1,
    isPictureMandatory: false,
  },
  reducers: {
    setInputRules: (state, action) => {
      state.minExperience = action.payload.minExperience;
      state.maxExperience = action.payload.maxExperience;
      state.minEducation = action.payload.minEducation;
      state.maxEducation = action.payload.maxEducation;
      state.minPositionFeature = action.payload.minPositionFeature;
      state.maxPositionFeature = action.payload.maxPositionFeature;
      state.minKeyModule = action.payload.minKeyModule;
      state.maxKeyModule = action.payload.maxKeyModule;
      state.minCompetence = action.payload.minCompetence;
      state.maxCompetence = action.payload.maxCompetence;
      state.minCertificate = action.payload.minCertificate;
      state.maxCertificate = action.payload.maxCertificate;
      state.minLanguage = action.payload.minLanguage;
      state.maxLanguage = action.payload.maxLanguage;
      state.minInterest = action.payload.minInterest;
      state.maxInterest = action.payload.maxInterest;
      state.isPictureMandatory = action.payload.pictureMandatory;
    },
    resetInputRules: (state) => {
      state.minExperience = 1;
      state.maxExperience = 1;
      state.minEducation = 1;
      state.maxEducation = 1;
      state.minPositionFeature = 1;
      state.maxPositionFeature = 1;
      state.minKeyModule = 1;
      state.maxKeyModule = 1;
      state.minCompetence = 1;
      state.maxCompetence = 1;
      state.minCertificate = 1;
      state.maxCertificate = 1;
      state.minLanguage = 1;
      state.maxLanguage = 1;
      state.minInterest = 1;
      state.maxInterest = 1;
      state.isPictureMandatory = false;
    }
  }
});

export const { setInputRules, resetInputRules } = inputRulesSlice.actions;

export const selectIsPictureMandatory = (state) => state.inputRuiles.isPictureMandatory;
export const selectInputRules = (state) => state.inputRules;

export default inputRulesSlice.reducer;