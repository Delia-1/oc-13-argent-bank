import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { fetchProfileByToken } from "../features/profile/profileSlice";
import UserService from "../services/UserService";
import { setError } from "../features/profile/profileSlice";

export const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const loginUser = async (email, password) => {
    try {
      const token = await UserService.callLoginApi(email, password);
      await dispatch(fetchProfileByToken(token));
      navigate("/profile");
    } catch (error) {
      dispatch(setError(error.message));
      throw error;
    }
  };
  return { loginUser };
};
