import { createSlice } from "@reduxjs/toolkit";

export const skillSlice = createSlice({
  name: 'skill',
  initialState: [],
  reducers: {
    addSkill: (state, action) => {
      state.push(action.payload);
    }

  }

})

export const { addSkill } = skillSlice.actions;

export const selectSkill = (state) => state.skill;

export default skillSlice.reducer;