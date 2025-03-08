const express = require("express");
const mongoose = require('mongoose');
const router = express.Router();
const { Account } = require("../db");
const { authmiddleware } = require("../middleware");

router.get("/balance" ,authmiddleware,async (req,res) => {
// here we are passing authmiddleware as middleware so we just need to pass token in headers 
// and auth middleware will automatically asign userId as userId in req section
// so now we can directly search for userId with value req.userId
    const account = await Account.findOne({userId : req.userId});

    res.json({
        balance : account.balance
    })

})

router.post("/transfer",authmiddleware,async (req,res) => {
    const session = await mongoose.startSession();

    session.startTransaction();

    const toaccountid = req.body.toacc;
    const amount = Number(req.body.amount);

    const fromaccount = await Account.findOne({userId : req.userId}).session(session);
    if(!fromaccount){return res.status(411).json({msg : "cannot transfer money from invalid account"})}
    if(fromaccount.balance < amount){
        await session.abortTransaction();
        return res.status(411).json({mag : "amount exceeds balance"});
    }

    const toaccount = await Account.findOne({userId : toaccountid}).session(session);
    if(!toaccount){
        await session.abortTransaction();
        return res.status(411).json({msg : "cannot transfer to invalid account"});
    }


    await Account.updateOne(
        {userId : req.userId},
        {$inc : {balance : -amount}} // decreases balance by amount
    ).session(session);
    await Account.updateOne(
        {userId : toaccountid},
        {$inc : {balance : amount}} // increases balance by ammount
    ).session(session);

    // Commit the transaction
    await session.commitTransaction();

    res.json({
        message: "Transfer successful"
    })
})

module.exports = router;