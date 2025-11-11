const {Student}=require('../Models/Student');
const {Calender}=require('../Models/Calender');
const {Admin}=require('../Models/AdminModel');
const {Educator_info}=require('../Models/Educator_info');
const {OnlineResource}=require('../Models/OnlineResource');



// exports.transactionAdd=async(req,res)=>{
//     try{
//        const transaction=new Transaction(req.body);
//        await transaction.save();
       
//        return res.status(200).json({
//         success:true,
//         data:transaction,
//         message:"saved transaction successfully"
//        })
//     }catch(err){
//         res.status(210).json({
//             error:err.message,
//             success:false,
//             message:"Internal server error"
//         })
//     }
// };




//api for reading data required in home page of super-admin

const bcrypt = require('bcrypt');
const { emailNotification } = require('../helpers/email');
const sendWhatsAppNotification = require('../helpers/whatsapp');
exports.createAdmin = async (req, res) => {
  try {
    // Destructure email and password from the request body
    const { email, password } = req.body;

    // Check if email and password are provided
    if (!email || !password) {
      return res.status(400).send({
        message: 'Email and password are required',
        success: false,
      });
    }

    // Check if an admin with the same email already exists
    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      return res.status(400).send({
        message: 'Admin with this email already exists',
        success: false,
      });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create a new admin
    const admin = new Admin({
      email,
      password: hashedPassword,
    });

    // Save the admin to the database
    await admin.save();

    // Send a success response
    return res.status(201).send({
      message: 'Admin created successfully',
      success: true,
      data: {
        id: admin._id,
        email: admin.email,
      },
    });
  } catch (err) {
    // Handle errors and send a 500 Internal Server Error response
    return res.status(500).send({
      message: err.message,
      success: false,
    });
  }
};





exports.HomePageRead = async (req, res) => {
    try {
      // Parallelize queries with Promise.all for efficiency
      const currentYear = req?.query?.year
      console.log

      // Aggregation to count tutors created per month
      const monthlyTutorCount = await Educator_info.aggregate([
        {
          $match: {
            createdAt: {
              $gte: new Date(currentYear, 0, 1), // From Jan 1st of current year
              $lt: new Date(currentYear + 1, 0, 1) // Till Dec 31st of current year
            }
          }
        },
        {
          // Project to extract the year and month from createdAt
          $project: {
            month: { $month: "$createdAt" },
            year: { $year: "$createdAt" }
          }
        },
        {
          // Group by the extracted year and month
          $group: {
            _id: { month: "$month", year: "$year" },
            tutorCount: { $sum: 1 }
          }
        },
        {
          // Sort the results by month
          $sort: { "_id.month": 1 }
        }
      ]);
      const [
        tutorCount,
        instituteCount,
        goldCount,
        silverCount,
        platinumCount,
        freeCount,
        studentCount,
        eventCount,
        filesCount
      ] = await Promise.all([
        Educator_info.countDocuments({ businessType: "PrivateTutor",isVerified:true }),
        Educator_info.countDocuments({ businessType: "Institute",isVerified:true }),
        Educator_info.countDocuments({ subscriptionType: 'Gold' ,isVerified:true}),
        Educator_info.countDocuments({ subscriptionType: 'Silver',isVerified:true }),
        Educator_info.countDocuments({ subscriptionType: 'Platinum' ,isVerified:true}),
        Educator_info.countDocuments({ subscriptionType: 'Free',isVerified:true }),
        Student.countDocuments(),
        Calender.countDocuments(),
        OnlineResource.countDocuments()
      ]);
  
      return res.status(200).send({
        success: true,
        data: {
          tutorCount,
          goldCount,
          silverCount,
          platinumCount,
          freeCount,
          eventCount,
          filesCount,
          studentCount,
          instituteCount,
          monthlyTutorCount
        }
      });
  
    } catch (err) {
      return res.status(500).json({
        error: err.message,
        success: false,
        message: "Internal server error"
      });
    }
  };


exports.Student = async (req, res) => {
    try {
        const limit =  10; //limit of the content at a time
        const offset = req.query.offset //page number

        const students = await Student.find()
      .sort({ createdDate: 1 }) // Sort by createdDate in ascending order
      .skip((offset - 1) * limit) // Skip the records based on the current page
      .limit(limit); // Limit the number of records to `limit`


      const totalCount = await Student.countDocuments();
      
        
        return res.status(200).send({
            data:students,
            success:true,
            totalPages: Math.ceil(totalCount / limit),
        })
    
    } catch (err) {
      return res.status(500).json({
        error: err.message,
        success: false,
        message: "Internal server error"
      });
    }
  };

exports.Tutor = async (req, res) => {
    try {
        const limit =  10; //limit of the content at a time
        const offset = req.query.offset //page number
        const search=req.query.search;
        const tutorType=req.query.tutorType;

        const tutors = await Educator_info.find({
          $or: [
            { firstName: { $regex: search, $options: "i" } },
            { lastName: { $regex: search, $options: "i" } },
            { email: { $regex: search, $options: "i" } },
          ],
          isVerified:true,
          businessType:tutorType
        })
      .sort({ createdAt: 1 }) // Sort by createdDate in ascending order
      .skip((offset - 1) * limit) // Skip the records based on the current page
      .limit(limit); // Limit the number of records to `limit`


      const totalCount = await Educator_info.countDocuments();
      
        
        return res.status(200).send({
            data:tutors,
            success:true,
            totalPages: Math.ceil(totalCount/limit),
        })
    
    } catch (err) {
      return res.status(500).json({
        error: err.message,
        success: false,
        message: "Internal server error"
      });
    }
  };


exports.instituteTutor = async (req, res) => {
    try {
        const limit =  10; //limit of the content at a time
        const offset = req.query.offset //page number
        const search=req.query.search;
        const managedBy=req.query.managedBy;

        const tutors = await Educator_info.find({
          $or: [
            { firstName: { $regex: search, $options: "i" } },
            { lastName: { $regex: search, $options: "i" } },
            { email: { $regex: search, $options: "i" } },
          ],
          isVerified:true,
          instituteId:managedBy
        })
      .sort({ createdAt: 1 }) // Sort by createdDate in ascending order
      .skip((offset - 1) * limit) // Skip the records based on the current page
      .limit(limit); // Limit the number of records to `limit`


      const totalCount = await Educator_info.countDocuments();
      
        
        return res.status(200).send({
            data:tutors,
            success:true,
            totalPages: Math.ceil(totalCount/limit),
        })
    
    } catch (err) {
      return res.status(500).json({
        error: err.message,
        success: false,
        message: "Internal server error"
      });
    }
  };


exports.upcomingEvents = async (req, res) => {
    try {
        const limit =  10; //limit of the content at a time
        const offset = req.query.offset //page number
        const search=req.query.search;
        const managedBy=req.query.managedBy;

        const events = await Calender.find({
          status:'upcoming',  
        })
      .sort({ createdAt: 1 }) // Sort by createdDate in ascending order
      .skip((offset - 1) * limit) // Skip the records based on the current page
      .limit(limit).populate('managedBy'); // Limit the number of records to `limit`


      //const totalCount = await Educator_info.countDocuments();
      
        
        return res.status(200).send({
            data:events,
            success:true,
           // totalPages: Math.ceil(totalCount/limit),
        })
    
    } catch (err) {
      return res.status(500).json({
        error: err.message,
        success: false,
        message: "Internal server error"
      });
    }
  };


exports.blockTutor = async (req, res) => {
    try {
        const id=req.body.id
        const tutor = await Educator_info.updateOne(
          { _id: id }, // Filter condition
          [
              {
                  $set: {
                      isBlocked: { $not: ["$isBlocked"] }, // Toggle the value
                  },
              },
          ]
      );
          if (!tutor) {
            return res.status(404).send({
              message:"tutor not found",
              success:false,
          })
          } 

          //emailNotification()
          //sendWhatsAppNotification()
        return res.status(200).send({
            data:tutor,
            success:true,
        })
    
    } catch (err) {
      return res.status(500).json({
        error: err.message,
        success: false,
        message: "Internal server error"
      });
    }
  };


exports.deleteTutor = async (req, res) => {
    try {
        console.log(req.body,"........261")
        const id=req.body.id
        const tutor = await Educator_info.findByIdAndDelete(
            id,
            // { $set: { isBlocked: true } },
            // { new: true } // Return the updated document
          );

          if(!tutor){
            return res.status(404).send({
              message:"tutor not found"
            })
          }
        
        return res.status(200).send({
            message:"tutor deleted successfully",
            success:true,
        })
    
    } catch (err) {
      return res.status(500).json({
        error: err.message,
        success: false,
        message: "Internal server error"
      });
    }
  };


//  exports.Timeadd=async function backfillCreatedAt(req,res) {
//     try {
//       // Find all documents that do not have the createdAt field
//       const educators = await Educator_info.find({ createdAt: { $exists: false },email:'pankajsoni93444@gmail.com' });
  
//       // Loop through each document and backfill the createdAt field
//       for (let educator of educators) {
//         // Extract the timestamp from the _id
//         const objectIdTimestamp = educator._id.getTimestamp();
//         //console.log(objectIdTimestamp,".......objectIdTimestamp",)
  
//         // Update the document with the extracted timestamp
//        let data= await Educator_info.updateOne(
//           { _id: educator._id },
//           { $set: { createdAt: objectIdTimestamp},
//          }
//         );

//         return res.send({
//             success:true,
//             data:data
//         })
//       }
  
//       console.log("Backfill complete");
//     } catch (err) {
//       console.error("Error during backfill:", err);
//     }
//   }
  

  


//student record who gave the fees






