import taskEmitter from "../events/taskEmitter.js";
import JobTask from "../Models/JobTaskModel.js";
import { processTask } from "./processTask.js";

let isWorkerRunning = false;

export const runTaskWorker = async () => {
    if (isWorkerRunning) return;
    isWorkerRunning = true;
    try {
        while (true) {
            const task = await JobTask.findOneAndUpdate(
                { status: "queued" },
                {
                    $set: {
                        status: "running",
                        startedAt: new Date(),
                        currentStep: "Task picked by worker",
                        progress: 5,
                    },
                    $push: {
                        logs: {
                            message: "Task picked by worker",
                            time: new Date(),
                        },
                    },
                },
                {
                    sort: { createdAt: 1 },
                    new: true,
                }
            );
            if (!task) break;
            await processTask(task);
        }
    } catch (error) {
        console.log("Worker Error:", error.message);
    } finally {
        isWorkerRunning = false;
    }
};

taskEmitter.on("task-created", async (taskId) => {
    console.log("Task event received:", taskId);
    await runTaskWorker();
    console.log("Worker finished");
});