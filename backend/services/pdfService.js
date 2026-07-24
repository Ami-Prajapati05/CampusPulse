const generateTicketHTML = (booking, user, event) => {
  return `
    <!DOCTYPE html>
    <html>
    <head><title>Ticket - ${event.title}</title></head>
    <body style="font-family: Arial, sans-serif; padding: 20px;">
      <div style="border: 2px solid #2563EB; border-radius: 12px; padding: 24px; max-width: 500px; margin: 0 auto;">
        <h1 style="color: #2563EB;">CampusPulse</h1>
        <h2>${event.title}</h2>
        <p><strong>Name:</strong> ${user.name}</p>
        <p><strong>Booking ID:</strong> ${booking.bookingId}</p>
        <p><strong>Date:</strong> ${new Date(event.date).toLocaleDateString()}</p>
        <p><strong>Venue:</strong> ${event.venue}</p>
        <p><strong>Ticket Type:</strong> ${booking.ticketTier}</p>
        <img src="${booking.qrCode}" alt="QR Code" style="width: 150px;" />
      </div>
    </body>
    </html>
  `;
};

module.exports = { generateTicketHTML };