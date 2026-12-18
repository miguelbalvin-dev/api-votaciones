import { z } from "zod";

const envSchema = z.object({
    NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
    DATABASE_URL: z.string({ error: "Variable de entorno requerida: DATABASE_URL" }).min(1),
    PORT: z.coerce.number().default(3000),
    JWT_SECRET: z.string({ error: "Variable de entorno requerida: JWT_SECRET" }).min(1),
    ADMIN_USERNAME: z.string({ error: "Variable de entorno requerida: ADMIN_USERNAME" }).min(1),
    ADMIN_PASSWORD: z.string({ error: "Variable de entorno requerida: ADMIN_PASSWORD" }).min(1),
});

export const env = envSchema.parse(process.env);
