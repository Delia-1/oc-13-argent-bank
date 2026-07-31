import argentBankLogo from "../../assets/argentBankLogo.png";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { fetchProfileByToken, isLogged } from "./signInSlice";
import { setProfile } from "../profile/profileSlice";
import { login, getProfileAPIMocked } from "../../api/auth";
import { useState } from "react";
import UserService from "../../services/UserService";

export const SignIn = () => {
  let navigate = useNavigate();
  const dispatch = useDispatch();
  const [isUserPersisted, setIsUserPersisted] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const email = formData.get("email");
    const password = formData.get("password");

    const persistUser = formData.get("remember-me");

    try {
      const payload = UserService.prepareLoginPayload(email, password);

      const response = await login(payload);
      const token = response.body.token;
      localStorage.setItem("authToken", token);
      await dispatch(fetchProfileByToken(token));
      navigate("/profile");
    } catch (error) {
      console.error("Login failed", error.message);
    }
  }

  return (
    <div className="page-container">
      <main className="main bg-dark">
        <section className="sign-in-content">
          <i className="fa fa-user-circle sign-in-icon"></i>
          <h1>Sign In</h1>
          <form onSubmit={handleSubmit}>
            <div className="input-wrapper">
              <label htmlFor="username">Username</label>
              <input type="text" name="email" defaultValue="tony@stark.com" />
            </div>
            <div className="input-wrapper">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                name="password"
                defaultValue="password123"
              />
            </div>
            <div className="input-remember">
              <input type="checkbox" name="remember-me" />
              <label htmlFor="remember-me">Remember me</label>
            </div>
            <button type="submit" className="sign-in-button">
              Sign In
            </button>
          </form>
        </section>
      </main>
    </div>
  );
};
