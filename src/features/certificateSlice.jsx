import { createSlice } from "@reduxjs/toolkit";

export const certificateSlice = createSlice({
  name: 'certificate',
  initialState: [],
  reducers: {
    addCertificate: (state, action) => {
      state.push(action.payload);
    }

  }

})

export const { addCertificate } = certificateSlice.actions;

export const selectCertificate = (state) => state.certificate;

export default certificateSlice.reducer;