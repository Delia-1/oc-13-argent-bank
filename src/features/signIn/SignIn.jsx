import argentBankLogo from "../../styles/assets/argentBankLogo.png";
import { useState, useEffect } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useDispatch, useSelector } from "react-redux";
import { clearError } from "../profile/profileSlice";

export const SignIn = () => {
  const auth = useAuth();
  const dispatch = useDispatch();
  const [isUserPersisted, setIsUserPersisted] = useState(false);
  const error = useSelector((state) => state.profile.error);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const isUserPersisted = formData.get("remember-me") === "true";
    try {
      await auth.loginUser(
        formData.get("email"),
        formData.get("password"),
        isUserPersisted,
      );
    } catch (error) {
      console.error("Login failed", error.message);
      throw error;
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
              <input type="checkbox" name="remember-me" value="true" />
              <label htmlFor="remember-me">Remember me</label>
            </div>
            <button type="submit" className="sign-in-button">
              Sign In
            </button>
            {error ? <small className="error-message">{error}</small> : null}
          </form>
        </section>
      </main>
    </div>
  );
};
