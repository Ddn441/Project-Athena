import mongoose from "mongoose";
import dotenv from 'dotenv';

dotenv.config();

const connectionToDB = async () => {
    try {
        const connection = await mongoose.connect(process.env.MONGO_URL);
        console.log(`MongoDB connected ${connection.connection.host}`);
    }
    catch (error) {
        console.error(`Connection error : ${error}`);
        process.exit(1);
    };
};

export default connectionToDB;