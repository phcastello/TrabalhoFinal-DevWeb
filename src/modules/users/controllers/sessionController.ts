import { Request, Response } from "express";
import { compare } from "bcryptjs";
import { sign } from "jsonwebtoken";
import { AppDataSource } from "../../../shared/typeorm/data-source";
import { validateSessionPayload } from "../services/validation";
import { Usuario } from "../typeorm/entities/Usuario";

const usuarioRepository = () => AppDataSource.getRepository(Usuario);

export const createSession = async (req: Request, res: Response): Promise<Response> => {
  try {
    const validation = validateSessionPayload(req.body as Record<string, unknown>);

    if (validation.errors.length > 0 || !validation.data) {
      return res.status(400).json({
        message: "Dados inválidos para iniciar sessão.",
        errors: validation.errors
      });
    }

    const usuario = await usuarioRepository().findOneBy({ email: validation.data.email });

    if (!usuario) {
      return res.status(401).json({ message: "E-mail ou senha inválidos." });
    }

    const senhaCorreta = await compare(validation.data.senha, usuario.senha);

    if (!senhaCorreta) {
      return res.status(401).json({ message: "E-mail ou senha inválidos." });
    }

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      return res.status(500).json({ message: "JWT_SECRET não configurado no servidor." });
    }

    const token = sign({}, jwtSecret, {
      subject: String(usuario.id),
      expiresIn: "1d"
    });

    return res.status(200).json({
      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email
      },
      token
    });
  } catch (error) {
    console.error("Erro ao iniciar sessão:", error);
    return res.status(500).json({ message: "Erro interno ao iniciar sessão." });
  }
};
