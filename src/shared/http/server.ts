import dotenv from "dotenv";
import express from "express";
import routes from "./routes";
import { AppDataSource } from "../typeorm/data-source";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 3000);
const MAX_RETRIES = 10;
const RETRY_DELAY_MS = 3000;

app.use(express.json());

app.get("/", (_req, res) => {
  return res.status(200).json({
    message: "API RESTful de constelacoes e estrelas em funcionamento."
  });
});

app.use(routes);

app.use((_req, res) => {
  return res.status(404).json({ message: "Rota não encontrada." });
});

const wait = async (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

const initializeDatabase = async (): Promise<void> => {
  if (AppDataSource.isInitialized) {
    return;
  }

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt += 1) {
    try {
      await AppDataSource.initialize();
      console.log("Conexão com o banco de dados estabelecida com sucesso.");
      return;
    } catch (error) {
      console.error(`Tentativa ${attempt} de conexão com o banco falhou.`, error);

      if (attempt === MAX_RETRIES) {
        throw error;
      }

      await wait(RETRY_DELAY_MS);
    }
  }
};

const startServer = async (): Promise<void> => {
  try {
    await initializeDatabase();

    app.listen(PORT, () => {
      console.log(`Servidor executando na porta ${PORT}.`);
    });
  } catch (error) {
    console.error("Não foi possível iniciar a aplicação.", error);
    process.exit(1);
  }
};

void startServer();

export default app;
