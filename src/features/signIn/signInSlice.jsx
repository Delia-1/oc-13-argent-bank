import { createSlice } from "@reduxjs/toolkit";
import { fetchProfile } from "../../api/auth";
import { setProfile } from "../profile/profileSlice";
import { useNavigate } from "react-router";

const initialState = {
  isLogged: false,
};

export function fetchProfileByToken(token) {
  return async function fetchProfileByTokenThunk(dispatch, getState) {
    try {
      const response = await fetchProfile(token);
      dispatch(isLogged());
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
    logout(state) {
      localStorage.removeItem("authToken");
      state.isLogged = false;
    },
    isLogged(state) {
      state.isLogged = true;
    },
  },
});

export const { logout, isLogged } = signInSlice.actions;

export default signInSlice.reducer;
// en state local (useState)
//   rememberUser: false

// isLogged state --> to share globally the user authentification state
