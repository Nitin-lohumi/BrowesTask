import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import { initSocket } from "../config/socket.js";
dotenv.config();

import authRoutes from "../routes/Auth.route.js";
import DB_connect from "../config/Db_config.js";
import ValidateAuth from "../middleware/ValidateAuth.js";
import cookieParser from "cookie-parser";
import { getMe } from "../controllers/GetMe.js";
import JobTaskRoutes from "../routes/JobTask.route.js";
import "../workers/taskWorker.js";
const app = express();
const server = http.createServer(app);

initSocket(server);

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());
DB_connect();

app.use("/api/auth", authRoutes);
app.use(ValidateAuth);

app.use("/api/tasks", JobTaskRoutes);
app.use("/me", getMe);

const PORT = process.env.PORT;

server.listen(PORT, () => {
    console.log("Server listen at port number " + PORT);
});