import argentBankLogo from "../../styles/assets/argentBankLogo.png";
import { Link, useNavigate } from "react-router";
import { updateName } from "../profile/profileSlice";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../signIn/signInSlice";

export const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const firstName = useSelector((state) => state.profile.firstName);
  const token = useSelector((state) => state.signIn.token);
  const isAuthent = token !== "";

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
      {isAuthent ? (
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
      ) : (
        <div>
          <Link className="main-nav-item" to="/signIn">
            <i className="fa fa-user-circle"></i>
            Sign In
          </Link>
        </div>
      )}
    </nav>
  );
};
