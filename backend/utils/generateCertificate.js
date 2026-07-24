const { v4: uuidv4 } = require('uuid');
const dayjs = require('dayjs');

const generateCertificateId = () => {
  return `CERT-${uuidv4().split('-')[0].toUpperCase()}-${dayjs().format('YYYY')}`;
};

const generateCertificateData = (user, event) => {
  return {
    certificateId: generateCertificateId(),
    studentName: user.name,
    eventName: event.title,
    eventDate: dayjs(event.date).format('MMMM D, YYYY'),
    issuedDate: dayjs().format('MMMM D, YYYY'),
    organizerName: event.organizer?.name || 'CampusPulse',
  };
};

module.exports = { generateCertificateId, generateCertificateData };