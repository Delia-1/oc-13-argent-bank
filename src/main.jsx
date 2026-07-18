import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import { StrictMode } from "react";
import "./main.css";
import App from "./App.jsx";

import { SignIn } from "./features/signIn/SignIn.jsx";
import { Profile } from "./features/profile/Profile.jsx";
import { Homepage } from "./features/homepage/Homepage.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    //error elem
    children: [
      {
        path: "homepage",
        element: <Homepage />,
      },
      {
        path: "signIn",
        element: <SignIn />,
      },
      {
        path: "profile",
        // path: "profile/:userId",
        element: <Profile />,
      },
      // {
      //   path: "*",
      //   element: <ErrorPage />,
      // },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
