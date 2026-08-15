import { createSlice } from "@reduxjs/toolkit";
import { useNavigate } from "react-router";

const initialState = {
  token: "",
  expiration: null,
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
    setTokenExpiration(state, { payload }) {
      state.expiration = payload;
    },
  },
});

export const { logUser, logout, setTokenExpiration } = signInSlice.actions;

export default signInSlice.reducer;
