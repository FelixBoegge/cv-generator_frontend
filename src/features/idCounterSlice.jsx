import { createSlice } from "@reduxjs/toolkit";

/**
 * ID Counter Slice
 *
 * The idCounterSlice is a Redux slice responsible for managing ID counters for various entities in the Redux store.
 * It provides actions to increment ID counters for experiences, educations, skills, certificates, languages, and interests.
 *
 * @type {Slice}
 */
export const idCounterSlice = createSlice({
  name: 'idCounter',
  initialState: {
    experienceIdCounter: 0,
    educationIdCounter: 0,
    skillIdCounter: 0,
    certificateIdCounter: 0,
    languageIdCounter: 0,
    interestIdCounter: 0
  },
  reducers: {
    incrementExperienceIdCounter: (state) => {
      state.experienceIdCounter += 1;
    },
    incrementEducationIdCounter: (state) => {
      state.educationIdCounter += 1;
    },
    incrementSkillIdCounter: (state) => {
      state.skillIdCounter += 1;
    },
    incrementCertificateIdCounter: (state) => {
      state.certificateIdCounter += 1;
    },
    incrementLanguageIdCounter: (state) => {
      state.languageIdCounter += 1;
    },
    incrementInterestIdCounter: (state) => {
      state.interestIdCounter += 1;
    }
  }

})

export const { 
  incrementExperienceIdCounter,
  incrementEducationIdCounter,
  incrementSkillIdCounter,
  incrementCertificateIdCounter,
  incrementLanguageIdCounter,
  incrementInterestIdCounter
 } = idCounterSlice.actions;

export const selectIdCounter = (state) => state.idCounter;

export default idCounterSlice.reducer;