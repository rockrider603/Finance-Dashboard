import mongoose from "mongoose";

const userSchema=new mongoose.Schema({
    name : {type: String, required:true },
    role:{
        type: String,
        enum : ["viewer","admin","analyst"],
        default:"viewer",
    },
    isActive:{type:Boolean , default:true}
});

export default mongoose.model("User",userSchema);