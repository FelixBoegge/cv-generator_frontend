import { createSlice } from "@reduxjs/toolkit";

export const languageSlice = createSlice({
  name: 'language',
  initialState: [],
  reducers: {
    setLanguage: (state, action) => {
      return action.payload;
    },
    addLanguage: (state, action) => {
      state.push(action.payload);
    },
    deleteLanguage: (state, action) => {
      return state.filter(item => item.id !== action.payload);
    }

  }

})

export const { setLanguage, addLanguage, deleteLanguage } = languageSlice.actions;

export const selectLanguage = (state) => state.language;

export default languageSlice.reducer;