import { createSlice } from "@reduxjs/toolkit";

/**
 * User Slice
 *
 *
 * @type {Slice}
 */
export const userSlice = createSlice({
  name: 'user',
  initialState: {
    firstName: "",
    lastName: "",
    email: "",
    role: "",
    profilePicture: null
  },
  reducers: {
    setUserData: (state, action) => {
      return action.payload;
    }
  }
})

export const { setUserData } = userSlice.actions;

export const selectUserData = (state) => state.user;

export default userSlice.reducer;