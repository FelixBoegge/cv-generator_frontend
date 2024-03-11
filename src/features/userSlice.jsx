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
    },
    setProfilePicture: (state, action) => {
      state.profilePicture = action.payload;
    },
    resetUserData: (state) => {
      state.firstName = "";
      state.lastName = "";
      state.email = "";
      state.role = "";
      state.profilePicture = null;
    }
  }
})

export const { setUserData, setProfilePicture, resetUserData } = userSlice.actions;

export const selectUserData = (state) => state.user;

export default userSlice.reducer;