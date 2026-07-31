const profileMockedData = [
  {
    id: "6a47ab4c3c8509849a1bcd0e",
    firstName: "Tony",
    lastName: "Stark",
    email: "tony@stark.com",
  },
  {
    id: "6a47ab4c3c8509849a1bcd0f",
    firstName: "Steve",
    lastName: "Rogers",
    email: "steve@rogers.com",
  },
];

const signInMockedData = [
  {
    id: "6a47ab4c3c8509849a1bcd0e",
    password: "Tony",
    token: "1234",
    email: "tony@stark.com",
  },
  {
    id: "6a47ab4c3c8509849a1bcd0f",
    password: "Steve",
    token: "5678",
    email: "steve@rogers.com",
  },
];

export const loginApiMocked = (email, password) => {
  const user = signInMockedData.find((user) => user.email === email);
  if (!user) {
    throw new Error("no user found");
  }
  return user.token;
};

export const getProfileAPIMocked = (email) => {
  const profile = profileMockedData.find((obj) => obj.email === email);
  if (!profile) {
    throw new Error("Profile not found");
  }
  return profile;
};

const API_URL = "http://localhost:3001/api/v1";

export const login = async (payload) => {
  try {
    const response = await fetch(`${API_URL}/user/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(error.message);
    throw error;
  }
};

export const fetchProfile = async (token) => {
  try {
    const response = await fetch(`${API_URL}/user/profile`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(error.message);
    throw error;
  }
};
