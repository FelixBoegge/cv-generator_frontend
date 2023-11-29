import { createSlice } from "@reduxjs/toolkit";

export const interestSlice = createSlice({
  name: 'interest',
  initialState: [],
  reducers: {
    addInterest: (state, action) => {
      state.push(action.payload);
    },
    deleteInterest: (state, action) => {
      return state.filter(item => item.id !== action.payload);
    }

  }

})

export const { addInterest, deleteInterest } = interestSlice.actions;

export const selectInterest = (state) => state.interest;

export default interestSlice.reducer;