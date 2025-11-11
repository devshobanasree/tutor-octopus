const express = require('express');
const router = express.Router();
const Transaction=require('../Controllers/Transaction');
const { tokenMiddleware, checkLogin } = require('../Middlewares/token.middleware');
const checkTutorAccess = require('../Middlewares/subTutorRights');


router.post('/',tokenMiddleware(['Teacher','Institute']),checkLogin,checkTutorAccess("Expense & revenue"),Transaction.transactionAdd);
router.get('/',tokenMiddleware(['Teacher','Institute']),checkLogin,checkTutorAccess("Expense & revenue"),Transaction.transactionRead);

module.exports=router