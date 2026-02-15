import mongoose from "mongoose";

const connectDb = async()=>{
   await mongoose.connect(process.env.MONGO_URI)
   console.log("Mongo Db Connected SuccessFully !")
}
export default connectDb