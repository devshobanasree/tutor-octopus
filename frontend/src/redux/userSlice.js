import { createSlice } from "@reduxjs/toolkit";

export const userSlice = createSlice({
  name: "userData",
  initialState: {
    userData: {},
  },
  reducers: {
    setUserData: (state, action) => {
        console.log(state.userData,"....",action.payload,"check redux")
      state.userData = action.payload;
    }
  },
});

// Action creators are generated for each case reducer function
export const { setUserData } =
  userSlice.actions;
export const userData = (state) => state.userData;

export default userSlice.reducer;
