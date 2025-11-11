// Import necessary modules
const express = require('express');
const router = express.Router();
// const Quiz = require('../Models/Question');
const AssigmentController=require('../Controllers/assigmentController');
const { tokenMiddleware, checkLogin } = require('../Middlewares/token.middleware');
const checkSubscription = require('../Middlewares/checksubscription');
const checkTutorAccess = require('../Middlewares/subTutorRights');
// Route to create a new quiz with questions
router.post('/create',
    tokenMiddleware(['Teacher','Institute']),
    checkSubscription('assignment'),
    checkLogin,
    checkTutorAccess("assignment"),
    AssigmentController.assignmentAdd
);
 router.get(
    '/read',tokenMiddleware(['Teacher','Institute','Student']),
    checkLogin,
    AssigmentController.getAllAssigment
);
// router.post('/addQuestion',tokenMiddleware(['Teacher','Institute']),checkLogin,checkTutorAccess("quiz"),QuizController.addQuestions);
// router.patch('/updateQuestion',tokenMiddleware(['Teacher','Institute']),checkLogin,checkTutorAccess("quiz"),QuizController.updateQuestions);
// router.post('/deleteQuiz',tokenMiddleware(['Teacher','Institute']),checkTutorAccess("quiz"),checkLogin,QuizController.deleteQuiz);
 router.post('/submitAssignment',
    tokenMiddleware(['Student']),
    checkLogin,
    AssigmentController.submitAssignment);

    router.get('/resultAssignment',
        tokenMiddleware(['Teacher','Institute']),
        checkLogin,
        AssigmentController.readSubmission);
// router.get('/recordQuiz',tokenMiddleware(['Teacher','Institute']),checkLogin,QuizController.getQuizRecord);
// router.post('/reallowQuiz',tokenMiddleware(['Teacher','Institute']),checkLogin,QuizController.removesubmitQuiz);
//reallowQuiz


// Export the router
module.exports = router;