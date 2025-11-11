const mongoose = require("mongoose");

const NotificationSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    required: true,
  },
  status:{
    type:Boolean,
    default:false
  }
},{
    timestamps:true
});

const Notifications = mongoose.model("Notifications", NotificationSchema);

module.exports = Notifications;
