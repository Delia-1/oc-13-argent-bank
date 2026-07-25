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
