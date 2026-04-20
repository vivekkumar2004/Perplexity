import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    type: "OAuth2",
    user: process.env.GOOGLE_USER,
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    refreshToken: process.env.GOOGLE_REFRESH_TOKEN,
  },

  tls: {
    rejectUnauthorized: false,
  },
});

transporter.verify((error, success) => {
  if (error) {
    console.log("Connection Error Detail: ", error);
  } else {
    console.log("Email system ready!");
  }
});

export async function sendEmail({ to, subject, html, text }) {
  try {
    const mailOptions = {
      from: `Vivek <${process.env.GOOGLE_USER}>`,
      to: to,
      subject: subject,
      html: html,
      text: text,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Mail Sent: %s", info.messageId);
    return info;
  } catch (error) {
    console.error("SendMail Error: ", error);
    throw error;
  }
}
