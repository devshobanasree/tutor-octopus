const express = require('express');
const router = express.Router();

const ResourceController=require('../Controllers/OnlineResource');
const { tokenMiddleware, checkLogin } = require('../Middlewares/token.middleware');
const checkSubscription = require('../Middlewares/checksubscription');
const checkTutorAccess = require('../Middlewares/subTutorRights');

router.post('/create',tokenMiddleware(['Teacher','Institute']),checkSubscription('documents'),checkLogin,checkTutorAccess("online resource"),ResourceController.CreateResource);
router.get('/read',tokenMiddleware(['Teacher','Institute','Student']),checkLogin,ResourceController.ReadResource);
router.delete('/delete',tokenMiddleware(['Teacher','Institute']),checkLogin,checkTutorAccess("online resource"),ResourceController.DeleteResource);


module.exports=router;