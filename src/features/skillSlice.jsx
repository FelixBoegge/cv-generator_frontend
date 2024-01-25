import { createSlice } from "@reduxjs/toolkit";

/**
 * Skill Slice
 *
 * The skillSlice is a Redux slice responsible for managing skill data.
 * It includes reducers to set skills, add a new skill, and delete a skill.
 *
 * @type {Slice}
 */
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