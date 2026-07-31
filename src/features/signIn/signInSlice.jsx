import { createSlice } from "@reduxjs/toolkit";
import { fetchProfile } from "../../api/auth";
import { setProfile } from "../profile/profileSlice";
import { useNavigate } from "react-router";

const initialState = {
  token: "",
  isLogged: false,
};

export function fetchProfileByToken(token) {
  return async function fetchProfileByTokenThunk(dispatch, getState) {
    try {
      const response = await fetchProfile(token);
      dispatch(logUser(token));
      dispatch(setProfile(response.body));
      return response;
    } catch (error) {
      console.error("Fetch Profile failed", error.message);
      throw error;
    }
  };
}

const signInSlice = createSlice({
  name: "signIn",
  initialState,
  reducers: {
    logUser(state, { payload }) {
      state.isLogged = true;
      state.token = payload;
    },
    logout(state) {
      state.isLogged = false;
      state.token = "";
    },
  },
});

export const { logout, logUser } = signInSlice.actions;

export default signInSlice.reducer;
