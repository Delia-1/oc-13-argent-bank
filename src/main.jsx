import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./main.css";
// import App from "./App.jsx";
import { SignIn } from "./features/signIn/SignIn.jsx";
import { Profile } from "./features/profile/Profile.jsx";
import { Header } from "./features/components/Header.jsx";
import { Footer } from "./features/components/Footer.js";
import { Homepage } from "./features/homepage/Homepage.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Header />
    <Homepage />
    {/* <SignIn />
    <Profile /> */}
    <Footer />
  </StrictMode>,
);
