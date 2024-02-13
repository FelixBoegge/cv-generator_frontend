import { createSlice } from "@reduxjs/toolkit";


export const authSlice = createSlice({
  name: 'accessToken',
  initialState: "",
  reducers: {
    setToken: (state, action) => {
      return action.payload;
    },
    resetToken: (state) => {
      state.name = "";
    }

  }

})

export const {setToken, resetToken} = authSlice.actions;

export const selectAuthToken = (state) => state.accessToken;

export default authSlice.reducer;