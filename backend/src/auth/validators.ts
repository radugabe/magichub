import { z } from "zod";

/**
 * Register:
 * - email: obligatoriu, format valid
 * - password: minim 6 caractere
 * - name: opțional
 */
export const registerSchema = z.object({
  email: z.email(),
  password: z.string().min(6, "Password must be at least 6 characters"),
  name: z.string().min(1).optional(),
});

/**
 * Login:
 * - email: obligatoriu, format valid
 * - password: obligatoriu, minim 6 caractere
 */
export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(6),
});
