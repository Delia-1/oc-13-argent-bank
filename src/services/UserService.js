import { login } from "../api/auth";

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
}
export default new UserService();
