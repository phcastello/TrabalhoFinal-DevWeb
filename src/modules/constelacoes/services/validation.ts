import { isNonEmptyString, isValidNumber, ValidationResult } from "../../../shared/utils/validation";

type ConstelacaoPayload = {
  nome: string;
  abreviacao: string;
  hemisferio: string;
  area: number;
  significado: string;
  visivelNoBrasil: boolean;
  melhorEpocaVisibilidade: string;
};

export const validateConstelacaoPayload = (body: Record<string, unknown>): ValidationResult<ConstelacaoPayload> => {
  const errors: string[] = [];

  if (!isNonEmptyString(body.nome)) {
    errors.push("O campo 'nome' é obrigatório.");
  }

  if (!isNonEmptyString(body.abreviacao)) {
    errors.push("O campo 'abreviacao' é obrigatório.");
  }

  if (!isNonEmptyString(body.hemisferio)) {
    errors.push("O campo 'hemisferio' é obrigatório.");
  }

  if (!isValidNumber(body.area)) {
    errors.push("O campo 'area' deve ser numérico.");
  }

  if (!isNonEmptyString(body.significado)) {
    errors.push("O campo 'significado' é obrigatório.");
  }

  if (typeof body.visivelNoBrasil !== "boolean") {
    errors.push("O campo 'visivelNoBrasil' deve ser booleano.");
  }

  if (!isNonEmptyString(body.melhorEpocaVisibilidade)) {
    errors.push("O campo 'melhorEpocaVisibilidade' é obrigatório.");
  }

  if (errors.length > 0) {
    return { errors, data: null };
  }

  const nome = body.nome as string;
  const abreviacao = body.abreviacao as string;
  const hemisferio = body.hemisferio as string;
  const area = body.area as number | string;
  const significado = body.significado as string;
  const visivelNoBrasil = body.visivelNoBrasil as boolean;
  const melhorEpocaVisibilidade = body.melhorEpocaVisibilidade as string;

  return {
    errors,
    data: {
      nome: nome.trim(),
      abreviacao: abreviacao.trim(),
      hemisferio: hemisferio.trim(),
      area: Number(area),
      significado: significado.trim(),
      visivelNoBrasil,
      melhorEpocaVisibilidade: melhorEpocaVisibilidade.trim()
    }
  };
};
