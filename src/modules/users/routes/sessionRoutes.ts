import { Router } from "express";
import { createSession } from "../controllers/sessionController";

const sessionRoutes = Router();

sessionRoutes.post("/", createSession);

export default sessionRoutes;
