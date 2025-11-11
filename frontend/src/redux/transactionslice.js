import { createSlice } from "@reduxjs/toolkit";
import { QUIZESDATA } from "../TutorPanel/Quiz/QuizMain";

export const transactionSlice = createSlice({
  name: "transaction",
  initialState: {
    data: [],
    //activeQuiz: {},
  },
  reducers: {
    setTransaction: (state, action) => {
      state.data = action.payload;
    },
    // setActiveQuiz: (state, action) => {
    //   state.activeQuiz = action.payload;
    // },
    addTransaction: (state, action) => {
      state.data.push(action.payload);
    },
    updateTransaction: (state, action) => {
      const updatedTransaction = action.payload;
      const index = state.data.findIndex(
        (transaction) => transaction._id === updatedTransaction._id
      );
      if (index !== -1) {
        state.data[index] = updatedTransaction;
      }
    },
  },
});

// Action creators are generated for each case reducer function
export const { setTransaction, addTransaction, updateTransaction } =
  transactionSlice.actions;
export const transactionData = (state) => state.transaction;

export default transactionSlice.reducer;
