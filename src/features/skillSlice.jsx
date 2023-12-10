import { createSlice } from "@reduxjs/toolkit";

export const skillSlice = createSlice({
  name: 'skill',
  initialState: [],
  reducers: {
    setSkill: (state, action) => {
      return action.payload;
    },
    addSkill: (state, action) => {
      state.push(action.payload);
    },
    deleteSkill: (state, action) => {
      return state.filter(item => item.id !== action.payload);
    }

  }

})

export const { setSkill, addSkill, deleteSkill } = skillSlice.actions;

export const selectSkill = (state) => state.skill;

export default skillSlice.reducer;