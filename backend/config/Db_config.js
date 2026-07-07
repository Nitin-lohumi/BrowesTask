import mongoose from "mongoose";
import { recoverPendingTasks } from "../workers/recoverTasks.js";
const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        await recoverPendingTasks();
        console.log(`MongoDB Connected : ${conn.connection.host}`);
    } catch (error) {
        console.error("MongoDB Connection Failed");
        console.error(error.message);

        process.exit(1);
    }
};

export default connectDB;