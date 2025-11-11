const { Student } = require('../Models/Student');
const express = require('express');
const router = express.Router();
const verifyToken=require('../Middlewares/verifyToken');
const { studentAdd, studentDelete, studentEdit, studentRead, studentOneRead } = require('../Controllers/Student');
const { studentReadBatch, studentWithoutBatch, studentWithoutBatchAdd } = require('../Controllers/Batch');
const { studentAttendanceRead, studentAttendanceEdit, readAttendanceRecordButton, readAttendanceRecordAll } = require('../Controllers/Attendance');
const { tokenMiddleware, checkLogin } = require('../Middlewares/token.middleware');
const checkSubscription = require('../Middlewares/checksubscription');
const checkTutorAccess = require('../Middlewares/subTutorRights');







router.post(
    '/student/add',
    tokenMiddleware(['Teacher','Institute']),
    checkSubscription('student'),
    checkLogin,
    checkTutorAccess('student'),
    studentAdd)




    router.post(
        '/student/invite',
        tokenMiddleware(['Teacher','Institute']),
        checkSubscription('student'),
        checkLogin,
        checkTutorAccess('student'),
        studentAdd)

router.post('/student/delete',tokenMiddleware(['Teacher','Institute']),checkLogin,studentDelete);

router.put('/student/edit',tokenMiddleware(['Teacher','Institute']), studentEdit);


//Number of Students under that teacher ......GET API
router.get('/student/read', tokenMiddleware(['Teacher','Institute']),studentRead);


//Number of Students under that teacher in a batch ......GET API
router.get('/student/read/batch',tokenMiddleware(['Teacher','Institute']), studentReadBatch);

router.get('/student/read/batch/date',tokenMiddleware(['Teacher','Institute']),studentReadBatch );

//update the student attendence

router.put('/student/Attendenceupdate', tokenMiddleware(['Teacher','Institute']),checkTutorAccess('attendance'),studentAttendanceEdit);
router.get('/student/read/AttendenceRecord',tokenMiddleware(['Teacher','Institute','Student']),studentAttendanceRead);
router.get('/student/read/AttendenceRecord/AllStudent',tokenMiddleware(['Teacher','Institute']),checkTutorAccess('attendance'),readAttendanceRecordAll );
router.get('/student/read/AttendenceRecord/AllStudent/RecordButton', tokenMiddleware(['Teacher','Institute']),checkTutorAccess('attendance'),readAttendanceRecordButton);
router.get('/student/read/WithoutBatch',tokenMiddleware(['Teacher','Institute']),studentWithoutBatch);
router.patch('/student/add/WithoutBatch',tokenMiddleware(['Teacher','Institute']),studentWithoutBatchAdd);
router.get('/student/read/Batch',tokenMiddleware(['Teacher','Institute']),studentReadBatch);
router.get('/student/read/id',tokenMiddleware(['Teacher','Institute','Student']),studentOneRead);






// router.get('/student/read/AttendenceRecord/All', async (req, res) => {
//     try {
//          const data = {
//             batch:req.query.batch,
//             date:req.query.date
//             // batch:req.query.batch,
//             // teacher_id:req.query.teacher_id
//          }; // Get the id from request parameters
//          const student = await Student.find({batch:data.batch});
//         //  managedBy:data.teacher_id,batch:data.batch,
//          //console.log(student)
//         if (!student) {
//             return res.status(404).send({ success:false,message: "Student not found" });
//         }
//         //get the Attendence-data from the list 

//         for(let i=0;i<student.length;i++)
//         {
//             let reqdata={
//                 date:[],
//                 status:[],
//                 trueCount:0,
//                 falseCount:0
//                }


//                for(let i=0;i<student.attendenceStatus.length;i++){
//                 if(student.attendenceStatus.includes({date:data.date,status:true}))
//                }
//                //let trueCount=0,falseCount=0;
//             //    for (const value of reqdata.status) {
//             //     if (value === true) {
//             //         reqdata.trueCount=reqdata.trueCount+1;
//             //     } else {
//             //         reqdata.falseCount=reqdata.falseCount+1;
//             //     }
//             // }
            
//         }
       
//        for(let i=0;i<student.attendenceStatus.length;i++){
//         reqdata.date.push(student.attendenceStatus[i].date);
//         reqdata.status.push(student.attendenceStatus[i].status);
//        }
//        //let trueCount=0,falseCount=0;
//        for (const value of reqdata.status) {
//         if (value === true) {
//             reqdata.trueCount=reqdata.trueCount+1;
//         } else {
//             reqdata.falseCount=reqdata.falseCount+1;
//         }
//     }



//         // studentData.sort((a, b) => {
//         //     return a.firstName.localeCompare(b.firstName);
//         // });
//         res.send({
//             success:true,
//             data:reqdata,
//             // present:trueCount,
//             // absent:falseCount
//         });
//     } catch (error) {
//         console.error("Error:", error);
//         res.status(500).json({ message: "Internal server error" });
//     }
// });




//Edit Student 






module.exports=router;