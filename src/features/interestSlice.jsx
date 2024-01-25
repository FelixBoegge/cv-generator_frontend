import { createSlice } from "@reduxjs/toolkit";

/**
 * Interest Slice
 *
 * The interestSlice is a Redux slice responsible for managing interests.
 * It provides actions to set interests, add new interests, and delete existing interests.
 *
 * @type {Slice}
 */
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