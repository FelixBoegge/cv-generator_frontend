import { createSlice } from "@reduxjs/toolkit";

/**
 * Personal Info Slice
 *
 * The personalInfoSlice is a Redux slice responsible for managing personal information data.
 * It includes reducers to set the first name, last name, location, stream, and profile picture.
 * Additionally, it provides an action to clear all personal data.
 *
 * @type {Slice}
 */
export const personalInfoSlice = createSlice({
  name: "personalInfo",
  initialState: {
    location: "",
    stream: ""
  },
  reducers: {
    setLocation: (state, action) => {
      state.location = action.payload;
    },
    setStream: (state, action) => {
      state.stream = action.payload;
    },
    clearPersonalData: (state) => {
      state.location = "";
      state.stream = ""
    }

  }
});

export const {
  setLocation,
  setStream,
  clearPersonalData
} = personalInfoSlice.actions;

export const selectLocation = (state) => state.personalInfo.location;
export const selectStream = (state) => state.personalInfo.stream;

export default personalInfoSlice.reducer;
