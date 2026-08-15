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
