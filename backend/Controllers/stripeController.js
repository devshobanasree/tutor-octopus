const { Educator_info } = require("../Models/Educator_info");
const ProductPrice = require("../Models/ProductPriceModel");
const { GetAllProducts } = require("./SubscriptionConfig");

const stripe = require("stripe")("sk_test_51PAXkMSGoMPFaHdYVwKMjrle2LDq21ATUSIL3ieTf5PKSGhVjTVSBSAaW1l7RGor5bETQZgmKlq3I2OzrszMZurD00bVtrJNbR");

// Load the signing secret from environment variables
const endpointSecret = "whsec_d80fc3f55fc6b98ad1a1cb110f9a9f655be9f3b2a605f59cd110d6bfa78b1b8e";

const SubscribedUser = require('../Models/SubscribedUserModal');








// const priceMap = {
//   silver: {
//     monthly: 'price_1QpiCkSGoMPFaHdYH0bcBbdj',
//    // yearly: 'price_silver_yearly_id',
//   },
//   gold: {
//     monthly: 'price_1QpiDwSGoMPFaHdYUcDOQnVM',
//    // yearly: 'price_gold_yearly_id',
//   },
//   platinum: {
//     monthly: 'price_1QplDbSGoMPFaHdYufXdGYzZ',
//    // yearly: 'price_platinum_yearly_id',
//   },
// };



// const priceMap= GetAllProducts();
// console.log(priceMap)

exports.createPaymentIntent = async (req, res) => {
    const { amount, currency = "usd" } = req.body;
  
    if (!amount || isNaN(amount) || amount <= 0) {
      return res.status(400).json({ message: "Invalid amount specified" });
    }
  
    try {
      // Create a payment intent with amount and currency
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Stripe expects amount in cents
        currency,
      });
  
      res.status(200).json({
        clientSecret: paymentIntent.client_secret,
        paymentIntentId: paymentIntent.id,
      });
    } catch (error) {
      console.error("Error creating payment intent:", error);
      res.status(500).json({ message: "Payment intent creation failed" });
    }
  };


exports.handleWebhook = (req, res) => {
    const sig = req.headers["stripe-signature"];
    let event;
    //console.log('hello.......37')
  
    try {
      // Verify the Stripe event
      event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
    } catch (err) {
      console.error(`Webhook signature verification failed: ${err.message}`);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }
  
    // Handle the event based on the event type
    switch (event.type) {
     
      case "payment_intent.succeeded":
        const paymentIntent = event.data.object;
        console.log("Payment succeeded:", paymentIntent);
        // Add your business logic here
        break;
      case "payment_intent.payment_failed":
        const failedIntent = event.data.object;
        console.log("Payment failed:", failedIntent);
        // Handle the failed payment here
        break;
      case "checkout.session.completed":
        const session = event.data.object;
        console.log("Checkout session completed:", session);
        // Handle successful checkout session
        break;
      default:
        console.log(`Unhandled event type ${event.type}`);
    }
  
    // Return a response to acknowledge receipt of the event
    res.status(200).json({ received: true });
  };

exports.createCheckout=async (req, res,next) => {
  try {
    const {subscriptionId}=req.body;
   // const priceId = priceMap[subscriptionType.toLowerCase()];
   const priceId=await ProductPrice.findById(subscriptionId);


   const existingCustomers = await stripe.customers.list({
    email:req.user.email,
    limit: 1,
  });

  if (existingCustomers.data.length > 0) {
    // Customer already exists
    customer = existingCustomers.data[0];

    // Check if the customer already has an active subscription
    const subscriptions = await stripe.subscriptions.list({
      customer: customer.id,
      status: "active",
      limit: 1,
    });

    if (subscriptions.data.length > 0) {
      // Customer already has an active subscription, send them to biiling portal to manage subscription

      const stripeSession = await stripe.billingPortal.sessions.create({
        customer: customer.id,
        return_url: "http://localhost:3000/",
      });
      return res.status(200).json({ url: stripeSession.url,success:true });
    }
  } else {
    // No customer found, create a new one
    customer = await stripe.customers.create({
      email: req.user.email,
      metadata: {
        userId: req.user.userId, // Replace with actual Auth0 user ID
      },
    });
  }

    const session = await stripe.checkout.sessions.create({
      success_url: `${process.env.CLIENT_URL}`,
      cancel_url: `${process.env.CLIENT_URL}`,

      
      line_items: [
        {
          price: priceId?.priceData?.id,
          quantity: 1,
          //I want to add a productName 
        },
      ],
      metadata: {
        productName:priceId?.product?.name ,
        priceId:priceId?.priceData?.id,
        userId:req.user.userId
      },
      mode: 'subscription',
      payment_method_types: ["card"],
      customer_email:req.user.email
    });
   console.log("session: ", session.id, session.url, session)

    // get id, save to user, return url
    const sessionId = session.id;
    console.log("sessionId: ", sessionId);

    await Educator_info.findByIdAndUpdate(req?.user?.userId,{
      $set:{
        sessionId:sessionId
      }
    })
    // save session.id to the user in your database
     res.status(200).json({ url: session.url ,success:true})
    //next()
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
}



// exports.stripeSession= async (req, res) => {
//   console.log("req.body: ", req.body);
//   const { userId } = req.user;
//   console.log("userId: ", userId);

//   const userData=await Educator_info.findById(userId);
//   console.log(userData?.sessionId,"..................149")
//   if(!userData.sessionId) 
//   return res.send("fail");

//   try {
//       // check session
//       const session = await stripe.checkout.sessions.retrieve(userData.sessionId);
//       console.log("session: ", session);    
//       // update the user
//       if (session && session.status === "complete") {
//         console.log("session-142.............",session)
//         let updatedUser = await Educator_info.findByIdAndUpdate(
//           userId,
//          {
//           $set:{
//             subscriptionType:session?.metadata?.productName
            
//           }
//          }
//         );
//         updatedUser = updatedUser[0];
//         console.log(updatedUser);
    
//         return res.send("success");
//       } else {
//         return res.send("fail");
//       }
//   } catch (error) {
//       // handle the error
//       console.error("An error occurred while retrieving the Stripe session:", error);
//       return res.send("fail");
//   }
// }



// exports.stripeSession = async (req, res) => {
//   console.log("req.body: ", req.body);
//   const { userId } = req.user;
//   console.log("userId: ", userId);

//   const userData = await Educator_info.findById(userId);
//   console.log(userData?.sessionId, "..................149");
  
//   if (!userData.sessionId) return res.status(400).send("Session ID not found.");

//   try {
//     // Retrieve session from Stripe
//     const session = await stripe.checkout.sessions.retrieve(userData.sessionId);
//     const paymentIntentId = session.payment_intent;
//     console.log("session: ", session);

//     // Ensure the session is paid
//     if (session && session.payment_status === "paid") {
//       console.log("session-142.............", session);
//       const customerId = session.customer;
//       const paymentMethodId = session.payment_method_types[0];
    
//       // Attach and set the payment method as default
//       await stripe.paymentMethods.attach(paymentMethodId, { customer: customerId });
//       await stripe.customers.update(customerId, {
//         invoice_settings: { default_payment_method: paymentMethodId },
//       });

//       const subscription = await stripe.subscriptions.create({
//         customer: session.customer,
//         items: [{ price: session.metadata.priceId }],
//         metadata: { userId: userId },
//       });
    
//       // Save subscription details in the SubscribedUser model
//       const newSubscribedUser = new SubscribedUser({
//         userId,
//         subscriptionId: subscription.id,
//         subscriptionType: session.metadata.productName,
//         subscriptionStatus: subscription.status,
//         subscriptionStartDate: new Date(subscription.current_period_start * 1000),
//         subscriptionEndDate: new Date(subscription.current_period_end * 1000),
//       });
    
//       await newSubscribedUser.save();
    
//       res.status(200).send({ message: "Subscription created successfully.", subscription });
      
//       console.log("Updated user: ", updatedUser);

//       return res.status(200).send({ message: "Subscription created successfully.", updatedUser });
//     } 
//     else {
//       return res.status(400).send("Payment not successful.");
//     }
//   } catch (error) {
//     // Handle errors gracefully
//     console.error("An error occurred while processing the Stripe session:", error);
//     return res.status(500).send("Internal server error.");
//   }
// };


// app.post("/webhook",
 exports.stripeSession=async (req, res) => {
 // const db = client.db("subDB");
  //const subscriptions = db.collection("subscriptions");

  const payload = req.body;
  const sig = req.headers["stripe-signature"];
  let event;

  try {
    event = stripe.webhooks.constructEvent(payload, sig, endpointSecret);
    console.log(event.type);
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "invoice.payment_succeeded") {
    const invoice = event.data.object;
    console.log(invoice,"..............272")

    // On payment successful, get subscription and customer details
    const subscription = await stripe.subscriptions.retrieve(
      event.data.object.subscription
    );
    const customer = await stripe.customers.retrieve(
      event.data.object.customer
    );

    //   console.log(subscription,customer);

    if (invoice.billing_reason === "subscription_create") {
      // Handle the first successful payment
      // DB code to update the database for first subscription payment

      const subscriptionDocument = {
        userId: customer?.metadata?.userId,
        subscriptionId: event.data.object.subscription,
        subscriptionEndDate: subscription.current_period_end * 1000,
      };

      // // Insert the document into the collection
      const result = await SubscribedUser.insertOne(subscriptionDocument);
      console.log(`A document was inserted with the _id: ${result.insertedId}`);
      console.log(
        `First subscription payment successful for Invoice ID: ${customer.email} ${customer?.metadata?.userId}`
      );
    } else if (
      invoice.billing_reason === "subscription_cycle" ||
      invoice.billing_reason === "subscription_update"
    ) {
      // Handle recurring subscription payments
      // DB code to update the database for recurring subscription payments

      // Define the filter to find the document with the specified userId
      const filter = { userId: customer?.metadata?.userId };

      // Define the update operation to set the new endDate
      const updateDoc = {
        $set: {
          subscriptionEndDate: subscription.current_period_end * 1000,
          // recurringSuccessful_test: true,
        },
      };

      // Update the document
      const result = await SubscribedUser.updateOne(filter, updateDoc);

      if (result.matchedCount === 0) {
        console.log("No documents matched the query. Document not updated");
      } else if (result.modifiedCount === 0) {
        console.log(
          "Document matched but not updated (it may have the same data)"
        );
      } else {
        console.log(`Successfully updated the document`);
      }

      console.log(
        `Recurring subscription payment successful for Invoice ID: ${invoice.id}`
      );
    }

    console.log(
      new Date(subscription.current_period_end * 1000),
      subscription.status,
      invoice.billing_reason
    );
  }

  // For canceled/renewed subscription
  if (event.type === "customer.subscription.updated") {
    const subscription = event.data.object;
    // console.log(event);
    if (subscription.cancel_at_period_end) {
      console.log(`Subscription ${subscription.id} was canceled.`);
      // DB code to update the customer's subscription status in your database
    } else {
      console.log(`Subscription ${subscription.id} was restarted.`);
      // get subscription details and update the DB
    }
  }

  res.status(200).end();
};



exports.getBalanceHistory = async (req,res) => {
  try {
    const threeMonthsAgo = Math.floor(new Date().setMonth(new Date().getMonth() - 3) / 1000);

    const balanceTransactions = await stripe.balanceTransactions.list({
      created: { gte: threeMonthsAgo },
      limit: 100,
    });

   
    return res.status(200).json({data:balanceTransactions.data}) 
  } catch (error) {
    console.error("Error fetching balance transactions:", error);
    return res.status(404).send({
      message:error.message
    });
  }
};






exports.getSubscriptionTransactions = async (req, res) => {
  try {
    const threeMonthsAgo = Math.floor(Date.now() / 1000) - 3 * 30 * 24 * 60 * 60; // 3 months ago in seconds

    // Fetch invoices from Stripe
    const invoices = await stripe.invoices.list({
      created: { gte: threeMonthsAgo },
      limit: 100,
    });

    // Extract required fields
    const requiredData = invoices?.data?.map((item) => ({
      email: item?.customer_email || "N/A",
      amount: item?.amount_paid || 0,
      currency: item?.currency || "USD",
      status: item?.status || "unknown",
      transactionId: item?.id,
      invoice: item?.hosted_invoice_url || "",
      createdAt: new Date(item?.created * 1000).toLocaleDateString("en-GB"),
      billing_reason: item?.billing_reason || "N/A",
    }));

    // Calculate total revenue (sum of all paid invoices)
    const totalRevenue = requiredData
      .filter((item) => item.status === "paid")
      .reduce((sum, item) => sum + item.amount, 0);

    // Count new subscribers, renewals, cancellations, and failed payments
    const newSubscribers = requiredData.filter(
      (item) => item.billing_reason === "subscription_create" && item.status === "paid"
    ).length;

    const renewals = requiredData.filter(
      (item) => item.billing_reason === "subscription_cycle" && item.status === "paid"
    ).length;

    const cancellations = requiredData.filter(
      (item) => item.billing_reason === "subscription_cancel" && item.status === "voided"
    ).length;

    const failedPayments = requiredData.filter((item) => item.status === "voided").length;

    return res.status(200).json({
      success: true,
      data: requiredData,
      totalRevenue,
      newSubscribers,
      renewals,
      cancellations,
      failedPayments,
    });
  } catch (error) {
    console.error("Error fetching subscription transactions:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



//getBalanceHistory().then(console.log);



  
