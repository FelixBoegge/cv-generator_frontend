import { createSlice } from "@reduxjs/toolkit";


export const authSlice = createSlice({
  name: 'auth',
  initialState: "",
  reducers: {
    setToken: (state, action) => {
      return action.payload;
    },
    resetToken: (state) => {
      return "";
    }

  }

})

export const {setToken, resetToken} = authSlice.actions;

export const selectAuthToken = (state) => state.auth || "";

export default authSlice.reducer;