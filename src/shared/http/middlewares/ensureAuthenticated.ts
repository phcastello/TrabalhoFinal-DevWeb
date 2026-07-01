import { NextFunction, Request, Response } from "express";
import { verify } from "jsonwebtoken";

type TokenPayload = {
  sub: string;
};

export const ensureAuthenticated = (req: Request, res: Response, next: NextFunction): Response | void => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "Token JWT não informado." });
  }

  const [scheme, token] = authHeader.split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ message: "Formato do token inválido. Use Bearer token." });
  }

  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    return res.status(500).json({ message: "JWT_SECRET não configurado no servidor." });
  }

  try {
    verify(token, jwtSecret) as TokenPayload;
    return next();
  } catch {
    return res.status(401).json({ message: "Token JWT inválido ou expirado." });
  }
};
