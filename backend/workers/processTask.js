import { updateTask } from "../helpers/updateTask.js";
import { amazonSearch } from "../playwright/amazon.js";
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const processTask = async (task) => {
    const startTime = Date.now();
    try {
        await updateTask(task, {
            progress: 10,
            currentStep: "Opening browser",
            log: "Opening browser",
        });
        await updateTask(task, {
            progress: 30,
            currentStep: `Opening ${task.website}`,
            log: `Opening ${task.website}`,
        });
        await updateTask(task, {
            progress: 55,
            currentStep: "Running automation",
            log: "Running automation",
        });
        await updateTask(task, {
            progress: 80,
            currentStep: "Collecting results",
            log: "Collecting results",
        });
        let result = [];
        switch (task.website) {
            case "amazon":
                result = await amazonSearch(task);
                break;

            default:
                throw new Error("Website Not Supported");
        }
        await updateTask(task, {
            status: "completed",
            progress: 100,
            currentStep: "Completed",
            completedAt: new Date(),
            duration: Date.now() - startTime,
            result,
            log: "Task completed successfully",
        });
    } catch (error) {
        await updateTask(task, {
            status: "failed",
            currentStep: "Failed",
            completedAt: new Date(),
            duration: Date.now() - startTime,
            errorMessage: error.message,
            log: error.message,
        });
    }
};