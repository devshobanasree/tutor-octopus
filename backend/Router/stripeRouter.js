const express = require("express");
const { handleWebhook, createPaymentIntent, createCheckout, stripeSession, getBalanceHistory, getSubscriptionTransactions } = require("../Controllers/stripeController");

const router = express.Router();
const bodyParser = require('body-parser');
const { tokenMiddleware } = require("../Middlewares/token.middleware");

//router.post("/webhook");
router.post("/create-payment-intent",createPaymentIntent);

router.post("/create-checkout-session", tokenMiddleware(['Teacher','Institute','superAdmin']),createCheckout)
router.get("/balance-transaction",getBalanceHistory);
router.get("/subscription-transaction",getSubscriptionTransactions);
// router.get("/stripe-session/",tokenMiddleware(['Teacher','Institute','superAdmin']),stripeSession)



module.exports = router;
