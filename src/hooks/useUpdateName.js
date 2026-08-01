import { useDispatch } from "react-redux";
import UserService from "../services/UserService";
import { updateName } from "../features/profile/profileSlice";

export const useUpdateName = () => {
  const dispatch = useDispatch();

  const updateUserName = async (firstName, lastName, token) => {
    try {
      const response = await UserService.callUpdateNameApi(
        firstName,
        lastName,
        token,
      );
      if (response.status === 200) {
        dispatch(updateName(response.payload));
      }
    } catch (error) {
      console.error("Login failed", error.message);
    }
  };
  return { updateUserName };
};
