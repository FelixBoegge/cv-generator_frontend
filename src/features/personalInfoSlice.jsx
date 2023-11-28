import { createSlice } from "@reduxjs/toolkit";

export const personalInfoSlice = createSlice({
  name: "personalInfo",
  initialState: {
    firstName: "",
    lastName: "",
    location: "",
    stream: "",
    profilePicture: null,
  },
  reducers: {
    setFirsName: (state, action) => {
      state.firstName = action.payload;
    },
    setLastName: (state, action) => {
      state.lastName = action.payload;
    },
    setLocation: (state, action) => {
      state.location = action.payload;
    },
    setStream: (state, action) => {
      state.stream = action.payload;
    },
    setProfilePicture: (state, action) => {
      // Here you can update the state depending on the response from the backend
      // e.g. assign the ID of the saved image to the state.
      state.profilePicture = action.payload;
    },
    resetFirsName: (state) => (state.firstName = ""),
    resetLastName: (state) => (state.lastName = ""),
    resetLocation: (state) => (state.location = ""),
    resetStream: (state) => (state.stream = ""),
    resetProfilePicture: (state) => (state.profilePicture = null),
  },
});

export const {
  setFirsName,
  setLastName,
  setLocation,
  setStream,
  setProfilePicture,
  resetFirsName,
  resetLastName,
  resetLocation,
  resetStream,
  resetProfilePicture,
} = personalInfoSlice.actions;

export const selectFirstName = (state) => state.personalInfo.firstName;
export const selectLastName = (state) => state.personalInfo.lastName;
export const selectLocation = (state) => state.personalInfo.location;
export const selectStream = (state) => state.personalInfo.stream;
export const selectProfilePicture = (state) =>
  state.personalInfo.profilePicture;

export default personalInfoSlice.reducer;
