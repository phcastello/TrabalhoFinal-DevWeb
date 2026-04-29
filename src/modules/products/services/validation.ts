type ValidationResult<T> = {
  errors: string[];
  data: T | null;
};

type ConstelacaoPayload = {
  nome: string;
  abreviacao: string;
  hemisferio: string;
  area: number;
  significado: string;
  visivelNoBrasil: boolean;
  melhorEpocaVisibilidade: string;
};

type EstrelaPayload = {
  nome: string;
  cor: string;
  magnitudeAparente: number;
  distanciaAnosLuz: number;
  tipoEspectral: string;
  brilhoRelativo: number;
  constelacao_id: number;
};

const isNonEmptyString = (value: unknown): value is string => typeof value === "string" && value.trim().length > 0;

const isValidNumber = (value: unknown): boolean => {
  if (typeof value === "number") {
    return Number.isFinite(value);
  }

  if (typeof value === "string" && value.trim() !== "") {
    return Number.isFinite(Number(value));
  }

  return false;
};

const isPositiveInteger = (value: unknown): boolean => {
  if (typeof value === "number") {
    return Number.isInteger(value) && value > 0;
  }

  if (typeof value === "string" && value.trim() !== "") {
    const parsedValue = Number(value);
    return Number.isInteger(parsedValue) && parsedValue > 0;
  }

  return false;
};

export const parseId = (value: string): number | null => {
  const parsedValue = Number(value);

  if (!Number.isInteger(parsedValue) || parsedValue <= 0) {
    return null;
  }

  return parsedValue;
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

  if (!isPositiveInteger(body.constelacao_id)) {
    errors.push("O campo 'constelacao_id' deve ser um número inteiro positivo.");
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
  const constelacaoId = body.constelacao_id as number | string;

  return {
    errors,
    data: {
      nome: nome.trim(),
      cor: cor.trim(),
      magnitudeAparente: Number(magnitudeAparente),
      distanciaAnosLuz: Number(distanciaAnosLuz),
      tipoEspectral: tipoEspectral.trim(),
      brilhoRelativo: Number(brilhoRelativo),
      constelacao_id: Number(constelacaoId)
    }
  };
};
