import { createSlice } from "@reduxjs/toolkit";

export const personalInfoSlice = createSlice({
    name: 'personalInfo',
    initialState: {
        firstName: "",
        lastName: "",
        location: "",
        stream: "",
        profilePicture: null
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
        setPicture: (state, action) => {
            state.profilePicture = action.payload;
        },
        resetFirsName: state => state.firstName = "",
        resetLastName: state => state.lastName = "",
        resetLocation: state => state.location = "",
        resetStream: state => state.stream = "",
        resetPicture: state => state.profilePicture = null
    }
})

export const {
    setFirsName, setLastName, setLocation, setStream, setPicture, resetFirsName, resetLastName, resetLocation, resetStream, resetPicture
} = personalInfoSlice.actions;

export const selectFirstName = (state) => state.personalInfo.firstName;
export const selectLastName = (state) => state.personalInfo.lastName;
export const selectLocation = (state) => state.personalInfo.location;
export const selectStream = (state) => state.personalInfo.stream;
export const selectPicture = (state) => state.personalInfo.profilePicture;

export default personalInfoSlice.reducer;