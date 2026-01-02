import mongoose, { mongo } from 'mongoose';
import dotenv from 'dotenv';


dotenv.config();



export const connectDb = async ()=>{

    mongoose.connect(process.env.MONGO_URL);
    console.log("MONGO DB CONNECTED");
}
