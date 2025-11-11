const mongoose=require('mongoose');
const express = require('express');
const router = express.Router();

const Calender=new mongoose.Schema({
    batch:{
        type:String
    },
    description:
    {
        type:String,
    },
    date:{
        type:String
    },
    startTime:{
        type:String
    },
    endTime:{
        type:String
    },
    duration:{
        type:String
    },
    managedBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Educator_info"
    },
    subject:{
        type:String
    },
    lesson:{
        type:String
    },
    status:{
        type:String,
        enum:['start','upcoming','end'],
        default:'upcoming'
    },
    access: { type: [mongoose.Schema.Types.ObjectId], ref: 'Educator_info' },
},
{
    timestamps: true // This will add createdAt and updatedAt fields
  }

);

// Calender.pre('save', function (next) {
//     const now = new Date();
//     const eventDateTime = new Date(`${this.date} ${this.endTime}`);
//     if (now > eventDateTime) {
//         this.status = 'end';
//     }
//     next();
// });

exports.Calender = mongoose.model('Calender', Calender);