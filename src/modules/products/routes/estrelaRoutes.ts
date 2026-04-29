import { Router } from "express";
import {
  createEstrela,
  deleteEstrela,
  getEstrelaById,
  listEstrelas,
  updateEstrela
} from "../controllers/estrelaController";

const estrelaRoutes = Router();

estrelaRoutes.post("/", createEstrela);
estrelaRoutes.get("/", listEstrelas);
estrelaRoutes.get("/:id", getEstrelaById);
estrelaRoutes.put("/:id", updateEstrela);
estrelaRoutes.delete("/:id", deleteEstrela);

export default estrelaRoutes;
