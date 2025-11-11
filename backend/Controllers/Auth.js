// Import necessary modules
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const {Educator_info} = require('../Models/Educator_info.js');
const {Student} = require('../Models/Student.js');
 // Import your Educator_info model
const nodemailer = require('nodemailer');
const { confirmationMail } = require('./OTP.js');
const {emailVerification }= require('../helpers/email.js');
const { createToken, refToken } = require('../Middlewares/userToken.js');
const { Admin } = require('../Models/AdminModel.js');

// Define the controller function for the login route

const transporter = nodemailer.createTransport({
    service: 'Gmail',
    auth: {
        user: 'pankajsoni93444@gmail.com', // Your Gmail account
        pass: 'crqd ypbg ybyw vzfs' // Your Gmail password
    }
});

exports.loginController = async (req, res) => {
    //console.log("helo")
    try {
        // Find the user in the database by email
        if(!req.body.role){
            return res.status(404).send({
                success: false,
                message: 'Select a role first',
                navigate:'/Login_Role'
            });

        }
        const secret=process.env.secret
        if(req.body.role==="Teacher" )
            {
                const user = await Educator_info.findOne({
                    email: req.body.email,
                    businessType: { $in: ['PrivateTutor', 'institute-tutor'] }
                  });
                  

                if (!user) {
                    return res.status(404).send({
                        success: false,
                        message: 'Invalid email or password.....',
                        navigate:'/Login_Role'
                    });
                }
                if (user.isBlocked) {
                    return res.status(204).send({
                        success: false,
                        message: 'Your account is blocked',
                       // navigate:'/Home'
                    });
                }
                if(!user.isVerified){
                    return res.status(200).send({
                        message:"user is not verified",
                        success:false

                    })
                }
               
                //const secret = process.env.secret;
                const passwordMatch = bcrypt.compareSync(req.body.password, user.passwordHash);

                // If passwords do not match, return an error response
                if (!passwordMatch) {
                    return res.status(200).send({
                        success: false,
                        message: 'Invalid email or password'
                    });
                }
                const token = 
                createToken(
                    {   email:user.email,
                        userId:user._id,
                        role:'Teacher',
                        subscriptionType:user?.subscriptionType,
                        tutorType:user.tutorType,
                        instituteId:user.tutorType==='sub'&& user?.instituteId
                    })
                const refreshtoken = refToken(user);

                //update the fcmToken here.
                user.fcmToken=req.body.fcmToken;
                await user.save();
                return res.status(200).send({
                    success: true,
                    message: "Login successful",
                    data:{
                        user: user?.email,
                        token: token,
                        refToken:refreshtoken,
                        firstName: user?.firstName,
                        lastName: user?.lastName,
                        role: user?.businessType,
                        id: user?._id,
                        batch:user?.batch,
                        batchDetails:user?.batchDetails,
                        subscriptionType:user.subscriptionType,
                        availableModules:user?.availableModules
                    }
                });
        
            }
        else if(req.body.role==="Student"){
            const user = await Student.findOne({ email: req.body.email,mobileNumber:'+91'+req.body.password });
            if (! user) {
                return res.status(200).send({
                    success: false,
                    message: 'Invalid email or password'
                });
            }
            // const token = jwt.sign(
            //     {
            //         userId: student._id
            //     },
            //     secret,
            //     { expiresIn: '1h' }
            // );


            const token = createToken({email:user.email,userId:user._id,role:'Student'})
            const refreshtoken = refToken(user);
            user.fcmToken=user.fcmToken?user.fcmToken:req.body.fcmToken;
            await user.save();
            return res.status(200).send({
                success: true,
                message: "Login successful",
                data: {
                    user: user.email,
                    token: token,
                    refToken:refreshtoken,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    role: "Student",
                    userId: user._id,
                    batch:user.batch,
                    programme:user.lessonCategory,
                    navigate:'/Student/Home',
                    token:token,
                    notification:user.notification,
                    currentClass:user.currentClass
                }
            });
        }
        else if(req.body.role==="Institute")
            {
                //console.log("check-133")
                const user = await Educator_info.findOne({email: req.body.email,businessType:'Institute'});
               // console.log(user);
                if (!user) {
                    return res.status(200).send({
                        success: false,
                        message: 'Invalid email or password...',
                        navigate:'/Home'
                    });
                }
                if (user.isBlocked) {
                    return res.status(200).send({
                        success: false,
                        message: 'Your account is blocked',
                       // navigate:'/Home'
                    });
                }
                if(!user.isVerified){
                    return res.status(200).send({
                        message:"user is not verified",
                        success:false
                    })
                }
               
                const secret = process.env.secret;
                const passwordMatch = bcrypt.compareSync(req.body.password, user.passwordHash);

                // If passwords do not match, return an error response
                if (!passwordMatch) {
                    return res.status(200).send({
                        success: false,
                        message: 'Invalid email or password'
                    });
                }

                const subTutorList=await Educator_info.find({instituteId:user._id,
                    businessType:"institute-tutor"});
                    console.log(subTutorList,".......",user._id)
                const token =  createToken(
                    {   email:user.email,
                        userId:user._id,
                        role:'Institute',
                        subscriptionType:user?.subscriptionType,
                        tutorType:user.tutorType,
                        instituteId:user.tutorType==='sub'&& user?.instituteId,
                        

                    })
               
                const refreshtoken = refToken(user);
                user.fcmToken=req.body.fcmToken;
                console.log('.............203')
                await user.save();
                console.log('.............205')
                console.log(user,"....................204");
                return res.status(200).send({
                    success: true,
                    message: "Login successful",
                    data:{
                        user: user.email,
                        token: token,
                        refToken:refreshtoken,
                        firstName: user.firstName,
                        lastName: user.lastName,
                        role: user.businessType,
                        id: user._id,
                        batch:user.batch,
                        batchDetails:user.batchDetails,
                        subscriptionType:user.subscriptionType,
                        subTutorList:subTutorList
                    }
                });
        
            }
            else if(req.body.role==="superAdmin")
                {
                    const admin = await Admin.findOne({ email: req.body.email});
                   // console.log(user);
                    if (!admin) {
                        return res.status(200).send({
                            success: false,
                            message: 'Invalid email or password',
                            // navigate:'/Home'
                        });
                    }
                   
                    const passwordMatch = bcrypt.compareSync(req.body.password, admin.password);
    
                    // If passwords do not match, return an error response
                    if (!passwordMatch) {
                        return res.status(200).send({
                            success: false,
                            message: 'Invalid email or password'
                        });
                    }
                    const token = createToken({email:admin.email,userId:admin._id,role:'superAdmin'})
                    const refreshtoken = refToken(admin);
                    return res.status(200).send({
                        success: true,
                        message: "Login successful",
                        data:{
                            user: admin.email,
                            id:admin.id,
                            token: token,
                            refToken:refreshtoken,
                            firstName: admin.firstName,
                            lastName: admin.lastName,
                        }
                    });
            
                }
        
       
        // else {
        //         return res.status(404).send({
        //             message:`this role does not exist.choose either - ${['Teacher,Student,Institute']}`
        //         })
        //     }
      
    } catch (error) {
        // If an error occurs during the process, return a server error response
        console.error("Error during login:", error);
        res.status(500).send({
            success: false,
            message: "An error occurred during login"
        });
    }
};

exports.signupController = async (req, res) => {
  //getting the data and validating it.
  let data = {
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    email: req.body.email,
    passwordHash: bcrypt.hashSync(req.body.password, 10),
    password: req.body.password,
    businessName: req.body.businessName,
    businessType: req.body.businessType,
    tutorType:"head"
  };
  //looping over the data so as to validate it.
  //
  /// console.log(data.passwordHash);
  if (data.password.length < 6 || data.password.length > 10) {
    return res.status(200).send({
      success: false,
      message: "Password length should be between 6 to 10",
    });
  }
  for (const [key, value] of Object.entries(data)) {
    console.log(key);
    if (value.length === 0) {
      return res.status(505).send({
        success: false,
        message: key + "  is missing",
      });
    }

    var emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (key === "email" && !emailRegex.test(data.email)) {
      return res.send({
        success: false,
        message: key + "  is not valid",
      });
    }
    if (key === "email") {
      let query = await Educator_info.findOne({ email: data.email });
      console.log(query,"..............238")
      if (query!=null && query?.isVerified===true) {
        return res.send({
          success: false,
          message: key + "Already exist",
        });
      } else if( query!=null && query?.isVerified===false) {
        const token = jwt.sign(
            { userId: query._id },
            process.env.JWT_SECRET || "secret",
            {
              expiresIn: "1h",
            }
          );
        
          // Create verification link
          const verificationLink = `${process.env.CLIENT_URL}/verifyEmail?token=${token}`;
          console.log(verificationLink,".......................255")
        
          // Email content
          const emailContent = `
                <h2>Welcome to Tutor Octupus</h2>
                <p>Click the link below to verify your email:</p>
                <a href="${verificationLink}">Verify Email</a>
            `;
        
          // Send verification email
          await emailVerification(data?.email, "Verify Your Email", emailContent);
       
        
        return res.status(200).send({
          message: "kindly verify your mail",
          success:true
        });
      }
    }

    //if more data_validation is needed . we can add here
  }
  //console.log(data);

  let user = new Educator_info(data);
  // if(user){
  //     await confirmationMail(data.email);

  // }
  user = await user.save();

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
        <a href="${verificationLink}">Verify Email</a>
    `;

  // Send verification email
  await emailVerification(data?.email, "Verify Your Email", emailContent,user?._id);

   if (!user)
      return res.status(400).send('the user cannot be created!')

  return res.status(200).send({
    success: true,
    message:
      "User added successfully. A verification link is sent to your mail. please verify your mail",
    data: {
      name: user.firstName,
      businessName: user.businessType,
    },
  });
};


exports.verifyMail=async (req, res) => {
    const { token } = req.query;

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET||'secret');
        await Educator_info.findByIdAndUpdate(decoded.userId, { isVerified: true });
        res.status(200).send({message:"Email Verified Successfully!",success:true});
    } catch (error) {
        res.status(400).send("Invalid or Expired Token");
    }
};







exports.passwordChange= async (req, res) => {
    try {
        const { userId, password } = req.body;

        // Check if userId and password are provided
        // if (!userId || !password) {
        //     return res.status(400).json({ success: false, message: 'User ID and password are required' });
        // }

        // Hash the new password
        const hashedPassword =  bcrypt.hashSync(password, 10)

        // Update the password in the database
        const updatedUserByMail = await Educator_info.findOneAndUpdate(
            { email: userId }, // Query: Find user with the specified email
            { $set: { passwordHash: hashedPassword } }, // Update: Set the password field to the hashedPassword value
            { new: true } // Options: Return the updated document
        );


        const updatedUserById = await Educator_info.findOneAndUpdate(
            { _id: userId }, // Query: Find user with the specified email
            { $set: { passwordHash: hashedPassword } }, // Update: Set the password field to the hashedPassword value
            { new: true } // Options: Return the updated document
        );


        console.log(updatedUserById)
        


        if (!updatedUserByMail && !updatedUserById) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        res.status(200).json({ success: true, message: 'Password updated successfully',data:updatedUserById?updatedUserById:updatedUserByMail });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
}
