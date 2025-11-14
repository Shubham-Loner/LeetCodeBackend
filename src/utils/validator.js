const validator = require("validator");

const validate = (data) => {
  const requiredFields = ["firstName", "emailId", "password"];

  // Check all required fields exist
  const isAllowed = requiredFields.every((key) => Object.keys(data).includes(key));
  if (!isAllowed) throw new Error("Something is missing");

  // Validate email
  if (!validator.isEmail(data.emailId)) {
    throw new Error("Invalid email");
  }

  // Validate password strength
  if (!validator.isStrongPassword(data.password)) {
    throw new Error("Create a strong password");
  }
};

module.exports = validate;
