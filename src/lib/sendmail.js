import { otptemplate } from "@/templates/mailtemplate";
import { transporter } from "./nodemailer";
import { verificationSuccessTemplate } from "@/templates/verificationEmailTemplate";
import { resendOTPTemplate } from "@/templates/resendOTPTemplate";

// Common Sender
const sender = '"Ammu" <dharshini.codes@gmail.com>';

// ================= OTP EMAIL =================

export const sendOTPEmail = async ({ email, otp }) => {
  try {
    const info = await transporter.sendMail({
      from: sender,
      to: email,
      subject: "Verification OTP Mail",
      html: otptemplate(otp),
    });

    console.log("OTP Mail Sent:", info.messageId);
  } catch (err) {
    console.error("Error while sending OTP mail:", err);
  }
};

// ================= VERIFICATION SUCCESS EMAIL =================

export const sendVerificationSuccessEmail = async ({ email }) => {
  try {
    const info = await transporter.sendMail({
      from: sender,
      to: email,
      subject: "Account Verified Successfully",
      html: verificationSuccessTemplate(),
    });

    console.log("Verification Mail Sent:", info.messageId);
  } catch (error) {
    console.log("Verification Email Error:", error);
  }
};
export const sendResendOTP = async ({ email, otp }) => {
  try {
    const info = await transporter.sendMail({
      from: sender,
      to: email,
      subject: "Resend OTP Mail",
      html: resendOTPTemplate(otp),
    });

    console.log(" resendOTP Mail Sent:", info.messageId);
  } catch (error) {
    console.error("Error while sending resendOTP mail:", err);
  }
};
