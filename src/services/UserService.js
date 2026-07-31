class UserService {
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
