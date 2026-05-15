import jwt from "jsonwebtoken";

export const generateToken = (user) => {
  try {
    const jwttoken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    return jwttoken;
  } catch (error) {
    throw error;
  }
};
