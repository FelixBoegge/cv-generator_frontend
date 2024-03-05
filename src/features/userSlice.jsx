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
    profilePicture: null,
    isLoggedIn: false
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
    setRole: (state, action) => {
      state.role = action.payload;
    },
    setProfilePicture: (state, action) => {
      state.profilePicture = action.payload;
    },
    setIsLoggedIn: (state, action) => {
      state.isLoggedIn = action.payload;
    },
    setUserData: (state, action) => {
      state.firstName = action.payload.firstName;
      state.lastName = action.payload.lastName;
      state.email = action.payload.email;
      state.role = action.payload.role;
      state.profilePicture = action.payload.profilePicture;
    }
    
  }

})

export const { setFirstName, setLastName, setEmail, setRole, setProfilePicture, setUserData, setIsLoggedIn } = userSlice.actions;

export const selectFirstName = (state) => state.user.firstName;
export const selectLastName = (state) => state.user.lastName;
export const selectEmail = (state) => state.user.email;
export const selectRole = (state) => state.user.role;
export const selectProfilePicture = (state) => state.user.profilePicture;

export const selectUserData = (state) => state.user;
export const selectIsLoggedIn = (state) => state.user.isLoggedIn;

export default userSlice.reducer;