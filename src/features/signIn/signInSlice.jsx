//Post user/login --> Envoi du payload d'infos user pour la connection
// {  "email": "string",
//   "password": "string"
// }
// --> Reponse
// {
//   "token": "string"
// }

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  token: "",
  isLogged: false,
};

const signInSlice = createSlice({
  name: "signIn",
  initialState,
  reducers: {
    setToken(state, { payload }) {
      state.token = payload;
      state.isLogged = true;
    },
    logout(state) {
      state.token = "";
      state.isLogged = false;
    },
  },
});

export const { setToken, logout } = signInSlice.actions;

export default signInSlice.reducer;
// en state local (useState)
//   rememberUser: false

// isLogged state --> to share globally the user authentification state
