const express = require('express');
const verifyToken = require('../Middlewares/verifyToken');
const { CreatePayment } = require('../Controllers/paymentController');
const { tokenMiddleware, checkLogin } = require('../Middlewares/token.middleware');
const router = express.Router();

router.post('/create',tokenMiddleware(['Teacher','Institute']),checkLogin,CreatePayment);
  
module.exports = router;