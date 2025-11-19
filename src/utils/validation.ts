import { z } from "zod";

export const registerSchema = z.object({
  email: z.string().email("Debe ser un email válido"),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
  fullName: z.string().min(2, "El nombre es muy corto").optional(),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});
