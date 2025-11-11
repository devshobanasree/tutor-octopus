const {Educator_info}=require('../Models/Educator_info');
const { Transaction } = require('../Models/Transaction');


exports.readSubcription=async(req,res)=>{
    try{
       const transaction=new Transaction(req.body);
       await transaction.save();
       
       return res.status(200).json({
        success:true,
        data:transaction,
        message:"saved transaction successfully"
       })
    }catch(err){
        res.status(210).json({
            error:err.message,
            success:false,
            message:"Internal server error"
        })
    }
};




//transaction read is api to read all transaction 
//happened in a month

//subscriptionType , amount , amountType to be sent through frontend 
//

exports.updateSubscription=async(req,res)=>{
    try{
       const {subscriptionType,id}=req.body;
       console.log(req.body,"........");
       let newsubscription=await Educator_info.findByIdAndUpdate(id,{
        $set:{
            subscriptionType:subscriptionType
        },
    },
        {new:true})

       if(!newsubscription){
        return res.status(404).send({
            success:false,
             message:'User does not exist',
        })
       }
     
       return res.status(200).json({
        success:true,   
        message:"your subscription is updated successfully",
        data:newsubscription
       })
    }catch(err){
        res.status(210).json({
            error:err.message,
            success:false,
            message:"Internal server error"
        })
    }
};


//student record who gave the fees










