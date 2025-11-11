const express = require('express');
const { readSubcription, updateSubscription } = require('../Controllers/Subscription');
const { tokenMiddleware, checkLogin } = require('../Middlewares/token.middleware');
const router = express.Router();


router.get('/read',tokenMiddleware(['Teacher','Institute']),checkLogin, readSubcription);
router.patch('/update',tokenMiddleware(['superAdmin']),checkLogin,updateSubscription);
module.exports = router;