import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import { StrictMode } from "react";
import "./main.css";
import App from "./App.jsx";

import { store, persistor } from "./store.js";
import { Provider } from "react-redux";

import { SignIn } from "./features/signIn/SignIn.jsx";
import { Profile } from "./features/profile/Profile.jsx";
import { Homepage } from "./features/homepage/Homepage.jsx";
import { PersistGate } from "redux-persist/integration/react";
// import { PersistGate } from "redux-persist/lib/integration/react";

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
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <RouterProvider router={router} />
      </PersistGate>
    </Provider>
  </StrictMode>,
);
