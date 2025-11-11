const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const {Educator_info} = require('../Models/Educator_info.js');
const {Calender}=require('../Models/Calender.js');
const {Student} = require('../Models/Student.js');
 // Import your Educator_info model
const nodemailer = require('nodemailer');
const { confirmationMail } = require('./OTP.js');
const { emailVerification } = require('../helpers/email.js');

exports.addFaculty=async (req, res) => {

    //getting the data and validating it.
    try{
        let data = {
            firstName: req.body.data.firstName,
            lastName: req.body.data.lastName,
            email: req.body.data.email,
            passwordHash: bcrypt.hashSync(req.body.data.password, 10),
            password:req.body.data.password,
             businessName: req.body.data.businessName,
             businessType: req.body.data.businessType,
            batchDetails:req.body.data.batchDetails,
            availableModules:req.body.data.availableModule,
            subscriptionType:req.body.data.subscriptionType,
            // avatar:req.body.avatar,
            instituteId:req.body.data.instituteId,
            tutorType:"sub"
        }
        data.batch=data?.batchDetails.map(item => item.batchname);

      
        //looping over the data so as to validate it.
       // console.log(data.passwordHash);
        if(data.password.length<6 || data.password.length>10){
            return res.status(200).send({
                success: false,
                message: "Password length should be between 6 to 10",
            });
        }


        let user=await Educator_info.findOne({email:data.email});
        let instituteData=await Educator_info.findOne({_id:data?.instituteId});
        if(user){
            return res.status(200).send({
                message:"user already exist"
            })
        }
      
    
         user = new Educator_info(data)
       
        if(user){
            await confirmationMail(data.email);
    
        }
       
        user = await user.save();
        //send email to the user for mail verification
        const token = jwt.sign(
           { userId: user._id },
           process.env.JWT_SECRET || "secret",
           {
             expiresIn: "1h",
           }
         );
       
         // Create verification link
         const verificationLink = `${process.env.CLIENT_URL}/verifyEmail?token=${token}`;
         //console.log(verificationLink,".......................295")
       
         // Email content
         const emailContent = `
               <h2>Welcome to Tutor Octupus</h2>
               <p>Click the link below to verify your email:</p>
                <p>You are invited by ${instituteData.businessName} to join as sub tutor</p>
                <p>Your password is ${data?.password}</p>
               <a href="${verificationLink}">Verify Email</a>
           `;
       
         // Send verification email
         await emailVerification(data?.email, "Verify Your Email", emailContent,user?._id);
        
        return res.status(200).send({
            success: true,
            message: "User added successfully",
            data: {
                name: user.firstName,
                businessName: user.businessType
            }
        });

    }catch(err){
        return res.status(502).send({
            message:err.message
        })

    }
}



exports.editFaculty=async (req, res) => {
    console.log(req.body,"......................")

    //getting the data and validating it.
    try{
        let incoming_data = {
            id:req.body.data._id,
            firstName: req.body.data.firstName,
            lastName: req.body.data.lastName,
            email: req.body.data.email,
            //passwordHash: bcrypt.hashSync(req.body.data.password, 10),
            //password:req.body.data.password,
             businessName: req.body.data.businessName,
             businessType: req.body.data.businessType,
            batchDetails:req.body.data.batchDetails,
            //batch:req.body.data.batch,
            availableModules:req.body.data.availableModule,
            subscriptionType:req.body.data.subscriptionType,
            // avatar:req.body.avatar,
            instituteId:req.body.data.instituteId,
            //id:req.body.data.id
        }
        incoming_data.batch=incoming_data?.batchDetails.map(item => item.batchname);

        let  user =await Educator_info.findById(incoming_data.id);
        incoming_data.passwordHash=user?.passwordHash;




      
        //looping over the data so as to validate it.
       // console.log(data.passwordHash);
        // if(data.password.length<6 || data.password.length>10){
        //     return res.status(200).send({
        //         success: false,
        //         message: "Password length should be between 6 to 10",
        //     });
        // }


         user = await Educator_info.findByIdAndUpdate(
            incoming_data.id,
            incoming_data, // Update entire document
            { new: true} // Return updated document 
        );

        console.log(user,".....................124")
      
    
       
        // if(user){
        //     await confirmationMail(data.email);
        // }
       
        // user = await user.save();
        
        return res.status(200).send({
            success: true,
            message: "User updated successfully",
            // data: {
            //     name: user.firstName,
            //     businessName: user.businessType
            // }
        });

    }catch(err){
        return res.status(502).send({
            message:err.message
        })

    }
}



//create an api here to get all the faculty
exports.getFaculty=async(req,res)=>{
    try{
        const findTutor = await Educator_info.find(
            { instituteId: req.query.instituteId }
          ).select('-passwordHash');  // Exclude the field
          //console.log(findTutor[0]);
          
          return res.status(200).json(findTutor);
    }catch(err){
        console.log(err.message);
        return res.status(502).send({
            message:err.message
        })
        
    }
}


//create an api here to get all the faculty
exports.deleteFaculty=async(req,res)=>{
    try{
        console.log(req.body)
        const findTutor=await Educator_info.findByIdAndDelete(req.body.id);
        return res.status(200).json({message:"tutor deleted",success:true});
    }catch(err){
        console.log(err.message);
        return res.status(502).send({
            message:err.message
        })
        
    }
}



exports.getDashboardData = async (req, res) => {
    try {
      const { instituteId } = req.query;
  
      if (!instituteId) {
        return res.status(400).json({ message: "Institute ID is required" });
      }
  
      // Use Promise.all to run all database queries concurrently
      const [students, facultyMember, batches, events] = await Promise.all([
        Student.countDocuments({ managedBy: instituteId }), // Get count of students
        Educator_info.countDocuments({ instituteId }), // Get count of faculty members 
        
        Educator_info.findOne({ instituteId }),
        
        Calender.countDocuments({ managedBy: instituteId }) // Get count of events
      ]);

     // console.log("...........", )
  
      return res.status(200).json({
        totalStudents: students,
        totalBatches: batches?.batch?.length || 0 ,
        totalFaculty: facultyMember,
        totalEvents: events,
      });
  
    } catch (err) {
      console.error(err.message);
      return res.status(502).json({ message: err.message });
    }
  };