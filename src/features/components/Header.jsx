import argentBankLogo from "../../styles/assets/argentBankLogo.png";
import { Link, useLocation, useNavigate } from "react-router";
import { updateName } from "../profile/profileSlice";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../signIn/signInSlice";

export const Header = () => {
  let location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const firstName = useSelector((state) => state.profile.firstName);
  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <nav className="main-nav">
      <Link className="main-nav-logo" to="/">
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
        <div className="signin-group-nav">
          <Link className="main-nav-item" to="/profile">
            <i className="fa fa-user-circle"></i>
            {firstName}
          </Link>
          <button className="main-nav-item" onClick={handleLogout}>
            <i className="fa fa-sign-out"></i>
            Sign Out
          </button>
        </div>
      )}
    </nav>
  );
};
