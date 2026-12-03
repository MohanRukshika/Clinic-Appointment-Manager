import mongoose from "mongoose";

const userScheme = new mongoose.Schema({
    name : {
        type:String,
        required:true,
    },
    email:{
        type:String,
        unique:true,
        required:true,
    },
    role: {
        type:String,
        required:true,
        default:"patient" //admin
    },
    password:{
        type:String,
        required:true,
    }
});

const User = mongoose.model("User",userScheme);

export default User;

