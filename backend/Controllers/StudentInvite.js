// const { Student } = require("../Models/Student");
// const express = require('express');
// const router = express.Router();

const { tokenMiddleware } = require('../Middlewares/token.middleware');
const { createToken, verifyToken } = require('../Middlewares/userToken');
const { Student } = require('../Models/Student');

// // Endpoint to generate invite link
// router.post('/generate');

// module.exports = router;



// inviteController.js
require('dotenv').config();

exports.generateInviteLink = (req, res) => {
    const {userId,email}=req.user;
  //const {inviteSecret  = ;

  const {batch}=req.body;

  if (!userId) {
    return res.status(400).json({ error: 'Teacher ID and Invite Secret are required' });
  }

  try {
    // Call your inbuilt token generation function here
    // Assuming it returns a token when all parameters are passed
    const token = createToken({
      email,
      userId,
      role: "Student",
    });

    console.log(token,"......33----token")

    const inviteLink = `${process.env.CLIENT_URL}/addstudent/${batch}/${token}`;
    res.status(200).json({ inviteLink });
  } catch (error) {
    res.status(500).json({ error: 'Error generating invite link', details: error.message });
  }
};



exports.studentAddByInvitation=async (req ,res) => {
    // const user = await Educator_info.findOne({ email: req.body.email })

    try{
        let data={
            firstName:req.body.firstName,
            lastName:req.body.lastName,
            email:req.body.email,
            emailReminder:req.body.emailReminder,
            smsReminder:req.body.smsReminder,
            mobileNumber:req.body.mobileNumber,
            smsCapable:req.body.smsCapable,
            batch:req.body.batch,
            studentStatus:req.body.studentStatus,
            firstNameParent:req.body.firstNameParent,
            lastNameParent:req.body.lastNameParent,
            emailParent:req.body.emailParent,
            mobileNumberParent:req.body.mobileNumberParent,
            smsCapableParent:req.body.smsCapableParent,
            lessonCategory:req.body.lessonCategory,
            lessonLength:req.body.lessonLength,
            billing:req.body.billing,
            price:req.body. price,
            notes:req.body.notes,
            //this is conditional basis thing . if sub-tutor ,then get data by instituteId
            token:req?.body?.token
           
        }
        console.log(data);
        // for (const [key, value] of Object.entries(data)) {
        //    // console.log(key);
        //    const array=['notes','lessonCategory','lessonLength','smsCapableParent','smsCapable']

        //    if(!array.includes(key)){
        //     if (value.length === 0) {
        //         return res.status(200).send({
        //             success: false,
        //             message: key + "  is missing"
        //         })
        //     }

        //    }
           
           
    
        //     var emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        //     if (key === "email" && !emailRegex.test(data.email)) {
        //         return res.status(200).send({
        //             success: false,
        //             message: key + "  is not valid"
        //         })
        //     }
        //     if (key === "email") {
        //         let query = await Student.findOne({ email: data.email,managedBy:data.managedBy });
        //         if (query) {
        //             return res.send({
        //                 success: false,
        //                 message: key + " Already exist"
        //             })
    
        //         }
    
        //     }
           

    
        //     //if more data_validation is needed . we can add here
        // }
        console.log('115----------------------------')
        const decodedData = verifyToken(data?.token); // Replace with your token verification logic
        if (!decodedData) {
          return res.status(400).json({ success: false, message: "Invalid token" });
        }
        console.log('119----------------------------')
        //add more data validation as per required
        //put a condition that if the batch limit is exceeded , no more student can be added to that batch





        const batchFreq=await Student.find({managedBy:req?.user?.userId, batch:data?.batch});
        if(batchFreq?.length>20){
            return res.status(404).send({
                message:"batch limit is 20. cannot add more than 20 people.Kindly confirm with your tutor."
            })
        }
    
        let student = new Student(data);
        student.notification.push(`you have been added to batch ${data.batch}`);
        console.log('137----------------------------')

        //HERE , I WANT THE NOTIFICATION TO CHECK BILLING-TYPE 'data.billing' and update 
        //notification
        await student.save();


        const joinDate = new Date();
        let dueDate;

        if (data.billing.toLowerCase() === 'weekly') {
            dueDate = new Date(joinDate);
            dueDate.setDate(joinDate.getDate() + 5);
        } else if (data.billing.toLowerCase() === 'monthly') {
            dueDate = new Date(joinDate);
            dueDate.setDate(joinDate.getDate() + 30);
        } else if (data.billing.toLowerCase() === 'yearly') {
            dueDate = new Date(joinDate);
            dueDate.setDate(joinDate.getDate() + 364);
        } 
        else if (data.billing.toLowerCase() === 'daily') {
            dueDate = new Date(joinDate);
            dueDate.setDate(joinDate.getDate() + 364);
        } 
        else if (data.billing.toLowerCase() === 'hourly') {
            dueDate = new Date(joinDate);
            dueDate.setTime(joinDate.getTime() + 1 * 60 * 60 * 1000);
        } 
        else if (data.billing.toLowerCase() === 'in advance') {
            const message = `You need to pay the fees by ${joinDate.toDateString()} (${data.billing.toLowerCase()} billing).`;
            student.notification.push(message);
            await student.save();
        }                                 
        else {
            // return res.status(400).send({
            //     success: false,
            //     message: 'Invalid billing type. Use "weekly" or "monthly".'
            // });
            data.billing='monthly';
        }
        //     if(data.billing.toLowerCase()!='in advance'){
                
        // const scheduleTime = `${dueDate.getSeconds()} ${dueDate.getMinutes()} ${dueDate.getHours()} ${dueDate.getDate()} ${dueDate.getMonth() + 1} *`;

        // cron.schedule(scheduleTime, async () => {
        //     const message = `You need to pay the fees by ${dueDate.toDateString()} (${data.billing.toLowerCase()} billing).`;
        //     student.notification.push(message);
        //     await student.save();
        //     console.log(`Notification updated for student ${student.firstName} ${student.lastName}: ${message}`);
        // });
        //     }

        
    
        return res.status(200).send({
            success:true,
            message:"Added student successfully",
            data:{
                name:data.firstName+" "+data.lastName
            }
        });

    }catch(err){
        res.status(500).send({
            success: false,
            message: "Error occurred while adding student",
            error: err.message
        });
    }
   

}





