export type AiErrorKind = "auth" | "rate_limit" | "unavailable" | "invalid_output";

export const AI_ERROR_MESSAGES: Record<AiErrorKind, string> = {
  auth: "L'assistant IA n'est pas configuré.",
  rate_limit: "L'assistant IA est très sollicité, réessayez dans un instant.",
  unavailable: "L'assistant IA ne répond pas pour le moment.",
  invalid_output: "La réponse de l'IA est inutilisable, reformulez votre demande.",
};

export class AiError extends Error {
  constructor(public readonly kind: AiErrorKind) {
    super(AI_ERROR_MESSAGES[kind]);
    this.name = "AiError";
  }
}