//importing all libraries , middlewares and files required
const express = require('express');
// const rateLimit = require('express-rate-limit');
const http = require("http");
const { Server } = require("socket.io");
const app = express();
const admin = require("./helpers/firebaseAdmin");
require('dotenv/config');
const stripe = require("stripe")(process.env.STRIPE_SECRET);

//const endpointSecret='whsec_POOuuUMGKeTZiG3Ju1KMNpj5jaU31ZC0';
app.post('/webhook', express.raw({type: 'application/json'}), async (request, response) => {
  let event = request.body;
  console.log(event.toString(),"....145")
  // Only verify the event if you have an endpoint secret defined.
  // Otherwise use the basic event deserialized with JSON.parse
  if (process.env.WEBHOOK_SECRET) {
    // Get the signature sent by Stripe
    const signature = request.headers['stripe-signature'];
    console.log(signature,"....151")
    try {
      event = stripe.webhooks.constructEvent(
        request.body,
        signature,
        process.env.WEBHOOK_SECRET
      );
      console.log(event.type,"...........24");
    } catch (err) {
      console.log(`⚠️  Webhook signature verification failed.`, err.message);
      return response.sendStatus(400);
    }
  }

  // Handle the event
  switch (event.type) {
    case 'payment_intent.succeeded':
      const paymentIntent = event.data.object;
      console.log(`PaymentIntent for ${paymentIntent.amount} was successful!`);
      // Then define and call a method to handle the successful payment intent.
       handlePaymentIntentSucceeded(paymentIntent);
      break;
    case 'payment_method.attached':
      const paymentMethod = event.data.object;
      // Then define and call a method to handle the successful attachment of a PaymentMethod.
      // handlePaymentMethodAttached(paymentMethod);
      break;
    case'invoice.payment_succeeded':
    const invoice = event.data.object;
    console.log(invoice,"..............272")

    // On payment successful, get subscription and customer details
    const subscription = await stripe.subscriptions.retrieve(
      event.data.object.subscription
    );
    const customer = await stripe.customers.retrieve(
      event.data.object.customer
    );

      console.log(subscription,customer,".................58",invoice.billing_reason,".......58");

    if (invoice.billing_reason === "subscription_create") {
      // Handle the first successful payment
      // DB code to update the database for first subscription payment

      const subscriptionDocument = {
        userId: customer?.id,
        subscriptionId: subscription.id,
        subscriptionStartDate:subscription.current_period_start*1000,
        subscriptionEndDate: subscription.current_period_end * 1000,
        email:subscription.email
      };

      // // Insert the document into the collection
      const result = await SubscribedUser.create(subscriptionDocument)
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
    }
    
    default:
      // Unexpected event type
      console.log(`Unhandled event type ${event.type}.`);
  }

  // Return a 200 response to acknowledge receipt of the event
  response.status(200).send();
});
const bodyParser = require('body-parser');
// const apiLimiter = rateLimit({
//   windowMs: 60 * 60 * 1000, // 60 minutes
//   max: 200, // Limit each IP to 100 requests per `window` (60 minutes)
//   message: {message:'Too many requests, please try again later.',status:420},
//   headers: true, // Enable rate limit headers,
//   status:429
// });
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
//app.use('/webhook', bodyParser.raw({ type: 'application/json' }));
//app.use(bodyParser.json());
app.use(express.json());


// app.use(apiLimiter)

const mongoose = require('mongoose');

const cors = require('cors');
const userRouter = require('./Router/userRouter')
const studentRouter = require('./Router/studentRouter')
const instituteRouter = require('./Router/instituteRouter')
const calenderRouter = require('./Router/calenderRouter')
const questionRouter = require('./Router/questionRouter')
const transactionRouter = require('./Router/transactionRouter')
const notificationRouter = require('./Router/notificationRouter')
const ResourceRouter = require('./Router/OnlineResource')
const batchRouter = require('./Router/batchRouter')
const subscriptionRouter = require('./Router/subscriptionRouter')
const superadminRouter = require('./Router/superadminRouter')
const liveClassRouter=require('./Router/liveClassRouter');
const paymentRouter=require('./Router/paymentRouter')
const subscriptionConfigRouter=require('./Router/subscriptionconfigRouter')
const stripeRouter=require('./Router/stripeRouter')
const inviteRouter=require('./Router/inviteRouter')
const assignmentRouter=require('./Router/assignmentRouter')


const { checkLiveClassStatus } = require('./Controllers/liveClassController');
const { stripeSession } = require('./Controllers/stripeController');
const SubscribedUser = require('./Models/SubscribedUserModal');



//using libraries and middlewares



//implementation of socket io
// const server = http.createServer(app);
// const io = new Server(server, {
//     cors: {
//       origin: "http://localhost:3000", // Frontend URL
//       methods: ["GET", "POST","PUT"],
//       credentials:true
//     },
//   });

// app.set('io', io);

// io.on("connection", (socket) => {
//   console.log("Client connected:", socket.id);

//   socket.on("disconnect", () => {
//     console.log("Client disconnected:", socket.id);
//   });
// });




  let isClassLive = false;
  // Teacher starts the live class
  // app.post("/start-class", (req, res) => {
  //   isClassLive = true;
  //   io.emit("classStarted", { live: true }); // Notify students
  //   res.status(200).send({ message: "Class started!" });
  // });
  // // Teacher ends the live class
  // app.post("/end-class", (req, res) => {
  //   isClassLive = false;
  //   io.emit("classEnded", { live: false }); // Notify students
  //   res.status(200).send({ message: "Class ended!" });
  // });
  // // Check if the class is live
  // app.get("/is-class-live", (req, res) => {
  //   res.status(200).send({ live: isClassLive });
  // });








app.use(cors());

const Connection_String = process.env.db_Conn;
const port = process.env.port || 9000;

//Connecting to mongoose database
mongoose.connect(Connection_String).then(() => {
    console.log("Connected to database")
}).catch((err) => {
    console.log(err);
})


//Routers

app.use(userRouter);
app.use(studentRouter);
app.use('/event', calenderRouter);
app.use('/Quiz', questionRouter);
app.use('/Transaction', transactionRouter);
app.use('/Notification', notificationRouter);
app.use('/OnlineResource', ResourceRouter);
app.use('/batch',batchRouter);
app.use('/subscription',subscriptionRouter)
app.use('/superadmin',superadminRouter)
app.use('/subConfig',subscriptionConfigRouter)
app.use('/institute',instituteRouter)
app.use('/liveClass',liveClassRouter)
app.use('/payment',paymentRouter);
app.use('/stripe',stripeRouter);
app.use('/invite',inviteRouter);
app.use('/assignment',assignmentRouter);


// app.post('/webhook',bodyParser.raw({type:'application/json'}),stripeSession);






//Connecting to server
app.listen(port, () => {
    console.log(`server is running on ${port}`)
})