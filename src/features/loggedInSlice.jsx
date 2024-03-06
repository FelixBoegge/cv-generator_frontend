import { createSlice } from "@reduxjs/toolkit";

export const loggedInSlice = createSlice({
  name: 'loggedIn',
  initialState: false,
  reducers: {
    setIsLoggedIn: (state, action) => {
      return action.payload;
    }
  }
})

export const { setIsLoggedIn } = loggedInSlice.actions;

export const selectIsLoggedIn = (state) => state.loggedIn;

export default loggedInSlice.reducer;