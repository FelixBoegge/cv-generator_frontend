import { createSlice } from "@reduxjs/toolkit";

export const certificateSlice = createSlice({
  name: 'certificate',
  initialState: [],
  reducers: {
    setCertificate: (state, action) => {
      return action.payload;
    },
    addCertificate: (state, action) => {
      state.push(action.payload);
    },
    deleteCertificate: (state, action) => {
      return state.filter(item => item.id !== action.payload);
    }

  }

})

export const { setCertificate, addCertificate, deleteCertificate } = certificateSlice.actions;

export const selectCertificate = (state) => state.certificate;

export default certificateSlice.reducer;