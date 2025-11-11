const express = require('express');
const { addFaculty, getFaculty, deleteFaculty, getDashboardData, editFaculty } = require('../Controllers/Institute');
const { checkLogin, tokenMiddleware } = require('../Middlewares/token.middleware');
const router = express.Router();
//const InstituteController = require('../Controllers/Institute');


router.post('/addFaculty',tokenMiddleware(['Institute']),checkLogin,addFaculty);
router.put('/editFaculty',tokenMiddleware(['Institute']),checkLogin,editFaculty);
router.get('/getFaculty',tokenMiddleware(['Institute']),checkLogin,getFaculty);
router.delete('/deleteFaculty',tokenMiddleware(['Institute']),checkLogin,deleteFaculty);
router.get('/getDashboardData',tokenMiddleware(['Institute']),checkLogin,getDashboardData);

module.exports = router;

