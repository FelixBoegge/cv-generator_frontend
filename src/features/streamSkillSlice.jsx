import { createSlice } from "@reduxjs/toolkit";

/**
 * Stream Skill Slice
 *
 * The streamSkillSlice is a Redux slice responsible for managing skills dependent on a specific stream.
 * It includes a reducer to set stream-dependent skills.
 *
 * @type {Slice}
 */
export const streamSkillSlice = createSlice({
  name: 'streamDependentSkills',
  initialState: [],
  reducers: {
    setStreamDependentSkills: (state, action) => {
      return action.payload;
    }

  }
})

export const { setStreamDependentSkills } = streamSkillSlice.actions;

export const selectStreamDependentSkills = (state) => state.streamDependentSkills;

export default streamSkillSlice.reducer;