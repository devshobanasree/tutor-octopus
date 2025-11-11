const sendInAppNotification = require("../helpers/appnotification");
const NotificationService = require("../helpers/pushnotification");
const { Educator_info } = require("../Models/Educator_info");
const { Student } = require("../Models/Student");

exports.createAnnoucement=async (req, res) => {
    try {
        // Getting the data and validating it
        const data = {
            subject: req.body.subject,
            description: req.body.description,
            _id:req.user.instituteId?req.user.instituteId:req.user.userId,
            batch: req.body.batch
        };

        // Validating data
        for (const key in data) {
            if (!data[key]) {
                return res.status(400).json({
                    success: false,
                    message: `${key} is missing`
                });
            }
        }


        // Update the announcement in the database
        const updatedUser = await Educator_info.findOneAndUpdate({ _id: data._id },
            {
                $push: {
                    announcement: {
                        batch: data.batch,
                        subject: data.subject,
                        description: data.description
                    }
                },
            }
        );
       

        if (updatedUser?.nModified === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found or announcement not updated"
            });
        }
        // const updatedStudent = await Student.updateMany({batch:data.batch},
        //     {
        //         $push: {
        //             notification:data.subject+"       "+data.description
        //         },
        //     }
        // );
        //updatedStudent.save();
        const studentFreq=await Student.find({managedBy:data._id,batch:data.batch});
        const emails = studentFreq.map(student => student.email);
        const fcmToken = studentFreq.map(student => student.fcmToken);
        await sendInAppNotification(
            emails
            ,"Announcement",
            data.description,
            "Student")
        await NotificationService.sendNotification(fcmToken,"Announcement",data.description);
        return res.status(200).json({
            success: true,
            message: "Announcement updated successfully",
            // data: {
            //     subject:updatedUser.subject,
            //     description:updatedUser.description
            // } // This will contain the updated user object
        });
    } catch (error) {
        console.error("Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}


exports.readAnnoucement=async (req, res) => {
    try {
        const data = {
            _id: req.user.instituteId?req.user.instituteId:req.user.userId,
            role:req.query.role
        }
        console.log(data,".....................");
        if (!data._id) {
            return res.status(400).json({ message: "ID is required in the query parameters" });
        }
        if(data.role==='student'){
            const student = await Student.findOne({_id:req.query.id}); 
            const teacher = await Educator_info.findOne({_id:student.managedBy,batch:req.query.batch});
            let announcement  = teacher.announcement;
            announcement=announcement.filter((item)=>item.batch===req.query.batch)

            return  res.status(200).send({
                success: true,
                data: announcement
            });
        }
        else if(data.role==='teacher'){
            const teacher = await Educator_info.findOne({_id:data._id});
        if (!teacher) {
            return res.status(404).json({ message: "no data is found" });
        }
        const announcement  = teacher.announcement;

        return  res.status(200).send({
             success: true,
             data: announcement
         });

        }
        
     

       
    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}