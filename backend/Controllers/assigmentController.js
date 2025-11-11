// questionAdd
const sendInAppNotification = require("../helpers/appnotification");
const NotificationService = require("../helpers/pushnotification");
const { Assignment } = require("../Models/AssignmentModel");
const { Student } = require("../Models/Student");

exports.assignmentAdd = async (req, res) => {
  // const user = await Educator_info.findOne({ email: req.body.email })
  try {
    let assignment = new Assignment({ ...req.body, managedBy:req?.user?.instituteId?req?.user?.instituteId:req?.user?.userId });
    assignment = await assignment.save();
    const studentFreq=await Student.find({managedBy:req?.user?.instituteId?req?.user?.instituteId:req?.user?.userId,
      batch:req.body.batch});
    const emails = studentFreq.map(student => student.email);
    const fcmToken = studentFreq.map(student => student.fcmToken);
    await sendInAppNotification(
      emails
      ,"Assignment",
      `You have an assignment on ${assignment.title} with deadline ${assignment?.deadLine}.`,
      "Student")
      await NotificationService.sendNotification(fcmToken,"Assignment", `You have an assignment on ${assignment.title} with deadline ${assignment?.deadLine}.`)
    return res.status(200).send({
      success: true,
      message: "Added assignment successfully",
    });
  } catch (err) {
    res.status(500).send({
      success: false,
      message: "Error occurred while adding question",
      error: err.message,
    });
  }
};



//getting Quiz for Student and Teacher
exports.getAllAssigment = async (req, res) => {
  try {
    const {role} = req.user;
    const userId=req.user.instituteId?req.user.instituteId:req.user.userId;
   console.log(userId,"    ",role,".................30/assignmentController")

    //BASED ON ROLE GET THE QUIZ FOR TEACHER OR STUDENT
    if (role === "Teacher" || role==='Institute') {
      const assignmentTeacher = await Assignment.find({ managedBy:userId});
      if (!assignmentTeacher) {
        return res
          .status(404)
          .json({ message: "Assignment not found or unauthorized" });
      }
      return res
        .status(200)
        .json({ data: assignmentTeacher, message: "Recived All Assignment Successfully" });
    } 
    else if (role === "Student") {
      //STUDENT WILL SEND HIS ID
      //console.log(role);
      let student=await Student.findOne({_id:userId});
      
      const managedBy=student.managedBy;
      const batch=student.batch;
      
     console.log(batch,"............................",managedBy);
      let assignmentStudent = await Assignment.find({managedBy: managedBy,batch: batch});
      console.log(assignmentStudent,"......54");
      let filterassignmentStudent=[];
      let attemptedIndex=[];


      for (let i = 0; i < assignmentStudent.length; i++) {
        if (assignmentStudent[i]?.submittedPeople.includes(student.email)) {
            filterassignmentStudent.push(assignmentStudent[i]);
            attemptedIndex.push(i);
        } else {
            console.log('check');
            filterassignmentStudent.push(assignmentStudent[i]);
        }
    }
      console.log(filterassignmentStudent,"......686868686868")
    
      filterassignmentStudent = filterassignmentStudent.map((assignment,i) => ({
        //I want to put a condition here
        _id: assignment?._id,
        title: assignment?.title,
        description: assignment?.description,
        deadLine: assignment?.deadLine,
        //totalQuizTime: quiz.totalQuizTime,
        attempted:attemptedIndex.includes(i)?true:false,
        questionDocument:assignment?.questionDocument
      }));


      console.log(filterassignmentStudent,"......8282828282")

      return res
        .status(200)
        .json({ data: filterassignmentStudent, message: "Recived All Assignment Successfully" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};




//When student hit submit button to submit answers, this api is called
exports.submitAssignment = async (req, res) => {
  try {
    const { assignmentId, answerPdf } = req.body; // Extract quiz ID, student ID, and answers from request body
    const studentId=req.user.userId
   console.log(assignmentId,"...............",studentId,"............",answerPdf,req.user.userId)
    // Retrieve the quiz document
    const student = await Student.findOne({_id:req.user.userId});
    const assignment= await Assignment.findById(assignmentId);
    
    if (!assignment) {
      return res.status(404).json({ message: "Quiz not found" });
    }
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    console.log("105")

    const checkSubmit= await Assignment.findOne({_id:assignmentId,submittedPeople:student.email});

    if(checkSubmit){
      return res.status(404).send({
        message:"cannot re-submit the assignment"
      })
    }

    

    if (!assignment.submittedPeople.includes(student?.email)) {
      assignment.submittedPeople.push(student?.email);
    }
    assignment.result.push({ answerdocument: answerPdf, id: studentId });
    
    await assignment.save();
    return res.status(200).send({ message:"assignment submitted successfully"})
   
    


  } catch (error) {
    console.error({Error:error})
    res.status(500).json({
      error: error.message,
      success: false,
      message: "Internal server error",
    });
  }
};



exports.readSubmission=async (req,res)=>{
  try{
    const assignment = await Assignment.findById(req.query.assignmentId).populate({
      path:"result.id",
      select:"firstName lastName email"
    });


    return res.status(200).send({
      data:assignment.result,
      success:true,
      message:"data recieved success"
    })

    

  }catch(err){
    return res.status(404).send({
      message:err.message,
      status:false
    })
  }
}



