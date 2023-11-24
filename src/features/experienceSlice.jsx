import { createSlice } from "@reduxjs/toolkit";


export const experienceSlice = createSlice({
  name: 'experience',
  initialState: {
    jobTitle: "",
    companyPlace: "",
    companyName: "",
    startDate: "",
    endDate: "",
    positionsFeatures: []
  },
  reducers: {
    setJobTitle: (state, action) => {
      state.jobTitle = action.payload;
    },
    resetJobTitle: state => {
      state.jobTitle = "";
    },
    setCompanyName: (state, action) => {
      state.companyName = action.payload;
    },
    resetCompanyName: state => {
      state.companyName = "";
    },
    setCompanyPlace: (state, action) => {
      state.companyPlace = action.payload;
    },
    resetCompanyPlace: state => {
      state.companyPlace = "";
    },
    setStartDate: (state, action) => {
      state.startDate = action.payload;
    },
    resetStartDate: state => {
      state.startDate = "";
    },
    setEndDate: (state, action) => {
      state.endDate = action.payload;
    },
    resetEndDate: state => {
      state.endDate = "";
    },
    setPositionFeature: (state, action) => {
      state.positionsFeatures = action.payload;
    },
    resetPositionFeature: state => {
      state.positionsFeatures = [];
    }

  }

})

export const {
  setJobTitle, resetJobTitle,
  setCompanyName, resetCompanyName,
  setCompanyPlace, resetCompanyPlace,
  setStartDate, resetStartDate,
  setEndDate, resetEndDate,
  setPositionFeature, resetPositionFeature
} = experienceSlice.actions;

export const selectJobTitle = (state) => state.experience.jobTitle;
export const selectCompanyName = (state) => state.experience.companyName;
export const selectCompanyPlace = (state) => state.experience.companyPlace;
export const selectStartDate = (state) => state.experience.startDate;
export const selectEndDate = (state) => state.experience.endDate;
export const selectPositionsFeatures = (state) => state.experience.positionsFeatures;

export default experienceSlice.reducer;