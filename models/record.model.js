import mongoose from "mongoose";

const recordSchema = new mongoose.Schema({
    amount : {type: Number, required: true},
    type: {type: String, enum:["income","expense"],required:true},
    catergory:{type:String, required:true},
    date:{type:Date, default:Date.now},
    notes:String,
});

export default mongoose.model("Record",recordSchema);
