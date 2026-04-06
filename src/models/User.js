const mongoose=require('mongoose');

const userSchema=mongoose.Schema({
    name:{
        type:String,
        required:["Name is required"],
        trim:true
    },
    email:{
        type:String,
        required:["Email is required"],
        unique:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:["Passeord is required"],
        minlength:8
    },
    role:{
        type:String,
        enum:["user","admin"],
        default: "user"
    }
},
{
   timestamps:true
})
module.exports=mongoose.model('User',userSchema);