const express = require('express');
const router = express.Router();
const NotificationController=require('../Controllers/Notification');
const { tokenMiddleware, checkLogin } = require('../Middlewares/token.middleware');
const { saveFCMToken } = require('../helpers/pushnotification');


router.get('/',tokenMiddleware(['Teacher','Institute','Student']),checkLogin,NotificationController.getNotification);
router.get('/read',tokenMiddleware(['Teacher','Institute','Student']),checkLogin,NotificationController.getNotificationAlert);
router.put('/read',tokenMiddleware(['Teacher','Institute','Student']),checkLogin,NotificationController.markNotificationsAsRead);
//router.post('/token',saveFCMToken);




module.exports=router
