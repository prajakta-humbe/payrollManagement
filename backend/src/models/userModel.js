const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
    userName:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
    },
    role:{
        type:String,
        required:true,
        enum:["admin","staff"]
    }
},
 {
        timestamps:true
 }
);
module.exports=mongoose.model("User",userSchema);