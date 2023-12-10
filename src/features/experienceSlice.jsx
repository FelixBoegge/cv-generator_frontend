import { createSlice } from "@reduxjs/toolkit";

export const experienceSlice = createSlice({
  name: 'experience',
  initialState: [],
  reducers: {
    addExperience: (state, action) => {
      state.push(action.payload);
    },
    setExperience: (state, action) => {
      return action.payload;
    },
    deleteExperience: (state, action) => {
      return state.filter(item => item.id !== action.payload);
    }

  }

})

export const { addExperience, setExperience, deleteExperience } = experienceSlice.actions;

export const selectExperience = (state) => state.experience;

export default experienceSlice.reducer;