import { Request, Response } from "express";
import { AppDataSource } from "../../../shared/typeorm/data-source";
import { parseId } from "../../../shared/utils/validation";
import { Constelacao } from "../../constelacoes/typeorm/entities/Constelacao";
import { validateEstrelaPayload } from "../services/validation";
import { Estrela } from "../typeorm/entities/Estrela";

const estrelaRepository = () => AppDataSource.getRepository(Estrela);
const constelacaoRepository = () => AppDataSource.getRepository(Constelacao);

export const createEstrela = async (req: Request, res: Response): Promise<Response> => {
  try {
    const validation = validateEstrelaPayload(req.body as Record<string, unknown>);

    if (validation.errors.length > 0 || !validation.data) {
      return res.status(400).json({
        message: "Dados inválidos para criar a estrela.",
        errors: validation.errors
      });
    }

    const constelacao = await constelacaoRepository().findOneBy({ id: validation.data.constelacao_id });

    if (!constelacao) {
      return res.status(400).json({ message: "O 'constelacao_id' informado não existe." });
    }

    const novaEstrela = estrelaRepository().create(validation.data);
    const estrelaSalva = await estrelaRepository().save(novaEstrela);

    return res.status(201).json(estrelaSalva);
  } catch (error) {
    console.error("Erro ao criar estrela:", error);
    return res.status(500).json({ message: "Erro interno ao criar a estrela." });
  }
};

export const listEstrelas = async (req: Request, res: Response): Promise<Response> => {
  try {
    const filtroConstelacaoId = req.query.constelacao_id as string | undefined;

    if (filtroConstelacaoId) {
      const constelacaoId = parseId(filtroConstelacaoId);

      if (!constelacaoId) {
        return res.status(400).json({
          message: "O parâmetro 'constelacao_id' deve ser um UUID válido."
        });
      }

      const estrelasFiltradas = await estrelaRepository().find({
        where: { constelacao_id: constelacaoId },
        order: { id: "ASC" }
      });

      return res.status(200).json(estrelasFiltradas);
    }

    const estrelas = await estrelaRepository().find({
      order: { id: "ASC" }
    });

    return res.status(200).json(estrelas);
  } catch (error) {
    console.error("Erro ao listar estrelas:", error);
    return res.status(500).json({ message: "Erro interno ao listar as estrelas." });
  }
};

export const getEstrelaById = async (req: Request, res: Response): Promise<Response> => {
  try {
    const id = parseId(req.params.id);

    if (!id) {
      return res.status(400).json({ message: "O parâmetro 'id' deve ser um UUID válido." });
    }

    const estrela = await estrelaRepository().findOneBy({ id });

    if (!estrela) {
      return res.status(404).json({ message: "Estrela não encontrada." });
    }

    return res.status(200).json(estrela);
  } catch (error) {
    console.error("Erro ao buscar estrela:", error);
    return res.status(500).json({ message: "Erro interno ao buscar a estrela." });
  }
};

export const updateEstrela = async (req: Request, res: Response): Promise<Response> => {
  try {
    const id = parseId(req.params.id);

    if (!id) {
      return res.status(400).json({ message: "O parâmetro 'id' deve ser um UUID válido." });
    }

    const validation = validateEstrelaPayload(req.body as Record<string, unknown>);

    if (validation.errors.length > 0 || !validation.data) {
      return res.status(400).json({
        message: "Dados inválidos para atualizar a estrela.",
        errors: validation.errors
      });
    }

    const constelacao = await constelacaoRepository().findOneBy({ id: validation.data.constelacao_id });

    if (!constelacao) {
      return res.status(400).json({ message: "O 'constelacao_id' informado não existe." });
    }

    const repositorio = estrelaRepository();
    const estrela = await repositorio.findOneBy({ id });

    if (!estrela) {
      return res.status(404).json({ message: "Estrela não encontrada." });
    }

    repositorio.merge(estrela, validation.data);
    const estrelaAtualizada = await repositorio.save(estrela);

    return res.status(200).json(estrelaAtualizada);
  } catch (error) {
    console.error("Erro ao atualizar estrela:", error);
    return res.status(500).json({ message: "Erro interno ao atualizar a estrela." });
  }
};

export const deleteEstrela = async (req: Request, res: Response): Promise<Response> => {
  try {
    const id = parseId(req.params.id);

    if (!id) {
      return res.status(400).json({ message: "O parâmetro 'id' deve ser um UUID válido." });
    }

    const repositorio = estrelaRepository();
    const estrela = await repositorio.findOneBy({ id });

    if (!estrela) {
      return res.status(404).json({ message: "Estrela não encontrada." });
    }

    await repositorio.remove(estrela);

    return res.status(200).json({ message: "Estrela removida com sucesso." });
  } catch (error) {
    console.error("Erro ao remover estrela:", error);
    return res.status(500).json({ message: "Erro interno ao remover a estrela." });
  }
};
