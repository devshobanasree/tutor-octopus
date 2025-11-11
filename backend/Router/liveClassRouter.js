const express = require('express');
const { startLiveClass, checkLiveClassStatus } = require('../Controllers/liveClassController');
const { checkLogin, tokenMiddleware } = require('../Middlewares/token.middleware');
const router = express.Router();




router.post('/create',tokenMiddleware(['Teacher','Institute']),checkLogin,startLiveClass);
router.get('/get',tokenMiddleware(['Teacher','Institute','Student']),checkLogin,checkLiveClassStatus);


module.exports = router;