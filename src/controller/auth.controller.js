import { connectDB } from "@/lib/config/db";
import User from "@/models/User";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { findUserByEmail } from "@/service/userService";
import {
  sendOTPEmail,
  sendResendOTP,
  sendVerificationSuccessEmail,
} from "@/lib/sendmail";
import generateToken from "@/lib/jwt/generateToken";
import { createCookie } from "@/lib/jwt/cookies";

// ============================ REGISTER USER ============================

export const registerUser = async (req) => {
  try {
    // Connect Database
    await connectDB();

    // Get Request Body
    const body = await req.json();

    const { name, email, password, c_password } = body;


    if (!name || !email || !password || !c_password) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 },
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters long" },
        { status: 400 },
      );
    }

    if (password !== c_password) {
      return NextResponse.json(
        { error: "Passwords do not match" },
        { status: 400 },
      );
    }


    const hashedPassword = await bcrypt.hash(password, 10);


    const existingUser = await findUserByEmail(email);

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);


    if (existingUser) {
      if (existingUser.isVerified) {
        return NextResponse.json(
          { error: "User already exists with this email" },
          { status: 400 },
        );
      }

      existingUser.name = name;
      existingUser.password = hashedPassword;
      existingUser.oneTimePassword = otp;
      existingUser.otpExpiry = otpExpiry;

      await existingUser.save();
    } else {

      const newUser = new User({
        name,
        email,
        password: hashedPassword,
        oneTimePassword: otp,
        otpExpiry,
        isVerified: false,
      });

      await newUser.save();
    }


    await sendOTPEmail({
      email,
      otp,
    });

    return NextResponse.json(
      { message: "OTP sent successfully to your email" },
      { status: 201 },
    );
  } catch (error) {
    console.log(error);

    return NextResponse.json({ error: error.message }, { status: 500 });
  }
};

// ============================ VERIFY OTP ============================

export const verifyOTP = async (req) => {
  try {
    await connectDB();

    const body = await req.json();

    const { email, otp } = body;

    if (!email || !otp) {
      return NextResponse.json(
        { error: "Email and OTP are required" },
        { status: 400 },
      );
    }

    const user = await findUserByEmail(email);

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (new Date() > user.otpExpiry) {
      return NextResponse.json({ error: "OTP expired" }, { status: 400 });
    }

    if (user.oneTimePassword !== otp) {
      return NextResponse.json({ error: "Invalid OTP" }, { status: 400 });
    }


    user.isVerified = true;

    // Remove OTP after successful verification
    user.oneTimePassword = null;
    user.otpExpiry = null;

    await user.save();
    await sendVerificationSuccessEmail({
      email,
    });
    return NextResponse.json(
      { message: "OTP verified successfully" },
      { status: 200 },
    );
  } catch (error) {
    console.log(error);

    return NextResponse.json({ error: error.message }, { status: 500 });
  }
};

export const resendOTP = async (req) => {
  try {
    await connectDB();

    const body = await req.json();

    const { email } = body;

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const user = await findUserByEmail(email);

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (user.isVerified) {
      return NextResponse.json(
        { error: "User already verified" },
        { status: 400 },
      );
    }

    const resendOTP = Math.floor(100000 + Math.random() * 900000).toString();

    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

    user.oneTimePassword = resendOTP;
    user.otpExpiry = otpExpiry;

    await user.save();

    await sendResendOTP({
      email,
      otp: resendOTP,
    });

    return NextResponse.json(
      { message: "OTP resent successfully" },
      { status: 200 },
    );
  } catch (error) {
    console.log(error);

    return NextResponse.json({ error: error.message }, { status: 500 });
  }
};

export const login = async (req) => {

  const body = await req.json();
  try {
    const { email, password } = body;
    if (!email || !password) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 },
      );
    }

    const user = await findUserByEmail(email);

    if (!user) {
      return NextResponse.json({ error: "user not found " }, { status: 400 });
    }

    if (!user.isVerified) {
      return NextResponse.json(
        { error: "Please verify your account first" },
        { status: 400 },
      );
    }
    const compare_pass = await bcrypt.compare(password, user.password);

    if (!compare_pass) {
      return NextResponse.json(
        { error: "invalid credentials " },
        { status: 400 },
      );
    }

    const token = await generateToken(user._id);
    const usersave = await user.create({
      token,
      email : user.email,
      password:user.password
    })
    createCookie();
    return NextResponse.json(
      {
        message: "Login successful",
        usersave,
      },
      { status: 200 },
    );
  } catch (error) {
    console.log(error);
  }
};
