const Razorpay = require("razorpay");
const crypto = require("crypto");

let razorpay = null;

if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET &&
    process.env.RAZORPAY_KEY_ID !== "your_razorpay_key_id") {

  razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });

} else {
  console.warn("⚠ Razorpay keys not found. Payment module is disabled.");
}

const createOrder = async (amount, currency = "INR", receipt) => {
  if (!razorpay) {
    throw new Error("Razorpay is not configured.");
  }

  return await razorpay.orders.create({
    amount: amount * 100,
    currency,
    receipt,
  });
};

const verifyPayment = (orderId, paymentId, signature) => {
  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");

  return expectedSignature === signature;
};

module.exports = {
  razorpay,
  createOrder,
  verifyPayment,
};