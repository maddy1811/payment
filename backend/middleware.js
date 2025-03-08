const jwt = require("jsonwebtoken");
const JWTSECRET = require("./config");

const authmiddleware = (req,res,next) => { 
    const authHeaders = req.headers.authorization;

    if(!authHeaders || !authHeaders.startsWith('Bearer ')){
        return res.status(403).json();
    }

    const token = authHeaders.split(' ')[1];

    const decode = jwt.verify(token,JWTSECRET);
    try{
        if(decode.userId){
            req.userId = decode.userId;
            next();
        }else{
            return res.status(403).json();
        }
    }catch(e){
        return res.status(403).json();
    }

}

module.exports = { authmiddleware }