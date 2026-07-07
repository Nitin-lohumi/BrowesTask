import User from "../Models/UserModel.js";
import JobTask from "../Models/JobTaskModel.js";

export const GetAllTask = async (req, res) => {
    const { userId } = req.params;
    try {
        const isUser = await User.findById(userId);
        if (!isUser) {
            return res.status(404).json({ message: "User is not valid" });
        }
        const AllTask = await JobTask.find({ userId: userId }).sort({ createdat: -1 });
        return res.status(200).json({ message: "Fetched All Jobs", task: AllTask });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

export const GetTaskById = async (req, res) => {
    const { userId, taskId } = req.params;
    try {
        const isUser = await User.findById(userId);
        if (!isUser) {
            return res.status(404).json({ message: "User is not valid" });
        }
        const task = await JobTask.findOne({ userId: userId, _id: taskId }).lean();
        if (!task) {
            return res.status(404).json({ message: "No task found By the particular Id" });
        }
        return res.status(200).json({ message: "Fetched sucessfully !", task });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}