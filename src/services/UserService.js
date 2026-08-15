import { login, updateUserName } from "../api/userApi";
import { formatErrorMessage } from "../errors/errorshandler";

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

export default new UserService();
