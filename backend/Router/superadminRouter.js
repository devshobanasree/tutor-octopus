const express = require('express');
const { HomePageRead, Timeadd, Student, Tutor, blockTutor, deleteTutor, createAdmin, instituteTutor, upcomingEvents } = require('../Controllers/SuperAdmin');
const { updateSubscription } = require('../Controllers/Subscription');
const { tokenMiddleware, checkLogin } = require('../Middlewares/token.middleware');
const router = express.Router();


router.post('/',createAdmin);
router.get('/homePage',tokenMiddleware(['superAdmin']),checkLogin, HomePageRead);
router.get('/student', tokenMiddleware(['superAdmin']),checkLogin,Student);
router.get('/tutor', tokenMiddleware(['superAdmin']),checkLogin,Tutor);
router.get('/instituteList', tokenMiddleware(['superAdmin']),checkLogin,instituteTutor);
router.get('/upcomingEventList', tokenMiddleware(['superAdmin']),checkLogin,upcomingEvents);
router.patch('/block', tokenMiddleware(['superAdmin']),checkLogin,blockTutor);
router.post('/delete',tokenMiddleware(['superAdmin']),checkLogin, deleteTutor);
// router.patch('/d', updateSubscription);
// router.put('/time', Timeadd);
// router.patch('/update',updateSubscription);
module.exports = router;