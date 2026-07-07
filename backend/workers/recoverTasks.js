import JobTask from "../Models/JobTaskModel.js";
import { runTaskWorker } from "./taskWorker.js";

export const recoverPendingTasks = async () => {
    await JobTask.updateMany(
        {
            status: "running",
        },
        {
            $set: {
                status: "queued",
                progress: 0,
                currentStep: "Recovered after server restart",
            },
            $push: {
                logs: {
                    message: "Task recovered after server restart",
                    time: new Date(),
                },
            },
        }
    );

    await runTaskWorker();
};