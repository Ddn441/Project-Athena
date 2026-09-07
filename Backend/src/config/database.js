import mongoose from "mongoose";
import dotenv from 'dotenv';

dotenv.config();

const connectionToDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URL);
        console.log(`Atlas connected ${conn.connection.host}`);
    }
    catch (error) {
        console.error(`Connection error : ${error}`);
        process.exit(1);
    };
};

export default connectionToDB;