const mongoose = require('mongoose');
const { number } = require('zod');

mongoose.connect('mongodb+srv://mugalirfan506:z4VG8rzBe9XrW9zl@cluster0.dzxhukg.mongodb.net/paytm')

const userSchema = new mongoose.Schema({
    username :{
        type : String,
        required : true,
        unique : true,
        minlength : 5,
        maxlength : 50
    },
    firstname :{
        type : String,
        required : true,
        minlength : 5,
        maxlength : 15
    },
    lastname :{
        type : String,
    },
    password :{
        type : String,
        required : true,
        minlength : 6
    }
});

const accountSchema = new mongoose.Schema({
    // this syntax is used becoz we know an userid that does not belong to any user 
    // in db cannot have balance 
    // ref : 'user' says that this userId of type objectid must match to any of user in user db
    userId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User',
        required : true
    },
    balance :{
        type : Number,
        required : true
    }

})

const User = mongoose.model('User',userSchema);
const Account = mongoose.model('Account',accountSchema);
module.exports = {User,Account};