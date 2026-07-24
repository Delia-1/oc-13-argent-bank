import argentBankLogo from "../../assets/argentBankLogo.png";
import { Link, useLocation } from "react-router";
import { updateName } from "../profile/profileSlice";
import { useSelector } from "react-redux";

// subscribe au getName dans le cas ou logged in
// subscribe au loggedIn
export const Header = () => {
  let location = useLocation();
  const firstName = useSelector((state) => state.profile.firstName)

  return (
    <nav className="main-nav">
      <Link className="main-nav-logo" to="/homepage">
        <img
          className="main-nav-logo-image"
          src={argentBankLogo}
          alt="Argent Bank Logo"
        />
        <h1 className="sr-only">Argent Bank</h1>
      </Link>
      {location.pathname !== "/profile" ? (
        <div>
          <Link className="main-nav-item" to="/signIn">
            <i className="fa fa-user-circle"></i>
            Sign In
          </Link>
        </div>
      ) : (
        <div>
          <Link className="main-nav-item" to="/profile">
            <i className="fa fa-user-circle"></i>
            {firstName}
          </Link>
          <Link className="main-nav-item" to="./homepage">
            <i className="fa fa-sign-out"></i>
            Sign Out
          </Link>
        </div>
      )}
    </nav>
  );
};
