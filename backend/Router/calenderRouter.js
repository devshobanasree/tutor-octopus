const express = require('express');
const router = express.Router();
const calenderController = require('../Controllers/calender');
const verifyToken = require('../Middlewares/verifyToken');
const { tokenMiddleware, checkLogin } = require('../Middlewares/token.middleware');
const checkSubscription = require('../Middlewares/checksubscription');
const checkTutorAccess = require('../Middlewares/subTutorRights');

router.get('/read',tokenMiddleware(['Teacher','Institute']),checkLogin,calenderController.read);
router.get('/read/:_id', tokenMiddleware(['Teacher','Institute']),checkLogin,calenderController.readOne);
router.post('/add', tokenMiddleware(['Teacher','Institute']),checkLogin,checkSubscription('calendar'),checkTutorAccess('calendar/event'),calenderController.add);
router.put('/update/:_id',tokenMiddleware(['Teacher','Institute']),checkLogin, calenderController.update);
router.delete('/delete/:_id',tokenMiddleware(['Teacher','Institute']),checkLogin, calenderController.delete);
router.get('/readById', tokenMiddleware(['Teacher','Institute','Student']),checkLogin,calenderController.readById);
router.put('/updateById',tokenMiddleware(['Teacher','Institute']),checkLogin, calenderController.updateById);

module.exports = router;