import { combineReducers, configureStore } from "@reduxjs/toolkit";
import profileReducer from "../src/features/profile/profileSlice";
import signInReducer from "../src/features/signIn/signInSlice";
// import storage from "redux-persist/lib/storage";
import storageModule from "redux-persist/lib/storage";
import storageSession from "redux-persist/lib/storage/session";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import { useSelector } from "react-redux";

const storage = storageModule.default;
const sessionStorage = storageSession.default;

const localPersistConfig = {
  key: "root",
  version: 1,
  storage,
  // whitelist: ["signIn"],
};

const rootReducer = combineReducers({
  profile: profileReducer,
  signIn: signInReducer,
});

const persistedReducer = persistReducer(localPersistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});
export const persistor = persistStore(store);
console.log(store.getState());
