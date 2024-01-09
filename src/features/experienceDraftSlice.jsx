import { createSlice } from "@reduxjs/toolkit";

export const experienceDraftSlice = createSlice({
  name: "experienceDraft",
  initialState: {
    jobTitle: "",
    companyName: "",
    companyPlace: "",
    startDate: "",
    endDate: "",
    isOngoing: false,
    positionsFeatures: []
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
      state.positionsFeatures = action.payload;
    },
    addPositionFeature: (state, action) => {
      state.positionsFeatures.push(action.payload);
    },
    clearPositionsFeatures: (state) => {
      state.positionsFeatures = [];
    },
    clearExperienceDraft: (state) => {
      state.jobTitle = "";
      state.companyName = "";
      state.companyPlace = "";
      state.startDate = "";
      state.endDate = "";
      state.positionsFeatures = [];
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
