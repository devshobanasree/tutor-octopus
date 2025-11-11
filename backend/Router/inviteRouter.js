const express = require('express');
const { tokenMiddleware, checkLogin } = require('../Middlewares/token.middleware');
const { generateInviteLink, studentAddByInvitation } = require('../Controllers/StudentInvite');
const router = express.Router();




router.post('/create',
    tokenMiddleware(['Teacher','Institute']),
    //checkSubscription('documents'),
    checkLogin,
    generateInviteLink
   // checkTutorAccess("online resource"),
    );




router.post(
  "/add",
  //tokenMiddleware(["Teacher", "Institute"]),
 // checkSubscription("student"),
  //checkLogin,
  //checkTutorAccess("student"),
  studentAddByInvitation
);


module.exports=router


