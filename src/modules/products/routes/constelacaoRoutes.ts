import { Router } from "express";
import {
  createConstelacao,
  deleteConstelacao,
  getConstelacaoById,
  listConstelacoes,
  listEstrelasByConstelacao,
  updateConstelacao
} from "../controllers/constelacaoController";

const constelacaoRoutes = Router();

constelacaoRoutes.post("/", createConstelacao);
constelacaoRoutes.get("/", listConstelacoes);
constelacaoRoutes.get("/:id", getConstelacaoById);
constelacaoRoutes.put("/:id", updateConstelacao);
constelacaoRoutes.delete("/:id", deleteConstelacao);
constelacaoRoutes.get("/:id/estrelas", listEstrelasByConstelacao);

export default constelacaoRoutes;
