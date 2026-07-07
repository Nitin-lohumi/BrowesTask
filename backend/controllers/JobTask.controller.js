import JobTask from "../Models/JobTaskModel.js";
import taskEmitter from "../events/taskEmitter.js";
export const createTask = async (req, res) => {
    try {
        const { prompt, website, action, id } = req.body;

        if (!prompt || !website || !action) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        const task = await JobTask.create({
            userId: req.user.id || id,
            prompt,
            website,
            action,
            status: "queued",
            progress: 0,
            currentStep: "Task Created",
            logs: [
                {
                    message: "Task Created Successfully",
                },
            ],
        });

        taskEmitter.emit("task-created", task._id.toString());

        const totalTasks = await JobTask.countDocuments({
            userId: req.user.id || id,
        });

        if (totalTasks > 50) {
            const extraTasks = totalTasks - 50;

            const oldestTasks = await JobTask.find({
                userId: req.user.id,
            })
                .sort({ createdAt: 1 })
                .limit(extraTasks)
                .select("_id");

            await JobTask.deleteMany({
                _id: {
                    $in: oldestTasks.map((task) => task._id),
                },
            });
        }

        return res.status(201).json({
            success: true,
            message: "Task Created Successfully",
            task,
        });
    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};