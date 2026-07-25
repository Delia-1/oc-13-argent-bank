import { Outlet } from "react-router";
import { Header } from "./features/components/Header.jsx";
import { Footer } from "./features/components/Footer.js";



function App() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}

export default App;
