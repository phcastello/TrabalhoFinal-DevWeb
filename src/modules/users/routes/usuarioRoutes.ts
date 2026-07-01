import { Router } from "express";
import { createUsuario } from "../controllers/usuarioController";

const usuarioRoutes = Router();

usuarioRoutes.post("/", createUsuario);

export default usuarioRoutes;
