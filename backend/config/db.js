import mongoose from "mongoose";
const connectDB = async ()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log("mongoDB connected Successfully");
    }catch(error){
        console.error("DB connect failed:",error.message);
        process.exit(1);
    }
};
export default connectDB;