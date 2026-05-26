export type PasswordStrength = 0 | 1 | 2 | 3 | 4;

const STRENGTH_LABELS = ['', 'Weak', 'Fair', 'Good', 'Strong'] as const;

export function getPasswordStrength(password: string): PasswordStrength {
  if (!password) return 0;

  let score = 0;

  if (password.length >= 6) score++;
  if (password.length >= 10) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;

  return Math.min(4, score) as PasswordStrength;
}

export function getPasswordStrengthLabel(strength: PasswordStrength): string {
  return STRENGTH_LABELS[strength];
}
