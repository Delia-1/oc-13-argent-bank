import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  firstName: "",
  lastName: "",
  error: null,
  loading: false,
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    updateName(state, { payload }) {
      state.firstName = payload.firstName;
      state.lastName = payload.lastName;
    },
    setProfile(state, { payload }) {
      state.firstName = payload.firstName;
      state.lastName = payload.lastName;
    },
  },
});

export const { updateName, setProfile } = profileSlice.actions;

export default profileSlice.reducer;
