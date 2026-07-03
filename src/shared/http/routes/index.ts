import { Router } from "express";
import constelacaoRoutes from "../../../modules/constelacoes/routes/constelacaoRoutes";
import estrelaRoutes from "../../../modules/estrelas/routes/estrelaRoutes";
import sessionRoutes from "../../../modules/users/routes/sessionRoutes";
import usuarioRoutes from "../../../modules/users/routes/usuarioRoutes";

const router = Router();

router.use("/usuarios", usuarioRoutes);
router.use("/sessions", sessionRoutes);
router.use("/constelacoes", constelacaoRoutes);
router.use("/estrelas", estrelaRoutes);

export default router;
