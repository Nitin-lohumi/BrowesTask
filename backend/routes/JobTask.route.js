import express from "express";
import { createTask } from "../controllers/JobTask.controller.js";
import { GetAllTask, GetTaskById } from "../controllers/Tasks.controller.js";
const router = express.Router();

router.post("/create", createTask);

router.get("/:userId", GetAllTask);

router.get("/:userId/:taskId", GetTaskById);

export default router;