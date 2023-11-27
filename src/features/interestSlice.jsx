import { createSlice } from "@reduxjs/toolkit";

export const interestSlice = createSlice({
  name: 'interest',
  initialState: [],
  reducers: {
    addInterest: (state, action) => {
      state.push(action.payload);
    }

  }

})

export const { addInterest } = interestSlice.actions;

export const selectInterest = (state) => state.interest;

export default interestSlice.reducer;