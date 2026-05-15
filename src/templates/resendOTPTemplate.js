export const resendOTPTemplate = (otp) => {
  return `

    <div
      style="
        max-width: 600px;
        margin: auto;
        background: #ffffff;
        border-radius: 12px;
        overflow: hidden;
        font-family: Arial, sans-serif;
        border: 1px solid #e5e7eb;
      "
    >

      <!-- Header -->
      <div
        style="
          background: #2563eb;
          padding: 24px;
          text-align: center;
        "
      >
        <h1
          style="
            color: #ffffff;
            margin: 0;
            font-size: 28px;
          "
        >
          Resend OTP Request
        </h1>
      </div>

      <!-- Body -->
      <div style="padding: 32px">

        <h2
          style="
            color: #111827;
            margin-bottom: 16px;
          "
        >
          Hello 👋
        </h2>

        <p
          style="
            color: #4b5563;
            font-size: 16px;
            line-height: 1.7;
          "
        >
          We received a request to resend your verification OTP.
        </p>

        <p
          style="
            color: #4b5563;
            font-size: 16px;
            line-height: 1.7;
          "
        >
          Please use the OTP below to verify your account.
        </p>

        <!-- OTP BOX -->
        <div
          style="
            margin: 32px 0;
            text-align: center;
          "
        >
          <span
            style="
              display: inline-block;
              background: #2563eb;
              color: #ffffff;
              padding: 16px 32px;
              border-radius: 10px;
              font-size: 32px;
              letter-spacing: 6px;
              font-weight: bold;
            "
          >
            ${otp}
          </span>
        </div>

        <p
          style="
            color: #6b7280;
            font-size: 14px;
            line-height: 1.6;
          "
        >
          This OTP is valid for 10 minutes.
          Please do not share this code with anyone.
        </p>

        <p
          style="
            color: #6b7280;
            font-size: 14px;
            line-height: 1.6;
            margin-top: 24px;
          "
        >
          If you did not request this OTP,
          please ignore this email.
        </p>

      </div>

      <!-- Footer -->
      <div
        style="
          background: #f9fafb;
          padding: 20px;
          text-align: center;
          border-top: 1px solid #e5e7eb;
        "
      >
        <p
          style="
            margin: 0;
            color: #9ca3af;
            font-size: 13px;
          "
        >
          © 2026 Your Company. All rights reserved.
        </p>
      </div>

    </div>

  `;
};
