import { createSlice } from "@reduxjs/toolkit";

export const educationSlice = createSlice({
  name: 'education',
  initialState: [],
  reducers: {
    addEducation: (state, action) => {
      state.push(action.payload);
    },
    setEducation: (state, action) => {
      return action.payload;
    },
    deleteEducation: (state, action) => {
      return state.filter(item => item.id !== action.payload);
    }

  }

})

export const { addEducation, setEducation, deleteEducation } = educationSlice.actions;

export const selectEducation = (state) => state.education;

export default educationSlice.reducer;