import { Request, Response } from "express";
import { hash } from "bcryptjs";
import { QueryFailedError } from "typeorm";
import { AppDataSource } from "../../../shared/typeorm/data-source";
import { validateUsuarioPayload } from "../services/validation";
import { Usuario } from "../typeorm/entities/Usuario";

const usuarioRepository = () => AppDataSource.getRepository(Usuario);

export const createUsuario = async (req: Request, res: Response): Promise<Response> => {
  try {
    const validation = validateUsuarioPayload(req.body as Record<string, unknown>);

    if (validation.errors.length > 0 || !validation.data) {
      return res.status(400).json({
        message: "Dados inválidos para criar o usuário.",
        errors: validation.errors
      });
    }

    const senhaCriptografada = await hash(validation.data.senha, 8);
    const novoUsuario = usuarioRepository().create({
      nome: validation.data.nome,
      email: validation.data.email,
      senha: senhaCriptografada
    });
    const usuarioSalvo = await usuarioRepository().save(novoUsuario);

    return res.status(201).json({
      id: usuarioSalvo.id,
      nome: usuarioSalvo.nome,
      email: usuarioSalvo.email,
      created_at: usuarioSalvo.created_at,
      updated_at: usuarioSalvo.updated_at
    });
  } catch (error) {
    if (error instanceof QueryFailedError && (error as { driverError?: { code?: string } }).driverError?.code === "23505") {
      return res.status(409).json({ message: "Já existe um usuário com este e-mail." });
    }

    console.error("Erro ao criar usuário:", error);
    return res.status(500).json({ message: "Erro interno ao criar o usuário." });
  }
};
