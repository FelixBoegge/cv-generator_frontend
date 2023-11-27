import { createSlice } from "@reduxjs/toolkit";

export const experienceSlice = createSlice({
  name: 'experience',
  initialState: [],
  reducers: {
    addExperience: (state, action) => {
      state.push(action.payload);
    }

  }

})

export const { addExperience } = experienceSlice.actions;

export const selectExperience = (state) => state.experience;

export default experienceSlice.reducer;