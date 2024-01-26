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
    positionsFeatures: [],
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
    setPositionsFeatures: (state, action) => {
      state.featureIdCounter = 0;
      action.payload.forEach((element) => {
        state.positionsFeatures.push({
          id: state.featureIdCounter, feature: element
        });
        state.featureIdCounter++;
      });
    },
    addPositionFeature: (state, action) => {
      state.positionsFeatures.push({
        id: state.featureIdCounter,
        feature: action.payload
      });
      state.featureIdCounter++;
    },
    deletePositionFeature: (state, action) => {
      state.positionsFeatures = state.positionsFeatures.filter(item => item.id !== action.payload);
    },
    clearPositionsFeatures: (state) => {
      state.positionsFeatures = [];
      state.featureIdCounter = 0;
    },
    clearExperienceDraft: (state) => {
      state.jobTitle = "";
      state.companyName = "";
      state.companyPlace = "";
      state.startDate = "";
      state.endDate = "";
      state.positionsFeatures = [];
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
  setPositionsFeatures,
  addPositionFeature,
  deletePositionFeature,
  clearPositionsFeatures,
  clearExperienceDraft
} = experienceDraftSlice.actions;

export const selectDraftJobTitle = (state) => state.experienceDraft.jobTitle;
export const selectDraftCompanyName = (state) => state.experienceDraft.companyName;
export const selectDraftCompanyPlace = (state) => state.experienceDraft.companyPlace;
export const selectDraftStartDate = (state) => state.experienceDraft.startDate;
export const selectDraftEndDate = (state) => state.experienceDraft.endDate;
export const selectDraftIsOngoing = (state) => state.experienceDraft.isOngoing;
export const selectDraftPositionsFeatures = (state) => state.experienceDraft.positionsFeatures;

export default experienceDraftSlice.reducer;
