import { createSlice } from "@reduxjs/toolkit";

/**
 * Experience Draft Slice
 *
 * The experienceDraftSlice is a Redux slice responsible for managing draft experience data in the Redux store.
 * It provides actions to set, toggle, add, delete, and clear draft experience information.
 *
 * @type {Slice}
 */
export const experienceDraftSlice = createSlice({
  name: "experienceDraft",
  initialState: {
    jobTitle: "",
    companyName: "",
    companyPlace: "",
    startDate: "",
    endDate: "",
    isOngoing: false,
    positionFeatures: [],
    featureIdCounter: 0
  },
  reducers: {
    setJobTitle: (state, action) => {
      state.jobTitle = action.payload;
    },
    setCompanyName: (state, action) => {
      state.companyName = action.payload;
    },
    setCompanyPlace: (state, action) => {
      state.companyPlace = action.payload;
    },
    setStartDate: (state, action) => {
      state.startDate = action.payload;
    },
    setEndDate: (state, action) => {
      state.endDate = action.payload;
    },
    toogleIsOngoing: (state) => {
      state.isOngoing = !state.isOngoing;
    },
    setIsOngoing: (state) => {
      state.isOngoing = true;
    },
    resetIsOngoing: (state) => {
      state.isOngoing = false;
    },
    setPositionFeatures: (state, action) => {
      state.featureIdCounter = 0;
      action.payload.forEach((element) => {
        state.positionFeatures.push({
          id: state.featureIdCounter, feature: element
        });
        state.featureIdCounter++;
      });
    },
    addPositionFeature: (state, action) => {
      state.positionFeatures.push({
        id: state.featureIdCounter,
        feature: action.payload
      });
      state.featureIdCounter++;
    },
    deletePositionFeature: (state, action) => {
      state.positionFeatures = state.positionFeatures.filter(item => item.id !== action.payload);
    },
    clearPositionFeatures: (state) => {
      state.positionFeatures = [];
      state.featureIdCounter = 0;
    },
    clearExperienceDraft: (state) => {
      state.jobTitle = "";
      state.companyName = "";
      state.companyPlace = "";
      state.startDate = "";
      state.endDate = "";
      state.positionFeatures = [];
      state.featureIdCounter = 0;
    }

  }

});

export const {
  setJobTitle,
  setCompanyName,
  setCompanyPlace,
  setStartDate,
  setEndDate,
  toogleIsOngoing,
  setIsOngoing,
  resetIsOngoing,
  setPositionFeatures,
  addPositionFeature,
  deletePositionFeature,
  clearPositionFeatures,
  clearExperienceDraft
} = experienceDraftSlice.actions;

export const selectDraftJobTitle = (state) => state.experienceDraft.jobTitle;
export const selectDraftCompanyName = (state) => state.experienceDraft.companyName;
export const selectDraftCompanyPlace = (state) => state.experienceDraft.companyPlace;
export const selectDraftStartDate = (state) => state.experienceDraft.startDate;
export const selectDraftEndDate = (state) => state.experienceDraft.endDate;
export const selectDraftIsOngoing = (state) => state.experienceDraft.isOngoing;
export const selectDraftPositionFeatures = (state) => state.experienceDraft.positionFeatures;

export default experienceDraftSlice.reducer;
