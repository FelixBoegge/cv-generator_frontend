import { createSlice } from "@reduxjs/toolkit";

export const interestSlice = createSlice({
  name: 'interest',
  initialState: [],
  reducers: {
    setInterest: (state, action) => {
      return action.payload;
    },
    addInterest: (state, action) => {
      state.push(action.payload);
    },
    deleteInterest: (state, action) => {
      return state.filter(item => item.id !== action.payload);
    }

  }

})

export const { setInterest, addInterest, deleteInterest } = interestSlice.actions;

export const selectInterest = (state) => state.interest;

export default interestSlice.reducer;