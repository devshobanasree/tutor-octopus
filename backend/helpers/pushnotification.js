const admin = require("./firebaseAdmin");
let tokens = []; // Store FCM tokens

class NotificationService {
  static async sendNotification(deviceToken,title,body){
    console.log(deviceToken,title,body,".........................................6")
    const message={
      notification:{
        title,body
      },
      tokens:deviceToken
    };
   // console.log(message,"................................................12")
    try{
      const response=await admin.messaging().sendEachForMulticast(message);
      console.log(response,".............15")
      //return response;

    }catch(err){
      console.log(err,".........")
      throw err;
    }
  }
}

module.exports=NotificationService