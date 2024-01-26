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
 * Experience Slice
 *
 * The experienceSlice is a Redux slice responsible for managing experience data in the Redux store.
 * It provides actions to add, set, and delete experiences, ensuring they are ordered by start date descending in the store.
 *
 * @type {Slice}
 */
export const experienceSlice = createSlice({
  name: 'experience',
  initialState: [],
  reducers: {
    // add Experiences in a way, that they are already ordered by startDate descending in the store
    addExperience: (state, action) => {
      const newExperience = action.payload;
      const indexToInsert = state.findIndex(
        (item) => compareByStartDateDesc(item.startDate, newExperience.startDate) <= 0
      );
      if (indexToInsert === -1) {
        state.push(newExperience);
      } else {
        state.splice(indexToInsert, 0, newExperience);
      }
    },
    setExperience: (state, action) => {
      return action.payload;
    },
    deleteExperience: (state, action) => {
      return state.filter(item => item.id !== action.payload);
    }

  }

})

export const { addExperience, setExperience, deleteExperience } = experienceSlice.actions;

export const selectExperience = (state) => state.experience;

export default experienceSlice.reducer;