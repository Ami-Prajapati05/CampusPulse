const QRCode = require('qrcode');

const generateQRCode = async (data) => {
  try {
    const qrDataUrl = await QRCode.toDataURL(JSON.stringify(data), {
      width: 300,
      margin: 2,
      color: { dark: '#1E293B', light: '#FFFFFF' },
    });
    return qrDataUrl;
  } catch (error) {
    throw new Error('QR Code generation failed');
  }
};

module.exports = generateQRCode;