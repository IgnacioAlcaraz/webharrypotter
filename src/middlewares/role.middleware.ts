import { Request, Response, NextFunction } from "express";
import { Role } from "@prisma/client";

export const requireRole = (requiredRole: Role) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: "Usuario no autenticado." });
    }

    if (req.user.role !== requiredRole) {
      return res
        .status(403)
        .json({ message: "No tienes permisos para realizar esta acción." });
    }

    next();
  };
};
