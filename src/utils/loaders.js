import { redirect } from "react-router";
import { SignIn } from "../features/signIn/SignIn";
import { store } from "../store";

export const profileLoader = () => {
  const isLogged = store.getState().signIn.isLogged;
  const token = localStorage.getItem("authToken");

  if (!isLogged || !token) {
    return redirect("/signIn");
  }

  return null;
};
