const { Calender } = require("../Models/Calender");
const { Student } = require("../Models/Student");




exports.startLiveClass = async (req, res) => {
    try{
        const student=await Student.find({managedBy:req.body.managedBy});
        //I want to update one field of all these students
        if (student.length === 0) {
            return res.status(404).json({
                message: "No students found for the given manager.",
                success: false
            });
        }

        // Update a specific field for all students
        await Student.updateMany(
            { managedBy: req.body.managedBy },  // Filter
            { $set: { currentClass: true } } // Update field
        );

        return res.status(200).json({
            success:true,
            message:"set live class"
        })

    }catch(err){
        return res.status(502).json({
            message:err.message,
            success:false
        })
    }
}


exports.checkLiveClassStatus=async(req,res)=>{
    try{
        const student=await Student.findById(req.query.id);
        if(!student){
            return res.status(404);
        }
        return res.status(200).json({
            status:student?.currentClass
        })

    }catch(err){
        return res.status(502).json({
            message:err.message
        })
    }
}



