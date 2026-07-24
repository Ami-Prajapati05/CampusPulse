const generateQRCode = require('../utils/generateQR');

const generateBookingQR = async (booking) => {
  const qrData = {
    bookingId: booking.bookingId,
    userId: booking.user,
    eventId: booking.event,
    timestamp: Date.now(),
  };
  return await generateQRCode(qrData);
};

module.exports = { generateBookingQR };