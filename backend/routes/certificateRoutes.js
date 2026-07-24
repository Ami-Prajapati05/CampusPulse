const express = require('express');
const router = express.Router();
const { getMyCertificates, getCertificateById } = require('../controllers/certificateController');
const { protect } = require('../middleware/authMiddleware');

router.get('/my', protect, getMyCertificates);
router.get('/:certId', getCertificateById);

module.exports = router;