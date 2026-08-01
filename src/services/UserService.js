import { login, updateUserName } from "../api/auth";

class UserService {
  async callLoginApi(email, password) {
    try {
      const payload = this.prepareLoginPayload(email, password);
      const response = await login(payload);
      const token = response.body.token;
      return token;
    } catch (error) {
      console.error("Login failed", error.message);
      throw error;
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
      console.error("Update name failed", error.message);
      throw error;
    }
  }

  prepareUpdateNamePayload(firstName, lastName) {
    if (!firstName || !lastName) {
      throw new Error("Invalid email");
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
