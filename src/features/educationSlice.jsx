import { createSlice } from "@reduxjs/toolkit";

const compareByStartDateDesc = (date1, date2) => {
  const [month1, year1] = date1.split("/");
  const [month2, year2] = date2.split("/");

  if (year1 !== year2) {
    return parseInt(year1, 10) - parseInt(year2, 10);
  }

  return parseInt(month1, 10) - parseInt(month2, 10);
};

/**
 * Education Slice
 *
 * The educationSlice is a Redux slice responsible for managing education data in the Redux store.
 * It provides actions to add, set, and delete education information.
 *
 * @type {Slice}
 */
export const educationSlice = createSlice({
  name: 'education',
  initialState: [],
  reducers: {
    // add Educations in a way, that they are already ordered by startDate descending in the store
    addEducation: (state, action) => {
      const newEducation = action.payload;
      const indexToInsert = state.findIndex(
        (item) => compareByStartDateDesc(item.startDate, newEducation.startDate) <= 0
      );
      if (indexToInsert === -1) {
        state.push(newEducation);
      } else {
        state.splice(indexToInsert, 0, newEducation);
      }
    },
    setEducation: (state, action) => {
      return action.payload;
    },
    deleteEducation: (state, action) => {
      return state.filter(item => item.id !== action.payload);
    }

  }

})

export const { addEducation, setEducation, deleteEducation } = educationSlice.actions;

export const selectEducation = (state) => state.education;

export default educationSlice.reducer;