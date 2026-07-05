const nodemailer = require('nodemailer');
require('dotenv').config();

/**
 * Create Nodemailer transporter
 */
function createTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT, 10) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

/**
 * Generate beautiful HTML email template
 */
function generateEmailHTML(birthdayName, birthdayLink) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Birthday Surprise</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="min-height: 100vh;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width: 600px; background: rgba(255,255,255,0.95); border-radius: 24px; overflow: hidden; box-shadow: 0 25px 50px rgba(0,0,0,0.25);">
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #4facfe 100%); padding: 50px 40px; text-align: center;">
              <div style="font-size: 64px; margin-bottom: 10px;">🎂</div>
              <h1 style="color: #ffffff; font-size: 28px; margin: 0; font-weight: 700; text-shadow: 0 2px 10px rgba(0,0,0,0.2);">
                A Special Surprise Awaits!
              </h1>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding: 40px;">
              <p style="color: #333; font-size: 18px; line-height: 1.8; margin: 0 0 20px;">
                Hello <strong style="color: #764ba2;">${birthdayName}</strong>,
              </p>
              <p style="color: #555; font-size: 16px; line-height: 1.8; margin: 0 0 30px;">
                Someone has prepared a beautiful birthday surprise for you.
              </p>
              <p style="color: #555; font-size: 16px; line-height: 1.8; margin: 0 0 30px;">
                Click below to discover your special gift:
              </p>
              <!-- CTA Button -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="center" style="padding: 20px 0;">
                    <a href="${birthdayLink}" 
                       style="display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff; text-decoration: none; padding: 18px 48px; border-radius: 50px; font-size: 18px; font-weight: 600; box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4); transition: transform 0.3s;">
                      🎁 Open Your Surprise
                    </a>
                  </td>
                </tr>
              </table>
              <p style="color: #888; font-size: 14px; line-height: 1.6; margin: 30px 0 0; text-align: center;">
                Enjoy your special day ❤️
              </p>
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background: #f8f9fa; padding: 30px 40px; text-align: center; border-top: 1px solid #eee;">
              <p style="color: #666; font-size: 14px; margin: 0;">
                With love,
              </p>
              <p style="color: #764ba2; font-size: 16px; font-weight: 600; margin: 8px 0 0;">
                Ajay
              </p>
            </td>
          </tr>
        </table>
        <!-- Decorative elements -->
        <p style="color: rgba(255,255,255,0.8); font-size: 12px; margin-top: 30px;">
          ✨ Made with love for your special day ✨
        </p>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

/**
 * Send birthday surprise email
 */
async function sendBirthdayEmail(birthdayName, birthdayEmail, birthdayLink) {
  const transporter = createTransporter();

  const mailOptions = {
    from: process.env.EMAIL_FROM || process.env.SMTP_USER,
    to: birthdayEmail,
    subject: '🎂 A Special Birthday Surprise Is Waiting For You ❤️',
    html: generateEmailHTML(birthdayName, birthdayLink),
    text: `Hello ${birthdayName},\n\nSomeone has prepared a beautiful birthday surprise for you.\n\nClick below:\n${birthdayLink}\n\nEnjoy your special day ❤️\n\nRegards,\nAjay`,
  };

  const info = await transporter.sendMail(mailOptions);
  return info;
}

module.exports = {
  createTransporter,
  generateEmailHTML,
  sendBirthdayEmail,
};
