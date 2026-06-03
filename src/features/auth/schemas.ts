import { z, type ZodError } from 'zod';

const emailField = z
  .string()
  .trim()
  .min(1, 'E-mail er påkrævet')
  .pipe(z.email({ error: 'Indtast en gyldig e-mail' }));

export const signupSchema = z
  .object({
    email: emailField,
    password: z.string().min(6, 'Adgangskoden skal være mindst 6 tegn'),
    confirmPassword: z.string().min(1, 'Bekræft venligst din adgangskode'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Adgangskoderne matcher ikke',
    path: ['confirmPassword'],
  });

export const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, 'Adgangskode er påkrævet'),
});

export type SignupFormData = z.infer<typeof signupSchema>;
export type LoginFormData = z.infer<typeof loginSchema>;

export function formatZodErrors(error: ZodError): Record<string, string> {
  const errors: Record<string, string> = {};

  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === 'string' && !errors[key]) {
      errors[key] = issue.message;
    }
  }

  return errors;
}
