const jwt = require("jsonwebtoken");

const generateToken = (userId) => {
  try {
    const token = jwt.sign({ userId }, process.env.JWT, {
      expiresIn: "7d",
    });

    return token;
  } catch (error) {
    console.log("JWT Error:", error.message);
  }
};

module.exports = generateToken;
