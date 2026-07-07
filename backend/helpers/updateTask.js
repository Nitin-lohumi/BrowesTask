import { getIO } from "../config/socket.js";

export const updateTask = async (task, data = {}) => {
    if (data.status) task.status = data.status;
    if (data.progress !== undefined) task.progress = data.progress;
    if (data.currentStep) task.currentStep = data.currentStep;
    if (data.result !== undefined) task.result = data.result;
    if (data.errorMessage) task.errorMessage = data.errorMessage;
    if (data.startedAt) task.startedAt = data.startedAt;
    if (data.completedAt) task.completedAt = data.completedAt;
    if (data.duration !== undefined) task.duration = data.duration;
    if (data.log) {
        task.logs.push({
            message: data.log,
            time: new Date(),
        });
    }

    await task.save();
    const io = getIO();
    io.to(task.userId.toString()).emit("task-update", task);
    return task;
};