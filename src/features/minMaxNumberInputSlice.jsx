import { createSlice } from "@reduxjs/toolkit";

/**
 * Min Max Number Input Slice
 *
 * The minMaxNumberInputSlice is a Redux slice responsible for managing minimum and maximum numbers for various input fields.
 * It provides actions to set minimum and maximum values for different input fields.
 *
 * @type {Slice}
 */
export const minMaxNumberInputSlice = createSlice({
  name: "minMaxNumberInput",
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
    setMinExperience: (state, action) => {
      state.minExperience = action.payload;
    },
    setMaxExperience: (state, action) => {
      state.maxExperience = action.payload;
    },
    setMinEducation: (state, action) => {
      state.minEducation = action.payload;
    },
    setMaxEducation: (state, action) => {
      state.maxEducation = action.payload;
    },
    setMinPositionFeature: (state, action) => {
      state.minPositionFeature = action.payload;
    },
    setMaxPositionFeature: (state, action) => {
      state.maxPositionFeature = action.payload;
    },
    setMinKeyModule: (state, action) => {
      state.minKeyModule = action.payload;
    },
    setMaxKeyModule: (state, action) => {
      state.maxKeyModule = action.payload;
    },
    setMinCompetence: (state, action) => {
      state.minCompetence = action.payload;
    },
    setMaxCompetence: (state, action) => {
      state.maxCompetence = action.payload;
    },
    setMinCertificate: (state, action) => {
      state.minCertificate = action.payload;
    },
    setMaxCertificate: (state, action) => {
      state.maxCertificate = action.payload;
    },
    setMinLanguage: (state, action) => {
      state.minLanguage = action.payload;
    },
    setMaxLanguage: (state, action) => {
      state.maxLanguage = action.payload;
    },
    setMinInterest: (state, action) => {
      state.minInterest = action.payload;
    },
    setMaxInterest: (state, action) => {
      state.maxInterest = action.payload;
    },
    setPictureMandatoriness: (state, action) => {
      state.isPictureMandatory = action.payload;
    }
  }
});

export const {
  setMinExperience, setMaxExperience, setMinEducation, setMaxEducation,
  setMinPositionFeature, setMaxPositionFeature, setMinKeyModule, setMaxKeyModule,
  setMinCompetence, setMaxCompetence, setMinCertificate, setMaxCertificate,
  setMinLanguage, setMaxLanguage, setMinInterest, setMaxInterest, setPictureMandatoriness
} = minMaxNumberInputSlice.actions;

export const selectMinExperience = (state) => state.minMaxNumberInput.minExperience;
export const selectMaxExperience = (state) => state.minMaxNumberInput.maxExperience;
export const selectMinEducation = (state) => state.minMaxNumberInput.minEducation;
export const selectMaxEducation = (state) => state.minMaxNumberInput.maxEducation;
export const selectMinPositionFeature = (state) => state.minMaxNumberInput.minPositionFeature;
export const selectMaxPositionFeature = (state) => state.minMaxNumberInput.maxPositionFeature;
export const selectMinKeyModule = (state) => state.minMaxNumberInput.minKeyModule;
export const selectMaxKeyModule = (state) => state.minMaxNumberInput.maxKeyModule;
export const selectMinCompetence = (state) => state.minMaxNumberInput.minCompetence;
export const selectMaxCompetence = (state) => state.minMaxNumberInput.maxCompetence;
export const selectMinCertificate = (state) => state.minMaxNumberInput.minCertificate;
export const selectMaxCertificate = (state) => state.minMaxNumberInput.maxCertificate;
export const selectMinLanguage = (state) => state.minMaxNumberInput.minLanguage;
export const selectMaxLanguage = (state) => state.minMaxNumberInput.maxLanguage;
export const selectMinInterest = (state) => state.minMaxNumberInput.minInterest;
export const selectMaxInterest = (state) => state.minMaxNumberInput.maxInterest;
export const selectPictureMandatoriness = (state) => state.minMaxNumberInput.PictureMandatoriness;

export default minMaxNumberInputSlice.reducer;