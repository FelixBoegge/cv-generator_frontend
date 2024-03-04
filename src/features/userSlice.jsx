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
    profilePicture: null
  },
  reducers: {
    setFirstName: (state, action) => {
      state.firstName = action.payload;
    },
    setLastName: (state, action) => {
      state.lastName = action.payload;
    },
    setEmail: (state, action) => {
      state.email = action.payload;
    },
    setProfilePicture: (state, action) => {
      state.profilePicture = action.payload;
    }


  }

})

export const { setFirstName, setLastName, setEmail, setProfilePicture } = userSlice.actions;

export const selectFirstName = (state) => state.user.firstName;
export const selectLastName = (state) => state.user.lastName;
export const selectEmail = (state) => state.user.email;
export const selectProfilePicture = (state) => state.user.profilePicture;

export default userSlice.reducer;