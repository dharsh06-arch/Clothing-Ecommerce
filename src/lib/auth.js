import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

export const generateToken = (userId) => {
  try {
    const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    return token;
  } catch (error) {
    console.log("JWT Error:", error.message);
  }
};

export const verifyToken = async () => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    // 1. Check token exists
    if (!token) {
      return null;
    }

    // 2. Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    return decoded; // contains userId etc.
  } catch (error) {
    console.log("Token verification failed:", error.message);
    return null;
  }
};
