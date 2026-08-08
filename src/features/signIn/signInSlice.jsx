import { createSlice } from "@reduxjs/toolkit";
import { useNavigate } from "react-router";

const initialState = {
  token: "",
};


const signInSlice = createSlice({
  name: "signIn",
  initialState,
  reducers: {
    logUser(state, { payload }) {
      state.token = payload;
    },
    logout(state) {
      state.token = "";
    },
  },
});

export const { logout, logUser } = signInSlice.actions;

export default signInSlice.reducer;
