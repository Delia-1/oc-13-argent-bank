import { useDispatch } from "react-redux";
import UserService from "../services/UserService";
import { updateName } from "../features/profile/profileSlice";
import { setError, clearError } from "../features/profile/profileSlice";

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
        dispatch(clearError());
      }
    } catch (error) {
      dispatch(setError(error.message));
      throw error;
    }
  };
  return { updateUserName };
};
