const { Educator_info } = require('../Models/Educator_info');
const express = require('express');
const router = express.Router();
const batch = require('../Controllers/Batch');
const { tokenMiddleware, checkLogin } = require('../Middlewares/token.middleware');


router.post('/add',tokenMiddleware(['Teacher','Institute']),checkLogin,batch.CreateBatch);

module.exports=router