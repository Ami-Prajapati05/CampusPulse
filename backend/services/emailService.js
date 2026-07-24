const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendEmail = async ({ to, subject, html }) => {
  try {
    await transporter.sendMail({
      from: `"CampusPulse" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
    });
  } catch (error) {
    console.error('Email send error:', error.message);
  }
};

const sendBookingConfirmation = async (user, event, booking) => {
  await sendEmail({
    to: user.email,
    subject: `Booking Confirmed - ${event.title}`,
    html: `<h2>Booking Confirmed!</h2><p>Hi ${user.name}, your booking for <strong>${event.title}</strong> is confirmed.</p><p>Booking ID: ${booking.bookingId}</p>`,
  });
};

module.exports = { sendEmail, sendBookingConfirmation };