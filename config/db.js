import mongoose, { mongo } from "mongoose";

export const connectDB= async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Mongo DB connected");
    } catch (error) {
        console.error(error);
        process.exit(1);        
    }
}