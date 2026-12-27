const { z } = require('zod');

const email = z
  .string({ error: 'E-mail é obrigatório' })
  .trim()
  .toLowerCase()
  .pipe(z.email({ error: 'E-mail inválido' }));

const newPassword = z
  .string({ error: 'Senha é obrigatória' })
  .min(8, 'Senha precisa ter pelo menos 8 caracteres')
  .refine((value) => Buffer.byteLength(value, 'utf8') <= 72, {
    error: 'Senha precisa ter no máximo 72 bytes',
  });

const registerSchema = z.object({
  name: z
    .string({ error: 'Nome é obrigatório' })
    .trim()
    .min(2, { error: 'Nome precisa ter pelo menos 2 caracteres' })
    .max(100, { error: 'Nome longo demais' }),
  email,
  password: newPassword,
});

const loginSchema = z.object({
  email,
  password: z
    .string({ error: 'Senha é obrigatória' })
    .min(1, { error: 'Senha é obrigatória' }),
});

const setPasswordSchema = z.object({ password: newPassword });

module.exports = { registerSchema, loginSchema, setPasswordSchema };
