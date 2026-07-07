import express from "express";
import { googleLogin } from "../controllers/Auth.controller.js";
const router = express.Router();

router.post("/google", googleLogin);


export default router;