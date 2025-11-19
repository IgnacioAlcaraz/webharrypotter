import { Role } from "@prisma/client";

// Esto convierte el archivo en un módulo, necesario para que funcione el "declare global"
export {};

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        role: Role;
      };
    }
  }
}
