const {Transaction}=require('../Models/Transaction');


//add a transaction by teacher or student
    //student--->payment
//teacher can add expenses while fees submitted by 
//student is income
exports.transactionAdd=async(req,res)=>{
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
exports.transactionRead=async(req,res)=>{
    try{
       const {teacherId}=req.query;
       let transaction=await Transaction.find({teacherId:teacherId});
      
       const total = transaction.reduce((acc, transaction) => {
        if (transaction.transactionType === 'income') {
          acc.income += transaction.amount;
        } else if (transaction.transactionType === 'expense') {
          acc.expense += transaction.amount;
        }
        acc.balance=acc.income-acc.expense;
        return acc;
      },{income:0,expense:0,balance:0} );
     // transaction={...transaction,total}
      
      console.log(total);
       return res.status(200).json({
        success:true,
        data:transaction,
        total:total,       
        message:"send transaction filtered monthwise"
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






