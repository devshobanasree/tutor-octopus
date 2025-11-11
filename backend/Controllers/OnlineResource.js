const sendInAppNotification = require('../helpers/appnotification');
const NotificationService = require('../helpers/pushnotification');
const {OnlineResource} = require('../Models/OnlineResource')
const {Student} = require('../Models/Student')



function getFileTypeFromURL(url) {
  // Split the URL by '/'
  const parts = url.split('/');
  // Get the last part (the file name)
  const filename = parts[parts.length - 1];
  // Split the filename by '.' and get the last part (the extension)
  const fileType = filename.split('.').pop();
  return fileType;
}


exports.CreateResource = async (req, res) => {
  try {
    const currentDate = new Date();
    const day = String(currentDate.getDate()).padStart(2, "0"); // Get day and pad with leading zero if needed
    const month = String(currentDate.getMonth() + 1).padStart(2, "0"); // Get month and pad with leading zero if needed, months are 0-indexed
    const year = currentDate.getFullYear();

    const formattedDate = `${day}/${month}/${year}`;


    
    //console.log(formattedDate); // Output: 25/06/2024 (or the current date in dd/mm/yyyy format)

    const data = {
      managedBy: req.user.instituteId?req.user.instituteId:req.user.userId,
      batch: req.body.batch,
      // materialType:req.body.materialType,
      resources: {
        resourceUrl:req.body.fileUrl,
        urlType:'',
        date:formattedDate,
        
      },
      fileType:'',
      studentFreq:''
      
    };
    if (!data.managedBy || !data.batch || !data.resources) {
      return res.send({
        success: false,
        message: "data is missing",
      });
    }
    //finding the frequency of students
    const studentFreq=await Student.find({managedBy:data.managedBy,batch:data.batch});
    const emails = studentFreq.map(student => student.email);
    const fcmToken = studentFreq.map(student => student.fcmToken);
    await sendInAppNotification(
      emails
      ,"Online material",
      "a new online material is added",
      "Student")
      await NotificationService.sendNotification(
        fcmToken
        ,"Online material",
        "a new online material is added",
        )
    data.studentFreq=studentFreq.length



    data.resources.urlType=getFileTypeFromURL(data.resources.resourceUrl);
    

    
    //**POST* */ data in collection
    const resources = await OnlineResource.findOne({batch:data.batch,managedBy:data.managedBy});

    if(!resources){
      await OnlineResource.create(data);
    }
    else{
      resources.resources.push(data.resources);
      await resources.save();
    }

    res.status(200).send({
      success: true,
      message: "added resources successfully",
      data: resources,
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};




// exports.CreateResource = async (req, res) => {
//     try {
//       const { files } = req;
//       console.log(req.body,".................",req);
//       if (!files) {
//         return res.status(200).json({
//           success: false,
//           message: "No file uploaded",
//           data: [],
//         });
//       }
//       return res.status(200).json({
//         message: "file uploaded.",
//         success: true,
//         data: {
//           ...req.files,
//         },
//       });
//     } catch (error) {
//       console.log(error);
//       return res.status(500).send({
//         success: false,
//         message: error.message,
//         data: [],
//       });
//     }
//   },






exports.ReadResource = async (req, res) => {
    try {
        //console.log("120")
        const userId = req.user.instituteId?req.user.instituteId:req?.user?.userId;
        //const batch = req.query.batch;
        console.log(userId,".......123",req.user.role,".........123")
        // Ensure both userId and batch are provided
        if (!userId 
          //|| 
         // !batch
        ) {
            return res.status(400).json({ message: "Missing userId or batch" });
        }

        let sendData=[];

        // Query the database to find the resource
        if(req?.user?.role==='Teacher' || req?.user?.role==='Institute' ){
          sendData = await OnlineResource.find({managedBy:userId});
          //console.log(sendData);
          if (!sendData) {
              return res.status(404).json({ message: "Resource not found" });
          }
  
          // Check if the batch exists in the found data
         // const finalRead = sendData.filter((item)=>item.batch.includes(req.query.batch))
  
        //  if (!finalRead) {
            //  return res.status(404).json({ message: "Batch not found in user data" });
         // }  
        }

        else if(req?.user?.role==='Student'){
          const student=await Student.findById(userId);

          // Query the database to find the resource
           sendData = await OnlineResource.find({managedBy:student?.managedBy,batch:student?.batch});
          //console.log(sendData);
          if (!sendData) {
              return res.status(404).json({ message: "Resource not found" });
          }

        }
        
        // Respond with the found data
        res.status(200).send({
          data:sendData,
          message:"..........",
          success:true
        });

    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}


//teacher added a resource for batch-1 
//we will find the batch of student and managedBy. 
//after that we will find all the resources related to 



exports.ReadResourceStudent = async (req, res) => {
  try {
      const userId = req?.user?.userId;
      //const batch = req.query.batch;
     // console.log(userId)
      // Ensure both userId and batch are provided
      if (!userId 
        //|| 
       // !batch
      ) {
          return res.status(400).json({ message: "Missing userId or batch" });
      }


      const student=await Student.findById(userId);



      // Query the database to find the resource
      const sendData = await OnlineResource.find({managedBy:student?.managedBy,batch:student?.batch});
      //console.log(sendData);
      if (!sendData) {
          return res.status(404).json({ message: "Resource not found" });
      }

      // Check if the batch exists in the found data
     // const finalRead = sendData.filter((item)=>item.batch.includes(req.query.batch))

    //  if (!finalRead) {
        //  return res.status(404).json({ message: "Batch not found in user data" });
     // }

      // Respond with the found data
      res.status(200).send({
        data:sendData,
        message:"resources sent success.",
        success:true
      });

  } catch (error) {
      console.error("Error:", error);
      res.status(500).json({ message: "Internal server error" });
  }
}



exports.DeleteResource=async (req, res) => {
    try {
         const data = {
            userId:req.query.id,
            batch:req.query.batch,
            materialType:req.body.materialType
         }; 

    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ message: "Internal server error" ,error:error});
    }
}