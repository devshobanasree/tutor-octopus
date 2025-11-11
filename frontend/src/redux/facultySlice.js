import { createSlice } from "@reduxjs/toolkit";

export const facultySlice = createSlice({
  name: "faculty",
  initialState: {
    data: [],
    //activeQuiz: {},
  },
  reducers: {
    setFaculty: (state, action) => {
      state.data = action.payload;
    },
    // setActiveQuiz: (state, action) => {
    //   state.activeQuiz = action.payload;
    // },
    addFaculty: (state, action) => {
      state.data.push(action.payload);
    },
    updateFaculty: (state, action) => {
      const updatedFaculty = action.payload;
      const index = state.data.findIndex(
        (faculty) => faculty._id === updatedFaculty._id
      );
      if (index !== -1) {
        state.data[index] = updatedFaculty;
      }
    },
  },
});

// Action creators are generated for each case reducer function
export const { setFaculty,  addFaculty, updateFaculty } =
  facultySlice.actions;
export const facultyData = (state) => state.faculty;

export default facultySlice.reducer;
