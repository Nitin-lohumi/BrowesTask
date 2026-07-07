import mongoose from "mongoose";

const JobTaskSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        prompt: {
            type: String,
            required: true,
            trim: true,
        },

        website: {
            type: String,
            required: true,
            enum: ["amazon", "linkedin", "google", "github"],
        },

        action: {
            type: String,
            required: true,
            enum: ["search", "scrape", "collect"],
        },

        status: {
            type: String,
            enum: ["queued", "running", "completed", "failed"],
            default: "queued",
        },

        progress: {
            type: Number,
            default: 0,
            min: 0,
            max: 100,
        },

        currentStep: {
            type: String,
            default: "Waiting...",
        },

        logs: [
            {
                message: String,
                time: {
                    type: Date,
                    default: Date.now,
                },
            },
        ],

        result: {
            type: mongoose.Schema.Types.Mixed,
            default: null,
        },

        errorMessage: {
            type: String,
            default: "",
        },

        startedAt: Date,

        completedAt: Date,

        duration: {
            type: Number,
            default: 0,
        },
    },
    {
        timestamps: true,
    }
);

JobTaskSchema.index({
    userId: 1,
    createdAt: -1,
});

export default mongoose.model("JobTask", JobTaskSchema);