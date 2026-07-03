import { Request, Response } from "express";
import { QueryFailedError } from "typeorm";
import { AppDataSource } from "../../../shared/typeorm/data-source";
import { parseId } from "../../../shared/utils/validation";
import { Estrela } from "../../estrelas/typeorm/entities/Estrela";
import { validateConstelacaoPayload } from "../services/validation";
import { Constelacao } from "../typeorm/entities/Constelacao";

const constelacaoRepository = () => AppDataSource.getRepository(Constelacao);
const estrelaRepository = () => AppDataSource.getRepository(Estrela);

export const createConstelacao = async (req: Request, res: Response): Promise<Response> => {
  try {
    const validation = validateConstelacaoPayload(req.body as Record<string, unknown>);

    if (validation.errors.length > 0 || !validation.data) {
      return res.status(400).json({
        message: "Dados inválidos para criar a constelação.",
        errors: validation.errors
      });
    }

    const novaConstelacao = constelacaoRepository().create(validation.data);
    const constelacaoSalva = await constelacaoRepository().save(novaConstelacao);

    return res.status(201).json(constelacaoSalva);
  } catch (error) {
    console.error("Erro ao criar constelação:", error);
    return res.status(500).json({ message: "Erro interno ao criar a constelação." });
  }
};

export const listConstelacoes = async (_req: Request, res: Response): Promise<Response> => {
  try {
    const constelacoes = await constelacaoRepository().find({
      order: {
        id: "ASC"
      }
    });

    return res.status(200).json(constelacoes);
  } catch (error) {
    console.error("Erro ao listar constelações:", error);
    return res.status(500).json({ message: "Erro interno ao listar as constelações." });
  }
};

export const getConstelacaoById = async (req: Request, res: Response): Promise<Response> => {
  try {
    const id = parseId(req.params.id);

    if (!id) {
      return res.status(400).json({ message: "O parâmetro 'id' deve ser um UUID válido." });
    }

    const constelacao = await constelacaoRepository().findOneBy({ id });

    if (!constelacao) {
      return res.status(404).json({ message: "Constelação não encontrada." });
    }

    return res.status(200).json(constelacao);
  } catch (error) {
    console.error("Erro ao buscar constelação:", error);
    return res.status(500).json({ message: "Erro interno ao buscar a constelação." });
  }
};

export const updateConstelacao = async (req: Request, res: Response): Promise<Response> => {
  try {
    const id = parseId(req.params.id);

    if (!id) {
      return res.status(400).json({ message: "O parâmetro 'id' deve ser um UUID válido." });
    }

    const validation = validateConstelacaoPayload(req.body as Record<string, unknown>);

    if (validation.errors.length > 0 || !validation.data) {
      return res.status(400).json({
        message: "Dados inválidos para atualizar a constelação.",
        errors: validation.errors
      });
    }

    const repositorio = constelacaoRepository();
    const constelacao = await repositorio.findOneBy({ id });

    if (!constelacao) {
      return res.status(404).json({ message: "Constelação não encontrada." });
    }

    repositorio.merge(constelacao, validation.data);
    const constelacaoAtualizada = await repositorio.save(constelacao);

    return res.status(200).json(constelacaoAtualizada);
  } catch (error) {
    console.error("Erro ao atualizar constelação:", error);
    return res.status(500).json({ message: "Erro interno ao atualizar a constelação." });
  }
};

export const deleteConstelacao = async (req: Request, res: Response): Promise<Response> => {
  try {
    const id = parseId(req.params.id);

    if (!id) {
      return res.status(400).json({ message: "O parâmetro 'id' deve ser um UUID válido." });
    }

    const repositorio = constelacaoRepository();
    const constelacao = await repositorio.findOneBy({ id });

    if (!constelacao) {
      return res.status(404).json({ message: "Constelação não encontrada." });
    }

    await repositorio.remove(constelacao);

    return res.status(200).json({ message: "Constelação removida com sucesso." });
  } catch (error) {
    if (error instanceof QueryFailedError && (error as { driverError?: { code?: string } }).driverError?.code === "23503") {
      return res.status(409).json({
        message: "Não é possível remover a constelação porque existem estrelas vinculadas a ela."
      });
    }

    console.error("Erro ao remover constelação:", error);
    return res.status(500).json({ message: "Erro interno ao remover a constelação." });
  }
};

export const listEstrelasByConstelacao = async (req: Request, res: Response): Promise<Response> => {
  try {
    const id = parseId(req.params.id);

    if (!id) {
      return res.status(400).json({ message: "O parâmetro 'id' deve ser um UUID válido." });
    }

    const constelacao = await constelacaoRepository().findOneBy({ id });

    if (!constelacao) {
      return res.status(404).json({ message: "Constelação não encontrada." });
    }

    const estrelas = await estrelaRepository().find({
      where: { constelacao_id: id },
      order: { id: "ASC" }
    });

    return res.status(200).json(estrelas);
  } catch (error) {
    console.error("Erro ao listar estrelas da constelação:", error);
    return res.status(500).json({ message: "Erro interno ao listar as estrelas da constelação." });
  }
};
