const { Student } = require("../Models/Student");
const Notifications=require("../Models/NotificationModel");




exports.getNotification = async (req, res) => {
    try {
      const {studentId,notificationLength} = req.query;
  
      //filtering the data based on batch in quizId
      const notification=await Student.findById(studentId);
      //I want to find documents where quiz.result 
      if(!notification){
        return res.send({
          message:" notification not found",
          success:false
        })
      }
      // quiz.result.filter(result =>result.batch === batch);
      const filteredNotification = notification.notification;
  
      return res.send({
        message:"fetched Data successfully",
        data:filteredNotification,
        newLength:filteredNotification.length-notificationLength,
        success:true
      })
     }  
      //console.log(performance);
     catch (error) {
      res.status(500).json({
        error: error.message,
        success: false,
        message: "Internal server error"
      });
    }
  };



exports.getNotificationAlert = async (req, res) => {
    try {

      console.log(req.user);
      const notifications = await Notifications.find({
        email: req.user.email,
        role: req.user.role
      }).sort({createdAt:-1});
      
      if (!notifications || notifications.length === 0) {
        return res.status(404).send({
          message: "Notifications not found",
          success: false
        });
      }
      
      // Count notifications that haven't been read (status false)
      const unreadCount = notifications.filter(notification => notification.status===false).length;
      
      return res.status(200).send({
        message: "Fetched notifications successfully",
        data: { notifications, unreadCount },
        success: true
      });
    } catch (error) {
      return res.status(500).json({
        error: error.message,
        success: false,
        message: "Internal server error"
      });
    }
  };



exports.markNotificationsAsRead = async (req, res) => {
    try {
      const result = await Notifications.updateMany(
        { email: req.user.email, role: req.user.role, status: false },
        { $set: { status: true } }
      );
  
      return res.status(200).send({
        message: "Notifications marked as read",
        success: true,
        modifiedCount: result.modifiedCount, // for debugging if needed,
        data:result
      });
    } catch (error) {
      return res.status(500).json({
        error: error.message,
        success: false,
        message: "Internal server error"
      });
    }
  };
  
  