require('dotenv').config();
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.APP_PASSWORD, 
  },
});

transporter.verify((error, success) => {
  if (error) console.error('Error connecting to email server:', error);
  else console.log('Email server is ready to send messages');
});

const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"CampusComplaints" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
      html,
    });
    console.log('Message sent: %s', info.messageId);
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

module.exports = sendEmail;

if (require.main === module) {
  (async () => {
    try {
      const recipient = process.env.TEST_EMAIL || process.argv[2];
      if (!recipient) {
        console.error('Provide recipient via TEST_EMAIL env or as first CLI argument (node nodemailer.service.js user@example.com)');
        process.exit(1);
      }

      await sendEmail(
        recipient,
        "Complaint Resolved - Confirmation",
        "Dear User,\n\nYour complaint has been successfully resolved.\n\nThank you for your patience.\n\nRegards,\nSupport Team",
        `
          <p>Dear User,</p>
          <p>Your complaint has been <strong>successfully resolved</strong>.</p>
          <p>Thank you for your patience.</p>
          <p>Regards,<br>CampusComplaints</p>
        `
      );
    } catch (err) {
      process.exitCode = 1;
    }
  })();
}
