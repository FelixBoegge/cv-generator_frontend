import { createSlice } from "@reduxjs/toolkit";

export const languageSlice = createSlice({
  name: 'language',
  initialState: [],
  reducers: {
    addLanguage: (state, action) => {
      state.push(action.payload);
    }

  }

})

export const { addLanguage } = languageSlice.actions;

export const selectLanguage = (state) => state.language;

export default languageSlice.reducer;