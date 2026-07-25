// --> POST user/profile
// if signIn credentials are correct we send the user's JWT token to the api to authenticate the user
// response --> The corresponding answer if success payload with profile data
// {
//   "status": 0,
//   "message": "string",
//   "body": {
//     "id": "string",
//     "email": "string"
//   }
// }

// --> PUT user/profile
// TO modificate the firstname and/ or the lastname

// attach jwt token +
// send a payload with new data
// {
//   "firstName": "string",
//   "lastName": "string"
// }
// response with user data updtated
// {
//   "status":
//   "message": "string",
//   "body": {
//     "id": "string",
//     "email": "string"
//   }
// }

// getName action to have a global state --> user in header to display the user name if logedIn

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  //   id: "",
  firstName: "",
  lastName: "",
  //   email: "",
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
