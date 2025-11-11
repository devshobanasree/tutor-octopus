const mongoose = require("mongoose");


const assignmentSchema = new mongoose.Schema({
  batch: {type:[String],required:true},
  deadLine: { type: String,required:true },
  title: {type:String,required:true},
  description: {type:String,required:true},
  managedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Educator_info",required:true },
  questionDocument:{type:String,required:true},
  result:[
    {
    status:{type:String,enum:['submit','pending']},
    reminder:{type:Boolean},
    id:{type:mongoose.Schema.Types.ObjectId, ref: "Student" },
    answerdocument:{type:String}
  }
],
  submittedPeople:{type:[String], unique:false},

},
{
  timestamps: true // This will add createdAt and updatedAt fields
});


exports.Assignment = mongoose.model("Assignment", assignmentSchema);
