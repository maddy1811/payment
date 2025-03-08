const express = require("express");
const jwt = require("jsonwebtoken")
const router = express.Router();
const { User } = require('../db');
const zod = require("zod");
const JWTSECRET = require("../config");
const { authmiddleware } = require("../middleware");
const { Account } = require("../db");

const userZod = zod.object({
    username : zod.string().email(),
    firstname : zod.string(),
    lastname : zod.string().optional(),
    password : zod.string().min(6,"password must be atleast 6 characters")
}) 


router.post("/signup",async (req,res) => {
    const body = req.body;
    const result = userZod.safeParse(body);
    if(!result.success){
        return res.status(400).json({
            msg : "validation failed"
        })
    }

    const existingUser = await User.findOne({ username: body.username });
    if(existingUser){
        return res.status(400).json({
            msg : "user already exist"
        })
    }

    const dbUser = await User.create(body);

    const userId = dbUser._id;

    const token = jwt.sign({
        userId
    },JWTSECRET)

    await Account.create({
        userId : userId,
        balance : 5000
    })

    res.json({
        msg : "user Created sucsessfully",
        token : token
    })

})

const signinZod = zod.object({
    username : zod.string().email(),
    password : zod.string()
})

router.post("/signin",async (req,res) => {
    const body= req.body;
    const isvalid = signinZod.safeParse(body);
    if(!isvalid.success){
        res.status(400).json({
            msg : "user not valid"
        })
    }
    const user = await User.findOne({
        username : body.username,
        password : body.password
    })
    if (user) {
        const token = jwt.sign({
            userId: user._id
        }, JWTSECRET);
  
        res.json({
            msg : "Sign in successfull",
            token: token
        })
        return;
    }

    res.status(411).json({
        message: "Error while logging in"
    })


})

const updateZod = zod.object({
    firstname : zod.string().optional(),
    lastname : zod.string().optional(),
    password : zod.string().min(6,"password must be atleast 6 characters").optional()
})
router.put("/update",authmiddleware,async (req,res) => {

// here we are passing authmiddleware as middleware so we just need to pass token in headers 
// and auth middleware will automatically asign userId as userId in req section
// so now we can directly search for userId with value req.userId

    const newuservalues = req.body;

    const canbeupdated = updateZod.safeParse(newuservalues);

    if(!canbeupdated.success){
        return res.status(404).json({ msg: "Invalid inputs" });
    }
    const current = await User.findById({_id : req.userId});
    if(!current){
        return res.status(404).json({ msg: "User not found" });
    }

    await User.updateOne({_id : req.userId},newuservalues)

    res.json({
        msg : "updaed successfully"
    })
})

router.get("/bulk",async (req,res) => {
    const filter = req.query.filter || "";

    const users = await User.find({
        $or: [
            { firstname: { $regex: filter, $options: "i" } }, // ✅ Case-insensitive
            { lastname: { $regex: filter, $options: "i" } }  // ✅ Partial matching
        ]
    });

    res.json({
        user: users.map(user => ({
            username: user.username,
            firstName: user.firstname,
            lastName: user.lastname,
            _id: user._id
        }))
    })

})

module.exports = router; 