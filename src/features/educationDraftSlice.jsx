import { createSlice } from "@reduxjs/toolkit";

export const educationDraftSlice = createSlice({
  name: "educationDraft",
  initialState: {
    degree: "",
    studyTitle: "",
    universityName: "",
    universityPlace: "",
    thesisTitle: "",
    startDate: "",
    endDate: "",
    keyModules: ""
  },
  reducers: {
    setDegree: (state, action) => {
      state.degree = action.payload;
    },
    setStudyTitle: (state, action) => {
      state.studyTitle = action.payload;
    },
    setUniversityName: (state, action) => {
      state.universityName = action.payload;
    },
    setUniversityPlace: (state, action) => {
      state.universityPlace = action.payload;
    },
    setThesisTitle: (state, action) => {
      state.thesisTitle = action.payload;
    },
    setStartDate: (state, action) => {
      state.startDate = action.payload;
    },
    setEndDate: (state, action) => {
      state.endDate = action.payload;
    },
    setKeyModules: (state, action) => {
      state.keyModules = action.payload;
    }

  }

});

export const {
  setDegree,
  setStudyTitle,
  setUniversityName,
  setUniversityPlace,
  setThesisTitle,
  setStartDate,
  setEndDate,
  setKeyModules
} = educationDraftSlice.actions;

export const selectDegree = (state) => state.educationDraft.degree;
export const selectStudyTitle = (state) => state.educationDraft.studyTitle;
export const selectUniversityName = (state) => state.educationDraft.universityName;
export const selectUniversityPlace = (state) => state.educationDraft.universityPlace;
export const selectThesisTitle = (state) => state.educationDraft.thesisTitle;
export const selectStartDate = (state) => state.educationDraft.startDate;
export const selectEndDate = (state) => state.educationDraft.endDate;
export const selectPositionsFeatures = (state) => state.educationDraft.keyModules;

export default educationDraftSlice.reducer;
