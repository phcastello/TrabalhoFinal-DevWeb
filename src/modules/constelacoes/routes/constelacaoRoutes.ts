import { Router } from "express";
import {
  createConstelacao,
  deleteConstelacao,
  getConstelacaoById,
  listConstelacoes,
  listEstrelasByConstelacao,
  updateConstelacao
} from "../controllers/constelacaoController";
import { ensureAuthenticated } from "../../../shared/http/middlewares/ensureAuthenticated";

const constelacaoRoutes = Router();

constelacaoRoutes.post("/", ensureAuthenticated, createConstelacao);
constelacaoRoutes.get("/", listConstelacoes);
constelacaoRoutes.get("/:id", getConstelacaoById);
constelacaoRoutes.put("/:id", ensureAuthenticated, updateConstelacao);
constelacaoRoutes.delete("/:id", ensureAuthenticated, deleteConstelacao);
constelacaoRoutes.get("/:id/estrelas", listEstrelasByConstelacao);

export default constelacaoRoutes;
