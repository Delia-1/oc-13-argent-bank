import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  id: "",
  firstName: "",
  lastName: "",
  email: "",
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    updateName(state, { payload } = payload) {
      state.firstName = payload.firstName;
      state.lastName = payload.lastName;
    },
    setProfile(state, { payload }) {
      state.id = payload.id;
      state.firstName = payload.firstName;
      state.lastName = payload.lastName;
      state.email = payload.email;
    },
  },
});

export const { updateName, setProfile } = profileSlice.actions;

export default profileSlice.reducer;
