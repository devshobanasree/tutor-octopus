const {Educator_info}=require('../Models/Educator_info');
const Stripe = require('stripe');

const stripe = Stripe('sk_test_51Q39K400sPp1oMRDlQ7JMLyr7PO6yqpUrSOaSqgTD0bi4b4bsP8DKIthd7mFLgfj9U0FiVUyM6xGwWdloC30jec7005WaX43X3'); // Replace with your secret key




exports.CreatePayment = async (req, res) => {
    try {
        const { amount, currency } = req.body;
    
        const paymentIntent = await stripe.paymentIntents.create({
          amount, // Amount in cents (e.g., $10 = 1000)
          currency, // e.g., 'usd'
        });
    
        res.send({
          clientSecret: paymentIntent.client_secret,
        });
      } catch (error) {
        console.error(error);
        res.status(500).send({ error: error.message });
      }
};