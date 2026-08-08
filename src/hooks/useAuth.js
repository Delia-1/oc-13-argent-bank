import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { fetchProfileByToken } from "../features/profile/profileSlice";
import UserService from "../services/UserService";

export const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const loginUser = async (email, password) => {
    try {
      const token = await UserService.callLoginApi(email, password);
      await dispatch(fetchProfileByToken(token));
      navigate("/profile");
    } catch (error) {
      console.error("Login failed", error.message);
    }
  };
  return { loginUser };
};