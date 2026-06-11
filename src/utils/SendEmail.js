import { createTransport } from "nodemailer";

// Create a transporter using Ethereal test credentials.
// For production, replace with your actual SMTP server details.
const transporter = createTransport({
  service: "gmail",
  //   port: 587,
  //   secure: false, // Use true for port 465, false for port 587
  auth: {
    user: "marwanmedo7777@gmail.com",
    pass: "wydf omya dnts xgpv",
  },
});

export async function sendEmail(Email, username, otp) {
  console.log("sendEmail called", Email, username);
  const info = await transporter.sendMail({
    from: '"sara7a app" <marwanmedo7777@gmail.com>',
    to: `${Email}`,
    subject: `Verify your email`,
    text: `Hello ${username}`, // Plain-text version of the message
    html: `Your otp is ${otp}`, // HTML version of the message
  });
  console.log("Message sent:", info.messageId);
  return info;
}

// Send an email using async/await
// async () => {};
