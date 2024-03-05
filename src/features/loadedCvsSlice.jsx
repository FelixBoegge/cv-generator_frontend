import { createSlice } from "@reduxjs/toolkit";


export const loadedCvsSlice = createSlice({
  name: 'loadedCvs',
  initialState: [],
  reducers: {
    setLoadedCvs: (state, action) => {
      state = action.payload;
    }
  }
})

export const { setLoadedCvs } = loadedCvsSlice.actions;

export const selectLoadedCvs =(state) => state.loadedCvs;

export default loadedCvsSlice.reducer;