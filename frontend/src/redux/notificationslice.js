import { createSlice } from "@reduxjs/toolkit";
import { QUIZESDATA } from "../TutorPanel/Quiz/QuizMain";

export const notificationSlice = createSlice({
  name: "notificationLength",
  initialState: {
    notificationLength: 0,
  },
  reducers: {
    setNotificationLength: (state, action) => {
      state.data = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const {setNotificationLength} =
notificationSlice.actions;
export const notificationData = (state) => state.notificationLength;

export default notificationSlice.reducer;
