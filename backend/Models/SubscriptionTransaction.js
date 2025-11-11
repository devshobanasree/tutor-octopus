const mongoose = require("mongoose");

const subscriptionTransaction = new mongoose.Schema({
  email: { type: String},
  subscriptionType: String, // Basic, Pro, Premium, etc.
  amount: Number,
  currency: String,
  status: String, // success, failed, canceled
  transactionId: String, // Stripe transaction ID
  invoice:String,
  createdAt: { type: "String" },
});

module.exports = mongoose.model("Transaction", subscriptionTransaction);
