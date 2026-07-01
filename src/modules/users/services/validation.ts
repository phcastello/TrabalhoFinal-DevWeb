type ValidationResult<T> = {
  errors: string[];
  data: T | null;
};

type UsuarioPayload = {
  nome: string;
  email: string;
  senha: string;
};

type SessionPayload = {
  email: string;
  senha: string;
};

const isNonEmptyString = (value: unknown): value is string => typeof value === "string" && value.trim().length > 0;

const isValidEmail = (value: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const validateUsuarioPayload = (body: Record<string, unknown>): ValidationResult<UsuarioPayload> => {
  const errors: string[] = [];

  if (!isNonEmptyString(body.nome)) {
    errors.push("O campo 'nome' é obrigatório.");
  }

  if (!isNonEmptyString(body.email) || !isValidEmail(body.email.trim())) {
    errors.push("O campo 'email' deve ser um e-mail válido.");
  }

  if (!isNonEmptyString(body.senha) || body.senha.trim().length < 6) {
    errors.push("O campo 'senha' deve ter pelo menos 6 caracteres.");
  }

  if (errors.length > 0) {
    return { errors, data: null };
  }

  const nome = body.nome as string;
  const email = body.email as string;
  const senha = body.senha as string;

  return {
    errors,
    data: {
      nome: nome.trim(),
      email: email.trim().toLowerCase(),
      senha: senha.trim()
    }
  };
};

export const validateSessionPayload = (body: Record<string, unknown>): ValidationResult<SessionPayload> => {
  const errors: string[] = [];

  if (!isNonEmptyString(body.email) || !isValidEmail(body.email.trim())) {
    errors.push("O campo 'email' deve ser um e-mail válido.");
  }

  if (!isNonEmptyString(body.senha)) {
    errors.push("O campo 'senha' é obrigatório.");
  }

  if (errors.length > 0) {
    return { errors, data: null };
  }

  const email = body.email as string;
  const senha = body.senha as string;

  return {
    errors,
    data: {
      email: email.trim().toLowerCase(),
      senha: senha.trim()
    }
  };
};
