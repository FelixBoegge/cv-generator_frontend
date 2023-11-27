import { createSlice } from "@reduxjs/toolkit";

export const educationSlice = createSlice({
  name: 'education',
  initialState: [],
  reducers: {
    addEducation: (state, action) => {
      state.push(action.payload);
    }

  }

})

export const { addEducation } = educationSlice.actions;

export const selectEducation = (state) => state.education;

export default educationSlice.reducer;