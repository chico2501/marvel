require('dotenv').config({ quiet: true });

const { z } = require('zod');

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(3333),
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
  API_URL: z.url(),
  FRONTEND_URL: z.url(),
  MONGO_URI: z
    .string()
    .startsWith('mongodb', 'deve começar com mongodb:// ou mongodb+srv://'),
  JWT_ACCESS_SECRET: z.string().min(32, 'use pelo menos 32 caracteres'),
  JWT_REFRESH_SECRET: z.string().min(32, 'use pelo menos 32 caracteres'),
  GOOGLE_CLIENT_ID: z.string().min(1),
  GOOGLE_CLIENT_SECRET: z.string().min(1),
  MICROSOFT_CLIENT_ID: z.string().min(1),
  MICROSOFT_TENANT_ID: z.string().min(1),
  MICROSOFT_CLIENT_SECRET: z.string().min(1),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error('variávesi de ambiente inválidas');
  result.error.issues.forEach((issue) => {
    console.error(`   - ${issue.path.join('.')}: ${issue.message}`);
  });
  process.exit(1);
}

if (result.data.JWT_ACCESS_SECRET === result.data.JWT_REFRESH_SECRET) {
  console.error(
    'JWT_ACCESS_SECRET e JWT_REFRESH_SECRET precisam ser diferente'
  );
  process.exit(1);
}

module.exports = Object.freeze(result.data);
