const express = require('express');
const router = express.Router();
const { initiatePayment, verifyAndConfirmPayment, getMyPayments } = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

router.post('/initiate', protect, initiatePayment);
router.post('/verify', protect, verifyAndConfirmPayment);
router.get('/my', protect, getMyPayments);

module.exports = router;