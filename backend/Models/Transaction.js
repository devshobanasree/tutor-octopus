const mongoose = require("mongoose");

const TransactionSchema=mongoose.Schema({
    date:{
        type:String,
        required:true
    },
    transactionType:{
        type:String,
        enum: ['income', 'expense'], 
        required:true
    },
    category:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    amount:{
        type:Number,
        required:true
    },
    teacherId:{
        type:mongoose.Schema.Types.ObjectId,ref:"Educator_info",
        required:true
    },
    studentId:{
        type:mongoose.Schema.Types.ObjectId,ref:"Student",
        //required:true
    },


})

exports.Transaction = mongoose.model("Transaction", TransactionSchema);
