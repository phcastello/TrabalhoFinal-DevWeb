import "reflect-metadata";
import path from "path";
import dotenv from "dotenv";
import { DataSource } from "typeorm";
import { Constelacao } from "../../modules/constelacoes/typeorm/entities/Constelacao";
import { Estrela } from "../../modules/estrelas/typeorm/entities/Estrela";
import { Usuario } from "../../modules/users/typeorm/entities/Usuario";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 5432),
  username: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "postgres",
  database: process.env.DB_NAME || "constelacoes_db",
  synchronize: false,
  logging: process.env.DB_LOGGING === "true",
  entities: [Constelacao, Estrela, Usuario],
  migrations: [path.join(__dirname, "migrations", "*.{ts,js}")]
});
