import { useDispatch, useSelector } from "react-redux";
import { useCallback } from "react";
import { useNavigate } from "react-router";
import { fetchProfileByToken } from "../features/profile/profileSlice";
import UserService from "../services/UserService";
import { setError } from "../features/profile/profileSlice";
import { logout, setTokenExpiration } from "../features/signIn/signInSlice";

export const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const token = useSelector((state) => state.signIn.token);
  const expiration = useSelector((state) => state.signIn.expiration);

  const persistedDuration = 30 * 24 * 60 * 60 * 1000;
  const noPersistedDuration = 60 * 60 * 1000;

  const isTokenValid = token && expiration && Date.now() < expiration;

  const logoutIfExpired = useCallback(() => {
    if (!isTokenValid) {
      dispatch(logout());
      navigate("/signIn");
      return true;
    }
    return false;
  }, [expiration, dispatch, navigate]);

  const loginUser = async (email, password, isUserPersisted) => {
    try {
      getTokenExpiration(isUserPersisted);
      const token = await UserService.callLoginApi(email, password);
      await dispatch(fetchProfileByToken(token));
      navigate("/profile");
    } catch (error) {
      dispatch(setError(error.message));
      throw error;
    }
  };

  const getTokenExpiration = (isUserPersisted) => {
    const duration = isUserPersisted ? persistedDuration : noPersistedDuration;
    dispatch(setTokenExpiration(Date.now() + duration));
  };

  return { loginUser, isTokenValid, logoutIfExpired };
};
