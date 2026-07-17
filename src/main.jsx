import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./main.css";
// import App from "./App.jsx";
import { SignIn } from "./features/signIn/SignIn.jsx";
import { Profile } from "./features/profile/Profile.jsx";
import { Homepage } from "./features/homepage/Homepage.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <SignIn /> */}
    {/* <Profile /> */}
    <Homepage />
  </StrictMode>,
);
