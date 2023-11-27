import { createSlice } from "@reduxjs/toolkit";

export const certificateSlice = createSlice({
  name: 'certificate',
  initialState: [],
  reducers: {
    addCertificate: (state, action) => {
      state.push(action.payload);
    },
    deleteCertificate: (state, action) => {
      state.remove(action.payload);
    }

  }

})

export const { addCertificate, deleteCertificate } = certificateSlice.actions;

export const selectCertificate = (state) => state.certificate;

export default certificateSlice.reducer;