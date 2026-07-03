import { isNonEmptyString, isUuid, isValidNumber, ValidationResult } from "../../../shared/utils/validation";

type EstrelaPayload = {
  nome: string;
  cor: string;
  magnitudeAparente: number;
  distanciaAnosLuz: number;
  tipoEspectral: string;
  brilhoRelativo: number;
  constelacao_id: string;
};

export const validateEstrelaPayload = (body: Record<string, unknown>): ValidationResult<EstrelaPayload> => {
  const errors: string[] = [];

  if (!isNonEmptyString(body.nome)) {
    errors.push("O campo 'nome' é obrigatório.");
  }

  if (!isNonEmptyString(body.cor)) {
    errors.push("O campo 'cor' é obrigatório.");
  }

  if (!isValidNumber(body.magnitudeAparente)) {
    errors.push("O campo 'magnitudeAparente' deve ser numérico.");
  }

  if (!isValidNumber(body.distanciaAnosLuz)) {
    errors.push("O campo 'distanciaAnosLuz' deve ser numérico.");
  }

  if (!isNonEmptyString(body.tipoEspectral)) {
    errors.push("O campo 'tipoEspectral' é obrigatório.");
  }

  if (!isValidNumber(body.brilhoRelativo)) {
    errors.push("O campo 'brilhoRelativo' deve ser numérico.");
  }

  if (!isUuid(body.constelacao_id)) {
    errors.push("O campo 'constelacao_id' deve ser um UUID válido.");
  }

  if (errors.length > 0) {
    return { errors, data: null };
  }

  const nome = body.nome as string;
  const cor = body.cor as string;
  const magnitudeAparente = body.magnitudeAparente as number | string;
  const distanciaAnosLuz = body.distanciaAnosLuz as number | string;
  const tipoEspectral = body.tipoEspectral as string;
  const brilhoRelativo = body.brilhoRelativo as number | string;
  const constelacaoId = body.constelacao_id as string;

  return {
    errors,
    data: {
      nome: nome.trim(),
      cor: cor.trim(),
      magnitudeAparente: Number(magnitudeAparente),
      distanciaAnosLuz: Number(distanciaAnosLuz),
      tipoEspectral: tipoEspectral.trim(),
      brilhoRelativo: Number(brilhoRelativo),
      constelacao_id: constelacaoId.trim()
    }
  };
};
