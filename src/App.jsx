import { Outlet, useSearchParams } from "react-router";
import { Header } from "./features/components/Header.jsx";
import { Footer } from "./features/components/Footer.js";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchProfileByToken } from "./features/profile/profileSlice.jsx";

function App() {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.signIn.token);

  useEffect(() => {
    if (token) {
      dispatch(fetchProfileByToken(token));
    }
  }, [token]);

  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}

export default App;
