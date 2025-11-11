const express = require("express");
const router = express.Router();
const subscriptionController = require("../Controllers/SubscriptionConfig");
const { tokenMiddleware, checkLogin } = require("../Middlewares/token.middleware");

// POST: Create a subscription
router.post("/",tokenMiddleware(['superAdmin']),checkLogin, subscriptionController.createSubscription);
router.post("/stripe",tokenMiddleware(['superAdmin']),checkLogin, subscriptionController.CreateProduct);
router.put("/stripe",tokenMiddleware(['superAdmin']),checkLogin, subscriptionController.UpdateProduct);
router.get("/stripe",tokenMiddleware(['superAdmin','Institute','Teacher']),checkLogin, subscriptionController.GetAllProducts);
router.delete("/stripe",tokenMiddleware(['superAdmin']),checkLogin, subscriptionController.DeleteProduct);

// GET: Fetch all subscriptions
router.get("/", tokenMiddleware(['superAdmin','Institute','Teacher']),checkLogin,subscriptionController.getAllSubscriptions);

// PUT: Update a subscription by type
router.put("/:type", tokenMiddleware(['superAdmin']),checkLogin,subscriptionController.updateSubscription);

module.exports = router;
