const { Student } = require("../Models/Student");
const cron = require('node-cron');



exports.studentAdd=async (req ,res) => {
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
            managedBy:req.user.instituteId?req.user.instituteId:req.user.userId,
            
           
        }
        //console.log(data);
        for (const [key, value] of Object.entries(data)) {
           // console.log(key);


           const array=['notes','batch','lessonCategory','lessonLength','smsCapableParent','smsCapable']

           if(!array.includes(key)){
            if (value.length === 0) {
                return res.status(200).send({
                    success: false,
                    message: key + "  is missing"
                })
            }

           }
           
           
    
            var emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if (key === "email" && !emailRegex.test(data.email)) {
                return res.status(200).send({
                    success: false,
                    message: key + "  is not valid"
                })
            }
            if (key === "email") {
                let query = await Student.findOne({ email: data.email,managedBy:data.managedBy });
                if (query) {
                    return res.send({
                        success: false,
                        message: key + " Already exist"
                    })
    
                }
    
            }
           

    
            //if more data_validation is needed . we can add here
        }
        //add more data validation as per required


        //put a condition that if the batch limit is exceeded , no more student can be added to that batch
        const batchFreq=await Student.find({managedBy:data?.managedBy, batch:data?.batch});
        if(batchFreq?.length>20){
            return res.status(404).send({
                message:"batch limit is 20. cannot add more than 20 people"
            })
        }
    
        let student = new Student(data);
        student.notification.push(`you have been added to batch ${data.batch}`);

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
            managedBy:req.user.instituteId?req.user.instituteId:req.user.userId,
           
        }
        //console.log(data);
        for (const [key, value] of Object.entries(data)) {
           // console.log(key);


           const array=['notes','batch','lessonCategory','lessonLength','smsCapableParent','smsCapable']

           if(!array.includes(key)){
            if (value.length === 0) {
                return res.status(200).send({
                    success: false,
                    message: key + "  is missing"
                })
            }

           }
           
           
    
            var emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if (key === "email" && !emailRegex.test(data.email)) {
                return res.status(200).send({
                    success: false,
                    message: key + "  is not valid"
                })
            }
            if (key === "email") {
                let query = await Student.findOne({ email: data.email,managedBy:data.managedBy });
                if (query) {
                    return res.send({
                        success: false,
                        message: key + " Already exist"
                    })
    
                }
    
            }
           

    
            //if more data_validation is needed . we can add here
        }
        //add more data validation as per required


        //put a condition that if the batch limit is exceeded , no more student can be added to that batch
        const batchFreq=await Student.find({managedBy:data?.managedBy, batch:data?.batch});
        if(batchFreq?.length>20){
            return res.status(404).send({
                message:"batch limit is 20. cannot add more than 20 people"
            })
        }
    
        let student = new Student(data);
        student.notification.push(`you have been added to batch ${data.batch}`);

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


exports.studentDelete=async (req, res) => {
    try {
        // let data = {
        //     email:req.body.email
        // };
        let data=req.body.email
       // console.log(data); 
        // Extract email from request body
       // console.log(data);
        // Find and delete the student based on email
        const deletedStudent = await Student.findOneAndDelete({ email:data });

        if (!deletedStudent) {
            // If student not found
            return res.status(404).send({
                success: false,
                message: "Student not found with the provided email."
            });
        }

        // If student deleted successfully
        res.status(200).send({
            success: true,
            message: "Student deleted successfully.",
            deletedStudent
        });
    } catch (err) {
        // If any error occurs
        res.status(500).send({
            success: false,
            message: "Error occurred while deleting student.",
            error: err.message
        });
    }
}


exports.studentEdit=async (req, res) => {
    try {
        // let data = {
        //     email:req.body.email
        // };
        let data={
            email:req.body.email,
            price:req.body.price,
            batch:req.body.batch,
           lessonCategory:req.body.lessonCategory,
            mobileNumber:req.body.mobileNumber,
            managedBy:req.user.instituteId?req.user.instituteId:req.user.userId,
        }
       // console.log(data); 
        // Extract email from request body
       // console.log(data);
        // Find and delete the student based on email
        const editedStudent = await Student.findOneAndUpdate({ email:data.email, managedBy:data.managedBy },
            { $set: { price:data.price,
                batch:data.batch,
                lessonCategory:data.lessonCategory,
                mobileNumber:data.mobileNumber      
            }} 
        );

        if (!editedStudent) {
            // If student not found
            return res.status(404).send({
                success: false,
                message: "Student not found with the provided email."
            });
        }

        // If student deleted successfully
        res.status(200).send({
            success: true,
            message: "Student edited successfully.",
            data:editedStudent
        });
    } catch (err) {
        // If any error occurs
        res.status(500).send({
            success: false,
            message: "Error occurred while deleting student.",
            error: err.message
        });
    }
}


exports.studentRead=async (req, res) => {
    try {
       // console.log(req?.user?.tutorType,"........",req?.user?.instituteId)
         const id =req.user.instituteId?req.user.instituteId:req.user.userId// Get the id from request parameters
         const student = await Student.find({managedBy:id});
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
         const studentData = student.map(student => ({
            firstName: student.firstName,
            lastName: student.lastName,
            email: student.email,
            batch: student.batch,
            id:student._id 
        }));

        studentData.sort((a, b) => {
            return a.firstName.localeCompare(b.firstName);
        });
        res.send({
            success:true,
            data:studentData
        });
    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}




exports.studentOneRead=async (req, res) => {
    try {
         const id = req.query.userId; // Get the id from request parameters
         const student = await Student.findById(id);
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
       

        
        res.send({
            success:true,
            data: {
                user: student.email,
                // token: token,
                firstName: student.firstName,
                lastName: student.lastName,
                role: "Student",
                userId: student._id,
                batch:student.batch,
                programme:student.lessonCategory,
                navigate:'/Student/Home',
                // token:token
            }
        });
    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

