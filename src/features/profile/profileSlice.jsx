import { createSlice } from "@reduxjs/toolkit";
import { fetchProfile } from "../../api/auth";
import { logUser } from "../signIn/signInSlice";

const initialState = {
  firstName: "",
  lastName: "",
  error: null,
  loading: false,
};

export function fetchProfileByToken(token) {
  return async function fetchProfileByTokenThunk(dispatch, getState) {
    try {
      const response = await fetchProfile(token);
      dispatch(logUser(token));
      dispatch(setProfile(response.body));
      dispatch(clearError());
      return response;
    } catch (error) {
      console.error("Fetch Profile failed", error.message);
      dispatch(setError(error.message));
      throw error;
    }
  };
}

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    updateName(state, { payload }) {
      state.firstName = payload.firstName;
      state.lastName = payload.lastName;
      state.error = null;
    },
    setProfile(state, { payload }) {
      state.firstName = payload.firstName;
      state.lastName = payload.lastName;
      state.error = null;
    },
    setError(state, { payload }) {
      state.error = payload;
    },
    clearError(state) {
      state.error = null;
    },
  },
});

export const { updateName, setProfile, setError, clearError } =
  profileSlice.actions;

export default profileSlice.reducer;
