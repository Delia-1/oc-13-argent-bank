import { Outlet } from "react-router";
import { Header } from "./features/components/Header.jsx";
import { Footer } from "./features/components/Footer.js";
import { store } from "./store.js";
import { Provider } from "react-redux";

function App() {
  return (
    <Provider store={store}>
      <Header />
      <Outlet />
      <Footer />
    </Provider>
  );
}

export default App;
