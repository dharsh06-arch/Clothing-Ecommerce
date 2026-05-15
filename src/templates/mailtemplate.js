export const otptemplate = (otp) => {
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

      <div
        style="
          background: #111827;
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
          Email Verification
        </h1>
      </div>

      <div style="padding: 32px">

        <h2
          style="
            color: #111827;
            margin-bottom: 16px;
          "
        >
          Hello User 👋
        </h2>

        <p
          style="
            color: #4b5563;
            font-size: 16px;
            line-height: 1.6;
          "
        >
          Thank you for registering with us.
          Please use the OTP below to verify your email address.
        </p>

        <div
          style="
            margin: 32px 0;
            text-align: center;
          "
        >
          <span
            style="
              display: inline-block;
              background: #111827;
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

      </div>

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
