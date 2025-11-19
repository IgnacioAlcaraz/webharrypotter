import { Request, Response } from "express";
import * as authService from "../services/auth.service";
import { registerSchema, loginSchema } from "../utils/validation";

export const register = async (req: Request, res: Response) => {
  try {
    // 1. Validar inputs con Zod
    const validatedData = registerSchema.parse(req.body);

    // 2. Llamar al servicio
    const result = await authService.registerUser(validatedData);

    res.status(201).json(result);
  } catch (error: any) {
    if (error.name === "ZodError") {
      res.status(400).json({ errors: error.errors });
    } else if (error.message === "El usuario ya existe") {
      res.status(409).json({ message: error.message });
    } else {
      res.status(500).json({ message: "Error interno" });
    }
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const validatedData = loginSchema.parse(req.body);
    const result = await authService.loginUser(validatedData);
    res.status(200).json(result);
  } catch (error: any) {
    if (error.message === "Credenciales inválidas") {
      res.status(401).json({ message: error.message });
    } else {
      res.status(500).json({ message: "Error al iniciar sesión" });
    }
  }
};
