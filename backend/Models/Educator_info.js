const mongoose=require('mongoose');

// {firstName: 'PANKAJ', lastName: 'SONI', email: 'pankajsoni93444@gmai', password: '1234', businessName: 'Lets_learn', …}
const Educator_info=new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    passwordHash: {
        type: String,
        required: true,
    },
    businessName: {
        type: String,
        required: true,
    },
    businessType: {
        type: String,
        required: true,
    },
    announcement:[{
        
        batch:{
            type:String
        },
        subject:{
            type:String
        },
        description:{
            type:String
        }
    }],
    batch:{
        type:[String],
        required:true
    },
    batchDetails:[{
       batchname:{
        type:String
       },
       subject:{
        type:[String]
       },
       class:{
        type:String
       },
    }],
    subscriptionType:{
        type:String,
        required:true,
        enum: ["Free", "Silver", "Gold", "Platinum"], // Limit the subscription types
        default:'Free'
    },  
    createdAt: { type: Date },
    isBlocked:{type:Boolean,default:false},
    availableModules:[{
        module:{
         type:String
        },
        status:{
         type:Boolean,
         default:false
        }
     }],
    avatar:{type:String,
        default:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2IYhSn8Y9S9_HF3tVaYOepJBcrYcd809pBA&s'
    },
    instituteId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Educator_info",
    },
    isVerified:{
        type:Boolean,
        required:true,
        default:false
    },
    tutorType:{
        type:String,
        enum:['head','sub'],
    },
    sessionId:{
        type:String,
    },
    fcmToken:{
        type:String
    }

   
},{
    timestamps: true // This will add createdAt and updatedAt fields
  });



exports.Educator_info = mongoose.model('Educator_info', Educator_info);