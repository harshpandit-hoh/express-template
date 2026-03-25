import nodemailer from "nodemailer";

const sendOTPEmail = async (email: string, otp: number) => {
  const subject = "Your MIS Chatbot Login OTP";
  const htmlContent = generateOTPEmailTemplate(otp, email);

  return await sendMail(email, subject, htmlContent);
};

const createTransporter = () => {
  const config = {
    host: "email-smtp.ap-south-1.amazonaws.com",
    FROM: "response@houseofhiranandani.com",
    Form_name: "MIS Chatbot",
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: "AKIAWEORL2NINFDEZING",
      pass: "BET7cKkOW75w/vG/lrg5TtBg7P/ysq9NuqLRel51lCex",
    },
    tls: {
      rejectUnauthorized: false, // Allow self-signed certificates
    },
  };

  console.log("SMTP Configuration:", {
    host: config.host,
    port: config.port,
    user: config.auth.user
      ? config.auth.user.substring(0, 5) + "***"
      : "not set",
    from: config.FROM,
  }); // Log config for debugging (without sensitive info)

  if (process.env.SMTP_ENCRYPTION && process.env.SMTP_ENCRYPTION !== "null") {
    config.secure = process.env.SMTP_ENCRYPTION === "ssl";
  }

  return nodemailer.createTransport(config);
};

const sendMail = async (to: string, subject: string, htmlContent: string) => {
  try {
    const transporter = createTransporter();

    // Verify SMTP connection first
    console.log("Verifying SMTP connection...");
    await transporter.verify();
    console.log("SMTP connection verified successfully");

    console.log("Sending email to:", to);
    const config = {
      host: "email-smtp.ap-south-1.amazonaws.com",
      FROM: "response@houseofhiranandani.com",
      Form_name: "MIS Chatbot",
      port: 587,
      secure: false,
      auth: {
        user: "AKIAWEORL2NINFDEZING",
        pass: "BET7cKkOW75w/vG/lrg5TtBg7P/ysq9NuqLRel51lCex",
      },
    };

    const mailOptions = {
      from: `${config.Form_name} <${config.FROM}>`,
      to: to,
      subject: subject,
      html: htmlContent,
      text: htmlContent.replace(/<[^>]*>/g, ""), // Strip HTML tags for text version
    };

    console.log("Mail options:", {
      from: mailOptions.from,
      to: mailOptions.to,
      subject: mailOptions.subject,
    });

    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Email sent successfully!");
    console.log("Message ID:", info.messageId);
    console.log("Response:", info.response);

    return { success: true, messageId: info.messageId, info: info };
  } catch (error: any) {
    console.error("❌ Error sending email:", error.message);
    console.error("Full error:", error);
    return { success: false, error: error.message };
  }
};

const generateOTPEmailTemplate = (otp: number, userEmail: string) => {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Your Login OTP</title>
        <style>
            body {
                font-family: Arial, sans-serif;
                line-height: 1.6;
                color: #333;
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
                background-color: #f4f4f4;
            }
            .container {
                background: white;
                padding: 30px;
                border-radius: 10px;
                box-shadow: 0 0 20px rgba(0,0,0,0.1);
            }
            .header {
                text-align: center;
                border-bottom: 2px solid #f1c40f;
                padding-bottom: 20px;
                margin-bottom: 20px;
            }
            .header h1 {
                color: #2c3e50;
                margin: 0;
                font-size: 28px;
            }
            .otp-box {
                background: #f8f9fa;
                border: 2px solid #f1c40f;
                border-radius: 8px;
                padding: 20px;
                text-align: center;
                margin: 20px 0;
            }
            .otp-code {
                font-size: 32px;
                font-weight: bold;
                color: #2c3e50;
                letter-spacing: 5px;
                margin: 10px 0;
            }
            .footer {
                text-align: center;
                margin-top: 30px;
                padding-top: 20px;
                border-top: 1px solid #eee;
                color: #777;
                font-size: 14px;
            }
            .warning {
                background: #fff3cd;
                border: 1px solid #ffeaa7;
                border-radius: 5px;
                padding: 15px;
                margin: 20px 0;
                color: #856404;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>MIS Chatbot Login</h1>
                <p>Your One-Time Password (OTP)</p>
            </div>
            
            <p>Hello,</p>
            <p>You requested to login to your MIS Chatbot using email: <strong>${userEmail}</strong></p>
            
            <div class="otp-box">
                <p>Your verification code is:</p>
                <div class="otp-code">${otp}</div>
                <p><small>This code is valid for 10 minutes</small></p>
            </div>
            
            <div class="warning">
                <strong>Security Notice:</strong> Never share this OTP with anyone. MIS Chatbot staff will never ask for your OTP.
            </div>
            
            <p>If you didn't request this login, please ignore this email or contact support.</p>
            
            <div class="footer">
                <p>This is an automated message from MIS Chatbot System.</p>
                <p>&copy; 2025 House of Hiranandani. All rights reserved.</p>
            </div>
        </div>
    </body>
    </html>
  `;
};

export { sendOTPEmail };
