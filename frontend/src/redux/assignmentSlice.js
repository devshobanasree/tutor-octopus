import { createSlice } from "@reduxjs/toolkit";

export const assignmentSlice = createSlice({
  name: "assignment",
  initialState: {
    data: [],
    activeAssignment: {},
  },
  reducers: {
    setAssignments: (state, action) => {
      state.data = action.payload;
    },
    setActiveAssignment: (state, action) => {
      state.activeAssignment = action.payload;
    },
    addAssignment: (state, action) => {
      state.data.push(action.payload);
    },
    updateAssignment: (state, action) => {
      const updatedAssignment = action.payload;
      const index = state.data.findIndex(
        (assignment) => assignment._id === updatedAssignment._id
      );
      if (index !== -1) {
        state.data[index] = updatedAssignment;
      }
    },
  },
});

// Action creators are generated for each case reducer function
export const { setAssignments, setActiveAssignment, addAssignment, updateAssignment } =
  assignmentSlice.actions;
export const assignmentData = (state) => state.assignment;

export default assignmentSlice.reducer;
