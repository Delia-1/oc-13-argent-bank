import { login, updateUserName } from "../api/auth";

class UserService {
  async callLoginApi(email, password) {
    try {
      const payload = this.prepareLoginPayload(email, password);
      const response = await login(payload);
      const token = response.body.token;
      return token;
    } catch (error) {
      const userMessage = formatErrorMessage(error);
      throw new Error(userMessage);
    }
  }

  prepareLoginPayload(email, password) {
    if (!email || !email.includes("@")) {
      throw new Error("Invalid email");
    }
    if (!password || password.length < 4) {
      throw new Error("Invalid password");
    }

    return {
      email: email.trim().toLowerCase(),
      password: password.trim(),
    };
  }

  async callUpdateNameApi(firstName, lastName, token) {
    try {
      const payload = this.prepareUpdateNamePayload(firstName, lastName);
      const response = await updateUserName(payload, token);
      return { status: response.status, payload: payload };
    } catch (error) {
      const userMessage = formatErrorMessage(error);
      throw new Error(userMessage);
    }
  }

  prepareUpdateNamePayload(firstName, lastName) {
    if (!firstName || !lastName) {
      throw new Error("Invalid name");
    }

    const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ]+(?:[ '-][A-Za-zÀ-ÖØ-ÿ]+)*$/;

    if (!nameRegex.test(firstName) || !nameRegex.test(lastName)) {
      throw new Error("Invalid first name or last name");
    }

    return {
      firstName: firstName,
      lastName: lastName,
    };
  }
}

export const formatErrorMessage = (error) => {
  if (error.message === "Failed to fetch") {
    return "Unable to reach the server. Please try again later.";
  }

  if (error.message?.includes("Invalid email")) {
    return "Please enter a valid email address.";
  }

  if (error.message?.includes("Invalid password")) {
    return "Your password must be at least 4 characters long.";
  }

  if (error.message?.includes("Invalid name")) {
    return "Please enter a valid first and last name. Special characters are not allowed.";
  }

  if (error.message?.includes("401") || error.message?.includes("400")) {
    return "Invalid email or password.";
  }

  if (error.message?.includes("403")) {
    return "Access denied. You do not have permission to perform this action.";
  }

  if (error.message?.includes("500")) {
    return "Something went wrong on our end. Please try again later.";
  }

  return error.message || "Something went wrong. Please try again.";
};

export default new UserService();
