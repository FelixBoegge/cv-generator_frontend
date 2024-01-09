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
    isOngoing: false,
    keyModules: []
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
    toogleIsOngoing: (state) => {
      state.isOngoing = !state.isOngoing;
    },
    setIsOngoing: (state) => {
      state.isOngoing = true;
    },
    resetIsOngoing: (state) => {
      state.isOngoing = false;
    },
    setKeyModules: (state, action) => {
      state.keyModules = action.payload;
    },
    addKeyModule: (state, action) => {
      state.keyModules.push(action.payload);
    },
    clearKeyModules: (state) => {
      state.keyModules = [];
    },
    clearEducationDraft: (state) => {
      state.degree = "";
      state.studyTitle = "";
      state.universityName = "";
      state.universityPlace = "";
      state.thesisTitle = "";
      state.startDate = "";
      state.endDate = "";
      state.keyModules = [];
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
  toogleIsOngoing,
  setIsOngoing,
  resetIsOngoing,
  setKeyModules,
  addKeyModule,
  clearKeyModules,
  clearEducationDraft
} = educationDraftSlice.actions;

export const selectDraftDegree = (state) => state.educationDraft.degree;
export const selectDraftStudyTitle = (state) => state.educationDraft.studyTitle;
export const selectDraftUniversityName = (state) => state.educationDraft.universityName;
export const selectDraftUniversityPlace = (state) => state.educationDraft.universityPlace;
export const selectDraftThesisTitle = (state) => state.educationDraft.thesisTitle;
export const selectDraftStartDate = (state) => state.educationDraft.startDate;
export const selectDraftEndDate = (state) => state.educationDraft.endDate;
export const selectDraftIsOngoing = (state) => state.educationDraft.isOngoing;
export const selectDraftKeyModules = (state) => state.educationDraft.keyModules;

export default educationDraftSlice.reducer;
