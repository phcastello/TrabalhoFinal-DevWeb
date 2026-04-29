import { Router } from "express";
import constelacaoRoutes from "../../../modules/products/routes/constelacaoRoutes";
import estrelaRoutes from "../../../modules/products/routes/estrelaRoutes";

const router = Router();

router.use("/constelacoes", constelacaoRoutes);
router.use("/estrelas", estrelaRoutes);

export default router;
