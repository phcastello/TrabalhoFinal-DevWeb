import { Router } from "express";
import {
  createEstrela,
  deleteEstrela,
  getEstrelaById,
  listEstrelas,
  updateEstrela
} from "../controllers/estrelaController";
import { ensureAuthenticated } from "../../../shared/http/middlewares/ensureAuthenticated";

const estrelaRoutes = Router();

estrelaRoutes.post("/", ensureAuthenticated, createEstrela);
estrelaRoutes.get("/", listEstrelas);
estrelaRoutes.get("/:id", getEstrelaById);
estrelaRoutes.put("/:id", ensureAuthenticated, updateEstrela);
estrelaRoutes.delete("/:id", ensureAuthenticated, deleteEstrela);

export default estrelaRoutes;
