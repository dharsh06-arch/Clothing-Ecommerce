export const verificationSuccessTemplate = () => {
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
          background: #16a34a;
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
          Account Verified ✅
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
          Welcome 👋
        </h2>

        <p
          style="
            color: #4b5563;
            font-size: 16px;
            line-height: 1.7;
          "
        >
          Your email has been verified successfully.
        </p>

        <p
          style="
            color: #4b5563;
            font-size: 16px;
            line-height: 1.7;
          "
        >
          Your account is now active and you can start using all features of our platform.
        </p>

        <!-- Success Box -->
        <div
          style="
            margin: 32px 0;
            background: #f0fdf4;
            border: 1px solid #bbf7d0;
            padding: 20px;
            border-radius: 10px;
            text-align: center;
          "
        >
          <p
            style="
              margin: 0;
              color: #15803d;
              font-size: 18px;
              font-weight: bold;
            "
          >
            Verification Successful 🎉
          </p>
        </div>

        <p
          style="
            color: #6b7280;
            font-size: 14px;
            line-height: 1.6;
          "
        >
          If you did not perform this action,
          please contact support immediately.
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
