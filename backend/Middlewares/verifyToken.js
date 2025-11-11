const jwt = require('jsonwebtoken');
const Token=require('../Models/Token');
const { Educator_info } = require('../Models/Educator_info');
const verifyToken = async (req, res, next) => {
   // console.log("reached,,,,,,,,,,,,,")
    
    const tokenget = req.headers.authorization;
    const id=req.headers.id;
    const secret=process.env.secret
    

    try {
       if(!tokenget){
        return res.status(404).send({
            message:"user not authorized"
        })
       }

        // const existingToken = await Token.findOne({ token });

        // if (existingToken) {
        //     return res.status(401).json({ success: false, message: 'Access denied. Token is invalid' });
        // }

        const decoded = jwt.verify(tokenget, process.env.secret);
        console.log(decoded,".................24");
        //const verifyUser=await Educator_info.findById(decoded?.userId)      
        req.user = decoded;
        next(); 
    } catch (error) {
        return res.status(210).send({
            success: false,
            message: error.message,
            status:502

        });
    }
};




module.exports=verifyToken;