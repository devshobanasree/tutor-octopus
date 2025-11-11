const mongoose = require("mongoose");

const OnlineResource = new mongoose.Schema({
  batch: {
    type: String,
  },
  resources: [{
    resourceUrl:{
      type:String,
    },
    urlType:{
      type:String,
    },
    date:{
      type:String,
    }
  }],
  managedBy:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Educator_info"
},
date:{
  type:String,
},
fileType:{
  type:String
},
studentFreq:{
  type:Number
},

},
{
  timestamps: true // This will add createdAt and updatedAt fields
}
);

exports.OnlineResource = mongoose.model("OnlineResource", OnlineResource);
