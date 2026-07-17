import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./main.css";
// import App from "./App.jsx";
import { SignIn } from "./features/signIn/SignIn.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SignIn />
  </StrictMode>,
);
