const STRONG_PASSWORD = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

export const STRONG_PASSWORD_RULE =
  "au moins 8 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial parmi @$!%*?& (aucun autre caractère spécial accepté)";

export function isStrongPassword(value: string) {
  return STRONG_PASSWORD.test(value);
}
