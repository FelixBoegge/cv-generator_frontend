import { createSlice } from "@reduxjs/toolkit";

export const streamSkillSlice = createSlice({
  name: 'streamDependentSkills',
  initialState: {},
  reducers: {
    setStreamDependentSkills: (state, action) => {
      return action.payload;
    }

  }
})

export const { setStreamDependentSkills } = streamSkillSlice.actions;

export const selectStreamDependentSkills = (state) => state.streamDependentSkills;

export default streamSkillSlice.reducer;